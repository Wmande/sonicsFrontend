// pages/players/edit/[id].js
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import "../../../app/globals.css";

const EditSubmission = () => {
  const router = useRouter();
  const { id } = router.query;
  const [originalSubmission, setOriginalSubmission] = useState(null);
  const [submission, setSubmission] = useState({
    name: "",
    position: "",
    team: "",
    height: "",
    age: "",
    status: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    const fetchSubmission = async () => {
      if (!id) return;
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/submissions/${id}`
        );
        if (response.data.success) {
          const data = response.data.data;
          setOriginalSubmission(data);
          setSubmission({
            name: data.Name || "",
            position: data.Position || "",
            team: data.Team || "",
            height: data.Height || "",
            age: data.Age !== undefined ? String(data.Age) : "",
            status: data.Status || "",
            imageUrl: data.imageUrl || "",
          });
        } else {
          setError("Failed to load submission");
        }
      } catch (err) {
        setError(
          "Error fetching submission: " +
            (err.response?.data?.error || err.message)
        );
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
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Create preview URL
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    if (!originalSubmission) {
      setError("Original submission data not loaded");
      setSaving(false);
      return;
    }

    try {
      const formData = new FormData();
      
      // CRITICAL: Add _method for Laravel/PHP PUT request
      formData.append("_method", "PUT");
      
      // Always send all fields
      formData.append("name", submission.name);
      formData.append("position", submission.position);
      formData.append("team", submission.team);
      formData.append("height", submission.height);
      formData.append("age", submission.age);
      formData.append("status", submission.status);

      if (file) {
        formData.append("image", file);
      }

      console.log("Submitting update for ID:", id);
      console.log("Form data:", {
        name: submission.name,
        position: submission.position,
        team: submission.team,
        height: submission.height,
        age: submission.age,
        status: submission.status,
        hasImage: !!file
      });

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/submissions/${id}`,
        formData,
        { 
          headers: { 
            "Content-Type": "multipart/form-data" 
          } 
        }
      );

      console.log("Update response:", response.data);

      if (response.data.success) {
        alert("Player updated successfully!");
        router.push("/admin/adminPlayerlist");
      } else {
        setError("Failed to update submission: " + response.data.error);
      }
    } catch (err) {
      console.error("Update error:", err);
      setError(
        "Error updating submission: " +
          (err.response?.data?.error || err.message)
      );
    } finally {
      setSaving(false);
    }
  };

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (error && !submission.name) return <div className="text-center p-4 text-red-500">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Player Profile</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={submission.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="position" className="block text-sm font-medium">
            Position <span className="text-red-500">*</span>
          </label>
          <select
            id="position"
            name="position"
            value={submission.position}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border rounded-lg"
          >
            <option value="">Select Position</option>
            <option value="Center">Center</option>
            <option value="Power Forward">Power Forward</option>
            <option value="Small Forward">Small Forward</option>
            <option value="Point Guard">Point Guard</option>
            <option value="Shooting Guard">Shooting Guard</option>
          </select>
        </div>

        <div>
          <label htmlFor="team" className="block text-sm font-medium">
            Team <span className="text-red-500">*</span>
          </label>
          <select
            id="team"
            name="team"
            value={submission.team}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border rounded-lg"
          >
            <option value="">Select Team</option>
            <option value="Bungoma Poly">Bungoma Poly</option>
            <option value="Cheptais Hunters">Cheptais Hunters</option>
            <option value="Chetambe Bulls">Chetambe Bulls</option>
            <option value="Team Seven">Team Seven</option>
            <option value="Jogoo Club">Jogoo Club</option>
            <option value="FSK Tigers">FSK Tigers</option>
            <option value="Kisiwa Rockets">Kisiwa Rockets</option>
            <option value="Malaba Hawks">Malaba Hawks</option>
          </select>
        </div>

        <div>
          <label htmlFor="height" className="block text-sm font-medium">
            Height <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="height"
            name="height"
            value={submission.height}
            onChange={handleChange}
            required
            placeholder="e.g., 6'2&quot;"
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="age" className="block text-sm font-medium">
            Age <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={submission.age}
            onChange={handleChange}
            required
            min="0"
            max="99"
            className="mt-1 block w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            id="status"
            name="status"
            value={submission.status}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border rounded-lg"
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
            <option value="Injury">Injury</option>
          </select>
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium mb-2">
            Player Image
          </label>
          
          {/* Current or Preview Image */}
          {(previewUrl || submission.imageUrl) && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">
                {previewUrl ? "New image preview:" : "Current image:"}
              </p>
              <img
                src={previewUrl || submission.imageUrl}
                alt="Player image"
                className="max-w-xs h-48 rounded-lg object-cover border-2 border-gray-300"
                onError={(e) => {
                  e.target.src = "/fallback-image.jpg";
                  console.error("Failed to load image");
                }}
              />
            </div>
          )}

          <input
            type="file"
            id="image"
            name="image"
            onChange={handleFileChange}
            className="mt-1 block w-full p-2 border rounded-lg"
            accept="image/*"
          />
          <p className="text-xs text-gray-500 mt-1">
            Leave empty to keep current image
          </p>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            disabled={saving}
            className={`px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors ${
              saving ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/admin/adminPlayerlist")}
            disabled={saving}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSubmission;