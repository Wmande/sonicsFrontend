import React, { useState } from "react";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../app/globals.css";

const FilterSubmissions = ({ onFilter, onSearch }) => {
  const teamOptions = [
    "Bungoma Poly",
    "Cheptais Hunters",
    "Chetambe Bulls",
    "Team Seven",
    "Jogoo Club",
    "FSK Tigers",
    "Kisiwa Rockets",
    "Malaba Hawks",
  ];

  const [filters, setFilters] = useState({
    name: "",
    team: "",
    position: "",
    height: "",
    minAge: "",
    maxAge: "",
    status: "",
  });

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const applyFilters = () => {
    onFilter(filters);
    setIsOpen(false);
  };

  const clearFilters = () => {
    const cleared = {
      name: "",
      team: "", // ✅ Fix: team should be a string, not an array
      position: "",
      height: "",
      minAge: "",
      maxAge: "",
      status: "",
    };
    setFilters(cleared);
    onFilter(cleared);
  };

  return (
    <div className="relative mb-4">
      <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
        >
          <FontAwesomeIcon icon={faSliders} className="mr-2" />
          <span className="font-kalnia text-[13px]">Filter players</span>
        </button>

        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search by name..."
          className="flex-1 max-w-2xl px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {isOpen && (
        <div className="absolute z-20 mt-2 p-4 bg-white border border-gray-200 rounded-lg shadow-xl w-[95vw] sm:w-72 max-w-md">
          <div className="space-y-3">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                value={filters.name}
                onChange={handleInputChange}
                className="mt-1 w-full px-2 py-1 border rounded-md text-sm"
                placeholder="Filter by name"
              />
            </div>

            {/* Team */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Team</label>
              <select
                name="team"
                value={filters.team}
                onChange={handleInputChange}
                className="mt-1 w-full px-2 py-1 border rounded-md text-sm"
              >
                <option value="">All Teams</option>
                {teamOptions.map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Position</label>
              <select
                name="position"
                value={filters.position}
                onChange={handleInputChange}
                className="mt-1 w-full px-2 py-1 border rounded-md text-sm"
              >
                <option value="">All Positions</option>
                <option value="Center">Center</option>
                <option value="Power Forward">Power Forward</option>
                <option value="Small Forward">Small Forward</option>
                <option value="Point Guard">Point Guard</option>
                <option value="Shooting Guard">Shooting Guard</option>
              </select>
            </div>

            {/* Height */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Height</label>
              <input
                type="text"
                name="height"
                value={filters.height}
                onChange={handleInputChange}
                className="mt-1 w-full px-2 py-1 border rounded-md text-sm"
                placeholder="Filter by height"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Age Range</label>
              <div className="flex space-x-2 mt-1">
                <input
                  type="number"
                  name="minAge"
                  value={filters.minAge}
                  onChange={handleInputChange}
                  className="w-1/2 px-2 py-1 border rounded-md text-sm"
                  placeholder="Min"
                  min="0"
                />
                <input
                  type="number"
                  name="maxAge"
                  value={filters.maxAge}
                  onChange={handleInputChange}
                  className="w-1/2 px-2 py-1 border rounded-md text-sm"
                  placeholder="Max"
                  min="0"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select
                name="status"
                value={filters.status}
                onChange={handleInputChange}
                className="mt-1 w-full px-2 py-1 border rounded-md text-sm"
              >
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
                <option value="Injury">Injury</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex justify-between pt-1">
              <button
                onClick={applyFilters}
                className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm"
              >
                Apply
              </button>
              <button
                onClick={clearFilters}
                className="px-3 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSubmissions;
