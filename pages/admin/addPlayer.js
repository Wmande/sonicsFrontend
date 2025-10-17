"use client";

import Link from "next/link";
import React, { useState, useRef } from "react";
import axios from "axios";
import '../../app/globals.css';

const HomeContent = () => {
  const [form, setForm] = useState({
    name: "",
    position: "",
    height: "",
    age: "",
    status: "",
    team: "", // new field for team
  });

  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null); // to reset image input

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("position", form.position);
    formData.append("height", form.height);
    formData.append("age", form.age);
    formData.append("status", form.status);
    formData.append("team", form.team); // append team

    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/submit-user`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        alert("Success: " + response.data.message);
        setForm({
          name: "",
          position: "",
          height: "",
          age: "",
          status: "",
          team: "",
        });
        setImage(null);
        if (fileInputRef.current) fileInputRef.current.value = null;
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
        {/* Name */}
        <div>
          <label className="block text-sm font-medium leading-6 text-gray-900">Name:</label>
          <input
            type="text"
            name="name"
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Position */}
        <div>
          <label className="block text-sm font-medium leading-6 text-gray-900">Position:</label>
          <select
            name="position"
            value={form.position}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
          >
            <option value="" disabled>Select Position</option>
            <option value="Center">Center</option>
            <option value="Power Forward">Power Forward</option>
            <option value="Small Forward">Small Forward</option>
            <option value="Point Guard">Point Guard</option>
            <option value="Shooting Guard">Shooting Guard</option>
          </select>
        </div>

        {/* Height */}
        <div>
          <label className="block text-sm font-medium leading-6 text-gray-900">Height:</label>
          <input
            type="text"
            name="height"
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            value={form.height}
            onChange={handleChange}
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium leading-6 text-gray-900">Age:</label>
          <input
            type="number"
            name="age"
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            value={form.age}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        {/* Status */}
        <div className="sm:col-span-3">
          <label className="block text-sm font-medium leading-6 text-gray-900">
            Player Status
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
          >
            <option value="" disabled>Status</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Injury</option>
            <option>Pending</option>
          </select>
        </div>

        {/* Team */}
        <div className="sm:col-span-3">
          <label className="block text-sm font-medium leading-6 text-gray-900">
            Team
          </label>
          <select
            name="team"
            value={form.team}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
          >
            <option value="" disabled>Select Team</option>
            <option value="Bungoma Poly">Bungoma Poly</option>
            <option value="Cheptais Hunters">Cheptais Hunters</option>
            <option value="Chetambe Bulls">Chetambe Bulls</option>
            <option value="FSK Tigers">FSK Tigers</option>
            <option value="Jogoo Club">Jogoo Club</option>
            <option value="Kisiwa Rockets">Kisiwa Rockets</option>
            <option value="Malaba Hawks">Malaba Hawks</option>
            <option value="Team Seven">Team Seven</option>
          </select>
        </div>

         {/* Image */}
        <div>
          <label className="block text-sm font-medium leading-6 text-gray-900">Image:</label>
          <input
            ref={fileInputRef}
            type="file"
            name="image"
            accept="image/*"
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            onChange={handleImageChange}
          />
        </div>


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
