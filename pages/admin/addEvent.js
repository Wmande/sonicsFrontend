"use client";

import Link from "next/link";
import React, { useState } from "react";
import axios from "axios";
import '../../app/globals.css';

const HomeContent = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    date: "",
  });
  const [image, setImage] = useState(null); // State for image file
  const [isLoading, setIsLoading] = useState(false); // Optional loading state

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]); // Store the selected file
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Create FormData for text and file
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("location", form.location);
    formData.append("date", form.date);
    if (image) {
      formData.append("image", image); // Append image file
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/submit-event`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Required for file uploads
          },
        }
      );

      if (response.data.success) {
        alert("Success: " + response.data.message);
        setForm({ name: "", description: "", date: "", location: "" });
        setImage(null); // Reset image
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit form: " + (error.response?.data?.error || "Unknown error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <Link href="/" className="inline-block mb-6">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-center mb-1">Name:</label>
          <input
            type="text"
            name="name"
            className="p-2 border border-sky-500 rounded-lg w-full"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Description:</label>
          <textarea
            type="text"
            name="description"
            className="p-2 border border-sky-500 rounded-lg w-full"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Date:</label>
          <input
            type="text"
            name="date"
            className="p-2 border border-sky-500 rounded-lg w-full"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Location:</label>
          <input
            type="text"
            name="location"
            className="p-2 border border-sky-500 rounded-lg w-full"
            value={form.location}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Image:</label>
          <input
            type="file"
            name="image"
            accept="image/*" // Restrict to images
            className="p-2 border border-sky-500 rounded-lg w-full"
            onChange={handleImageChange}
          />
        </div>

        {/* <div className="sm:col-span-3">
          <label htmlFor="status" className="block text-sm font-medium leading-6 text-gray-900">
            Player Status
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
          >
            <option value="" disabled>
              Status
            </option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Injury</option>
            <option>Pending</option>
          </select>
        </div> */}

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          disabled={isLoading}
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default HomeContent;