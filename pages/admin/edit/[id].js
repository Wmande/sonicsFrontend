// pages/players/edit/[id].js
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import '../../../app/globals.css';

const EditSubmission = () => {
  const router = useRouter();
  const { id } = router.query;
  const [originalSubmission, setOriginalSubmission] = useState(null);
  const [submission, setSubmission] = useState({
    Name: "",
    Position: "",
    Height: "",
    Age: "",
    Status: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchSubmission = async () => {
      if (!id) return;
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/submissions/${id}`);
        if (response.data.success) {
          const data = response.data.data;
          setOriginalSubmission(data);
          setSubmission({
            Name: data.Name || "",
            Position: data.Position || "",
            Height: data.Height || "",
            Age: data.Age !== undefined ? String(data.Age) : "", // Convert to string for input
            Status: data.Status || "",
            imageUrl: data.imageUrl || "",
          });
        } else {
          setError("Failed to load submission");
        }
      } catch (err) {
        setError("Error fetching submission: " + (err.response?.data?.error || err.message));
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubmission((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!originalSubmission) {
      setError("Original submission data not loaded");
      return;
    }

    const formData = new FormData();
    console.log('Original:', originalSubmission);
    console.log('Updated:', submission);

    // Ensure proper comparison by normalizing types
    if (submission.Name !== originalSubmission.Name) {
      console.log('Name changed:', submission.Name);
      formData.append("name", submission.Name);
    }
    if (submission.Position !== originalSubmission.Position) {
      console.log('Position changed:', submission.Position);
      formData.append("position", submission.Position);
    }
    if (submission.Height !== originalSubmission.Height) {
      console.log('Height changed:', submission.Height);
      formData.append("height", submission.Height);
    }
    if (submission.Age !== String(originalSubmission.Age)) { // Compare as strings
      console.log('Age changed:', submission.Age);
      formData.append("age", submission.Age);
    }
    if (submission.Status !== originalSubmission.Status) {
      console.log('Status changed:', submission.Status);
      formData.append("status", submission.Status);
    }
    if (file) {
      console.log('Image changed:', file.name);
      formData.append("image", file);
    }

    if (formData.entries().next().done) {
      alert("No changes detected.");
      return;
    }

    try {
      const response = await axios.put(`http://localhost:8000/api/submissions/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log('Response:', response.data);
      if (response.data.success) {
        alert("Submission updated successfully");
        router.push("/submissions");
      } else {
        setError("Failed to update submission: " + response.data.error);
      }
    } catch (err) {
      setError("Error updating submission: " + (err.response?.data?.error || err.message));
    }
  };

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (error) return <div className="text-center p-4 text-red-500">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Player Profile</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="Name" className="block text-sm font-medium">Name</label>
          <input
            type="text"
            id="Name"
            name="Name"
            value={submission.Name}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="Position" className="block text-sm font-medium">Position</label>
          <input
            type="text"
            id="Position"
            name="Position"
            value={submission.Position}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="Height" className="block text-sm font-medium">Height</label>
          <input
            type="text"
            id="Height"
            name="Height"
            value={submission.Height}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="Age" className="block text-sm font-medium">Age</label>
          <input
            type="number"
            id="Age"
            name="Age"
            value={submission.Age}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="Status" className="block text-sm font-medium">Status</label>
          <select
            id="Status"
            name="Status"
            value={submission.Status}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border rounded-lg"
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
            <option value="Injury">Injury</option>
          </select>
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium">Image (optional)</label>
          {submission.imageUrl && (
            <img
              src={submission.imageUrl}
              alt="Current submission image"
              className="mt-2 max-w-full h-40 rounded-lg object-cover"
              onError={(e) => (e.target.src = "/fallback-image.jpg")}
            />
          )}
          <input
            type="file"
            id="image"
            name="image"
            onChange={handleFileChange}
            className="mt-1 block w-full p-2 border rounded-lg"
            accept="image/*"
          />
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => router.push("/submissions")}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSubmission;