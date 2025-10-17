// Submissions.jsx
"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../app/globals.css";
import "../../app/animate.css";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Ball from "../components/ball";
import FilterSubmissions from "../components/filterPlayers";

const Submissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const fetchSubmissions = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/submissions`);
      if (response.data.success) {
        setSubmissions(response.data.data);
        setFilteredSubmissions(response.data.data);
      } else {
        setError("Failed to load submissions");
      }
    } catch (err) {
      setError("Error fetching submissions: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this submission?")) return;

    try {
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/submissions/${id}`);
      if (response.data.success) {
        setSubmissions((prev) => prev.filter((submission) => submission.id !== id));
        setFilteredSubmissions((prev) => prev.filter((submission) => submission.id !== id));
        alert("Submission deleted successfully");
      } else {
        setError("Failed to delete submission: " + response.data.error);
      }
    } catch (err) {
      setError("Error deleting submission: " + (err.response?.data?.error || err.message));
    }
  };

  const handleFilter = (filters) => {
    const filtered = submissions.filter((submission) => {
      const age = parseInt(submission.Age);
      const minAge = filters.minAge ? parseInt(filters.minAge) : null;
      const maxAge = filters.maxAge ? parseInt(filters.maxAge) : null;

      return (
        (filters.name === "" || 
          submission.Name.toLowerCase().includes(filters.name.toLowerCase())) &&
        (filters.team.length === 0 || 
           filters.team.includes(submission.Team)) &&
        (filters.position === "" || 
          submission.Position.toLowerCase().includes(filters.position.toLowerCase())) &&
        (filters.height === "" || 
          submission.Height.toLowerCase().includes(filters.height.toLowerCase())) &&
        (!minAge || age >= minAge) &&
        (!maxAge || age <= maxAge) &&
        (filters.status === "" || 
          submission.Status === filters.status)
      );
    });
    setFilteredSubmissions(filtered);
  };

  const handleSearch = (searchTerm) => {
    const filtered = submissions.filter((submission) =>
      submission.Name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSubmissions(filtered);
  };

  const toggleActive = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "text-green-600";
      case "Pending":
        return "text-yellow-500";
      case "Inactive":
        return "text-yellow-800";
      case "Injury":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };

  if (loading) return (
    <div className="text-center p-4">
      <Ball />
      <h1 className="font-kalnia">Loading oteros...</h1>
    </div>
  );
  if (error) return <div className="text-center p-4 text-red-500">{error}</div>;

  return (
    <>
      <Link href="/" className="inline-block py-4 px-4">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>
      <div className="max-w-6xl mx-auto p-4 relative z-10">
        <FilterSubmissions onFilter={handleFilter} onSearch={handleSearch} />
        {filteredSubmissions.length === 0 ? (
          <p>No players found.</p>
        ) : (
          <div className="grid gap-2 grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4">
            {filteredSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="border border-gray-200 p-2 rounded-lg shadow-sm hover:shadow-lg transition-shadow cursor-pointer groupp h-fit"
                onMouseEnter={() => setActiveId(submission.id)}
                onMouseLeave={() => setActiveId(null)}
                onTouchStart={() => toggleActive(submission.id)}
              >
                <div className="relative z-10 mx-auto text-center">
                  {submission.imageUrl && (
                    <div className="relative w-[170px] lg:w-[170px] md:w-[170px] h-40 mx-auto mt-1 z-0">
                      <img 
                        src={submission.imageUrl}
                        alt={`${submission.Name}'s image`} 
                        loading="lazy"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  )}
                  <div className="typewriter-line">
                    <h2
                      className={`text-xs sm:text-sm md:text-base font-semibold typewriter ${
                        activeId === submission.id ? "typewriter-active" : ""
                      }`}
                      style={{ "--delay": "0s" }}
                    >
                      {submission.Name}
                    </h2>
                  </div>
                  <div className="typewriter-line">
                    <p
                      className={`text-[10px] sm:text-xs md:text-sm typewriter ${
                        activeId === submission.id ? "typewriter-active" : ""
                      }`}
                      style={{ "--delay": "1s" }}
                    >
                      Position: {submission.Position}
                    </p>
                  </div>
                  <div className="typewriter-line">
                    <p
                      className={`text-[10px] sm:text-xs md:text-sm typewriter ${
                        activeId === submission.id ? "typewriter-active" : ""
                      }`}
                      style={{ "--delay": "2s" }}
                    >
                      Height: {submission.Height}
                    </p>
                  </div>
                  <div className="typewriter-line">
                    <p
                      className={`text-[10px] sm:text-xs md:text-sm typewriter ${
                        activeId === submission.id ? "typewriter-active" : ""
                      }`}
                      style={{ "--delay": "3s" }}
                    >
                      Age: {submission.Age}
                    </p>
                  </div>
                  <div className="typewriter-line">
                    <p
                      className={`text-[10px] sm:text-xs md:text-sm typewriter ${
                        activeId === submission.id ? "typewriter-active" : ""
                      }`}
                      style={{ "--delay": "4s" }}
                    >
                      Status:{" "}
                      <FontAwesomeIcon
                        icon={faCircle}
                        className={`${getStatusColor(submission.Status)} mr-1`}
                      />
                      {submission.Status}
                    </p>
                  </div>
                  <div className="mt-1 sm:mt-2 flex justify-center space-x-2">
                    <Link href={`/admin/edit/${submission.id}`}>
                      <button className="px-2 sm:px-3 py-0.5 sm:py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-[10px] sm:text-xs">
                        Edit
                      </button>
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(submission.id);
                      }}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-[10px] sm:text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Submissions;