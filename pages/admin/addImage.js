"use client";

import React, { useState, useEffect } from "react";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  listAll,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import "../../app/globals.css";
import { storage } from "../../firebase";
import Image from "next/image";

export default function UploadImages() {
  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState({});
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const fetchImages = async () => {
    const galleryRef = ref(storage, "bblGallery/");
    try {
      const res = await listAll(galleryRef);
      const urls = await Promise.all(
        res.items.map((itemRef) =>
          getDownloadURL(itemRef).then((url) => ({
            name: itemRef.name,
            url,
          }))
        )
      );
      setUploadedImages(urls);
    } catch (err) {
      console.error("Failed to fetch images:", err);
    }
  };

  const handleDelete = async (fileName) => {
    const fileRef = ref(storage, `bblGallery/${fileName}`);
    try {
      await deleteObject(fileRef);
      alert(`Deleted ${fileName}`);
      fetchImages();
    } catch (err) {
      console.error(`Error deleting ${fileName}:`, err);
      alert(`Failed to delete ${fileName}`);
    }
  };

  const uploadAll = () => {
    if (files.length === 0) return;
    setUploading(true);

    let completedCount = 0;

    files.forEach((file) => {
      const storageRef = ref(storage, `bblGallery/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const percent = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setProgress((prev) => ({ ...prev, [file.name]: percent }));
        },
        (error) => {
          console.error(`Error uploading ${file.name}:`, error);
        },
        () => {
          setProgress((prev) => ({ ...prev, [file.name]: 100 }));
          completedCount++;

          if (completedCount === files.length) {
            fetchImages();
            alert("Upload completed successfully!");
            setUploading(false);
            setFiles([]);
          }
        }
      );
    });
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow bg-white">
      <h2 className="text-2xl font-bold mb-6">Upload Images</h2>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="mb-4"
      />
      <button
        onClick={uploadAll}
        disabled={uploading}
        className={`${
          uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        } text-white px-4 py-2 rounded`}
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {files.length > 0 && (
        <div className="mt-6 space-y-3">
          {files.map((file) => (
            <div key={file.name} className="border p-2 rounded">
              <p className="text-sm font-medium">{file.name}</p>
              <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-green-500 h-full transition-all duration-300"
                  style={{ width: `${progress[file.name] || 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-right mt-1">
                {progress[file.name] || 0}%
              </p>
            </div>
          ))}
        </div>
      )}

      {uploadedImages.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-2">Uploaded Images</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {uploadedImages.map((img) => (
              <div
                key={img.name}
                className="relative border rounded overflow-hidden shadow"
              >
                 <div className="relative w-full h-40">
                  <Image
                    src={img.url}
                    alt={img.name}
                    fill
                    sizes="(max-width: 768px) 100vw"
                    className="object-cover"
                  />
                </div>
                <button
                  onClick={() => handleDelete(img.name)}
                  className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
                <p className="text-xs text-center p-1 break-all">{img.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
