// components/TeamTabs.jsx
"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import '../../app/globals.css';

const teams = [
  "Cheptais Hunters",
  "Jogoo Club",
  "FSK Tigers",
  "Mountain Kings",
];

const formatSlug = (name) => name.toLowerCase().replace(/\s+/g, "-");

const TeamTabs = () => {
  const router = useRouter();
  const pathname = router.asPath;

  return (
    <div className="flex gap-4 mb-6 border-b border-gray-300 overflow-x-auto p-4">
      {teams.map((team) => {
        const slug = formatSlug(team);
        const isActive = pathname.includes(`/teams/${slug}`);
        return (
          <Link
            key={team}
            href={`/teams/${slug}`}
            className={`pb-2 font-semibold whitespace-nowrap ${
              isActive
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-blue-500"
            }`}
          >
            {team}
          </Link>
        );
      })}
    </div>
  );
};

export default TeamTabs;
