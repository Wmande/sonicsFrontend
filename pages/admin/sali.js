"use client";
import Link from 'next/link';
import React from 'react';
import '../../app/globals.css';

export default function Pason() {
  const cards = [
    {
      title: "Players",
      links: [
        { href: "/admin/addPlayer", label: "Add Player", color: "indigo" },
        { href: "/admin/adminPlayerlist", label: "Delete Player", color: "red" },
      ],
    },
    {
      title: "Events",
      links: [
        { href: "/admin/addEvent", label: "Add Event", color: "indigo" },
        { href: "/admin/adminEvents", label: "Delete Event", color: "red" },
      ],
    },
    {
      title: "Scores",
      links: [
        { href: "/admin/addScores", label: "Add Scores", color: "indigo" },
      ],
    },
    {
      title: "Standings",
      links: [
        { href: "/admin/addStandings", label: "Update Standings", color: "indigo" },
      ],
    },
    {
      title: "Gallery",
      links: [
        { href: "/admin/addImage", label: "Upload Image", color: "indigo" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-4">
       <Link href="/" className="inline-block">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">Admin Dashboard</h1>

      <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">{card.title}</h2>
            <div className="flex flex-col gap-3">
              {card.links.map((link, linkIdx) => (
                <Link
                  key={linkIdx}
                  href={link.href}
                  className={`text-center bg-${link.color}-500 hover:bg-${link.color}-600 text-white py-2 px-4 rounded-lg shadow-sm transform hover:scale-105 transition duration-200`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
