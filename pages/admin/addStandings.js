"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../app/globals.css";
import Link from "next/link";

const teams = [
  "Bungoma Poly",
  "Cheptais Hunters",
  "Chetambe Bulls",
  "Team Seven",
  "Jogoo Club",
  "FSK Tigers",
  "Kisiwa Rockets",
  "Malaba Hawks",
];

const initialForm = {
  team: "",
  gamesPlayed: 0,
  won: 0,
  lost: 0,
  points: 0,
  conference: "",
};

const StandingsManager = () => {
  const [formData, setFormData] = useState(initialForm);
  const [standings, setStandings] = useState([]);
  const [status, setStatus] = useState({ loading: false, message: "" });
  const [editingTeam, setEditingTeam] = useState(null);

  const fetchStandings = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/standings`);
      if (res.data && res.data.data) {
        setStandings(res.data.data);
      }
    } catch (err) {
      console.error("Failed to fetch standings", err);
    }
  };

  useEffect(() => {
    fetchStandings();
  }, []);

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: ["team", "conference"].includes(name) ? value : parseInt(value, 10),
  }));
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: "" });

    try {
      if (editingTeam) {
        await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/api/standings/${editingTeam}`, formData);
        setStatus({ loading: false, message: "Team updated successfully." });
      } else {
        await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/standings`, formData);
        setStatus({ loading: false, message: "Team added successfully." });
      }

      setFormData(initialForm);
      setEditingTeam(null);
      fetchStandings();
    } catch (error) {
      setStatus({
        loading: false,
        message:
          error.response?.data?.message || "Something went wrong. Try again.",
      });
    }
  };

  const handleEdit = (teamData) => {
    setFormData(teamData);
    setEditingTeam(teamData.team);
    setStatus({ loading: false, message: "" });
  };

  const handleDelete = async (team) => {
    if (confirm(`Are you sure you want to delete ${team}?`)) {
      try {
        await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/standings/${team}`);
        fetchStandings();
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link href="/" className="inline-block mb-6">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>
      <h1 className="text-2xl font-bold mb-6 text-center">Team Standings Manager</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-lg rounded-xl mb-10 space-y-4">
        <div className="text-xl font-semibold mb-4">
          {editingTeam ? "Edit Team" : "Add Team Standing"}
        </div>

        
          <div>
            <label className="block text-sm font-medium">Conference</label>
          <select
            name="conference"
            value={formData.conference}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
          >
            <option value="" disabled>Select Conference</option>
            <option value="Bungoma">Bungoma conference</option>
            <option value="Kimilili">Kimilili conference</option>
          </select>
          </div>

          <div>
          <label className="block text-sm font-medium">Select Team</label>
          <select
            name="team"
            value={formData.team}
            onChange={handleChange}
            className="cursor-pointer block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm"
            required
            disabled={!!editingTeam}
          >
            <option value="">Select team</option>
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["gamesPlayed", "won", "lost", "points"].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium capitalize">
                {field.replace(/([A-Z])/g, " $1")}
              </label>
              <input
                type="number"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                min={0}
                className="mt-1 block w-full border rounded px-3 py-2"
                required
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={status.loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {status.loading ? "Submitting..." : editingTeam ? "Update" : "Submit"}
        </button>

        {status.message && (
          <p className="text-center text-sm mt-3 text-gray-700">{status.message}</p>
        )}
      </form>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="min-w-full text-sm text-left border">
          <thead className="bg-gray-100 text-gray-700 uppercase font-semibold">
            <tr>
              <th className="py-2 px-4 border">Team</th>
              <th className="py-2 px-4 border">Conference</th>
              <th className="py-2 px-4 border">Games</th>
              <th className="py-2 px-4 border">Won</th>
              <th className="py-2 px-4 border">Lost</th>
              <th className="py-2 px-4 border">Points</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {["Bungoma", "Kimilili"].map((conf) => {
              const filtered = standings.filter((team) => team.conference === conf);
              return (
                <React.Fragment key={conf}>
                  <tr className="bg-indigo-50 text-indigo-800 font-semibold">
                    <td colSpan={7} className="py-2 px-4 border text-center uppercase">
                      {conf} Conference
                    </td>
                  </tr>

                  {filtered.map((team) => (
                    <tr key={team.team} className="border-t hover:bg-gray-50">
                      <td className="py-2 px-4 border">{team.team}</td>
                      <td className="py-2 px-4 border">{team.conference}</td>
                      <td className="py-2 px-4 border">{team.gamesPlayed}</td>
                      <td className="py-2 px-4 border">{team.won}</td>
                      <td className="py-2 px-4 border">{team.lost}</td>
                      <td className="py-2 px-4 border">{team.points}</td>
                      <td className="py-2 px-4 border space-x-2">
                        <button
                          onClick={() => handleEdit(team)}
                          className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(team.team)}
                          className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center py-4 text-gray-500">
                        No teams in {conf} conference.
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}

            {standings.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">
                  No standings yet.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default StandingsManager;
