"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../app/globals.css";

const teams = [
  { id: 1, name: "Bungoma Poly", image: "/poly.jpeg", slug: "bgpoly" },
  { id: 2, name: "Cheptais Hunters", image: "/cheptais.jpeg", slug: "cheptais" },
  { id: 3, name: "Chetambe Bulls", image: "/chetambe.jpeg", slug: "chetambe" },
  { id: 4, name: "FSK Tigers", image: "/fsk.jpeg", slug: "fsk" },
  { id: 5, name: "Jogoo Club", image: "/jogoo.jpeg", slug: "jogoo" },
  { id: 6, name: "Kisiwa Rockets", image: "/kisiwa.png", slug: "kisiwa" },
  { id: 7, name: "Malaba Hawks", image: "/hawks.jpeg", slug: "hawks" },
  { id: 8, name: "Team Seven", image: "/nenini.jpg", slug: "seven" },
];

const HomeContent = () => {
  const [form, setForm] = useState({
    teamA: "",
    teamAscores: "",
    teamB: "",
    teamBscores: "",
  });
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [scores, setScores] = useState([]);
  const [editingId, setEditingId] = useState(null); // Backend ID

  // Fetch scores from backend
  useEffect(() => {
    const fetchScores = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores`);
        if (res.data.success) {
          setScores(res.data.data); // data should be an array of scores with `id`
        }
      } catch (err) {
        console.error("Failed to fetch scores:", err);
      }
    };

    fetchScores();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("teamA", form.teamA);
    formData.append("teamAscores", form.teamAscores);
    formData.append("teamB", form.teamB);
    formData.append("teamBscores", form.teamBscores);
    if (image) formData.append("image", image);

    try {
      if (editingId) {
        // Update existing score
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores/${editingId}?_method=PUT`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        if (res.data.success) {
          alert("Updated successfully");
          const updatedList = scores.map((item) =>
            item.id === editingId ? res.data.data : item
          );
          setScores(updatedList);
          setEditingId(null);
        }
      } else {
        // Add new score
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        if (res.data.success) {
          alert("Score submitted");
          setScores([...scores, res.data.data]);
        }
      }

      setForm({ teamA: "", teamAscores: "", teamB: "", teamBscores: "" });
      setImage(null);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Error submitting score");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores/${id}`
      );
      if (res.data.success) {
        setScores(scores.filter((s) => s.id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete");
    }
  };

  const handleEdit = (score) => {
    setForm({
      teamA: score.teamA,
      teamAscores: score.teamAscores,
      teamB: score.teamB,
      teamBscores: score.teamBscores,
    });
    setEditingId(score.id);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Link href="/" className="inline-block mb-6">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-center mb-1">Team A</label>
          <select
            name="teamA"
            value={form.teamA}
            onChange={handleChange}
            className="block w-full rounded-md border py-1.5 px-2"
            required
          >
            <option value="" disabled>Select Team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.name}>{team.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-center mb-1">Team A Scores</label>
          <input
            type="number"
            name="teamAscores"
            value={form.teamAscores}
            onChange={handleChange}
            className="block w-full rounded-md border py-1.5 px-2"
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Team B</label>
          <select
            name="teamB"
            value={form.teamB}
            onChange={handleChange}
            className="block w-full rounded-md border py-1.5 px-2"
            required
          >
            <option value="" disabled>Select Team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.name}>{team.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-center mb-1">Team B Scores</label>
          <input
            type="number"
            name="teamBscores"
            value={form.teamBscores}
            onChange={handleChange}
            className="block w-full rounded-md border py-1.5 px-2"
            required
          />
        </div>

        <div>
          <label className="block text-center mb-1">Upload Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          disabled={isLoading}
        >
          {editingId ? "Update" : isLoading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* Table */}
      {scores.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4 text-center">Submitted Scores</h2>
          <table className="w-full border text-sm text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Team A</th>
                <th className="p-2 border">Score</th>
                <th className="p-2 border">Team B</th>
                <th className="p-2 border">Score</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((score) => (
                <tr key={score.id}>
                  <td className="p-2 border">{score.teamA}</td>
                  <td className="p-2 border">{score.teamAscores}</td>
                  <td className="p-2 border">{score.teamB}</td>
                  <td className="p-2 border">{score.teamBscores}</td>
                  <td className="p-2 border">
                    <button
                      className="text-blue-500 hover:underline mr-2"
                      onClick={() => handleEdit(score)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-500 hover:underline"
                      onClick={() => handleDelete(score.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HomeContent;
