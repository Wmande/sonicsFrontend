"use client";
import React, { useEffect, useState } from 'react'
import { Target } from 'lucide-react'

const teams = [
  { name: "Bungoma Poly", image: "/poly.jpeg" },
  { name: "Cheptais Hunters", image: "/cheptais.jpeg" },
  { name: "Chetambe Bulls", image: "/chetambe.jpeg" },
  { name: "FSK Tigers", image: "/fsk.jpeg" },
  { name: "Jogoo Club", image: "/jogoo.jpeg" },
  { name: "Kisiwa Rockets", image: "/kisiwa.png" },
  { name: "Malaba Hawks", image: "/hawks.jpeg" },
  { name: "Team Seven", image: "/nenini.jpg" },
];

export default function StyledStandings() {
    const [standings, setStandings] = useState([
        // Mock data sorted by conference and points
        { team: "FSK Tigers", conference: "Kimilili", gamesPlayed: 13, won: 8, lost: 5, points: 21 },
        { team: "Team Seven", conference: "Kimilili", gamesPlayed: 13, won: 8, lost: 5, points: 21 },
        { team: "Chetambe Bulls", conference: "Kimilili", gamesPlayed: 13, won: 5, lost: 8, points: 18 },
        { team: "Cheptais Hunters", conference: "Kimilili", gamesPlayed: 13, won: 4, lost: 9, points: 15 },
        { team: "Jogoo Club", conference: "Bungoma", gamesPlayed: 13, won: 12, lost: 1, points: 25 },
        { team: "Malaba Hawks", conference: "Bungoma", gamesPlayed: 13, won: 9, lost: 4, points: 22 },
        { team: "Kisiwa Rockets", conference: "Bungoma", gamesPlayed: 13, won: 5, lost: 8, points: 18 },
        { team: "Bungoma Poly", conference: "Bungoma", gamesPlayed: 13, won: 0, lost: 13, points: 4 },
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const getTeamLogo = (teamName) => {
        const team = teams.find((t) => t.name === teamName);
        return team?.image || "/placeholder.jpg";
    };

    // Sort teams by points (descending)
    const sortTeamsByPoints = (teams) => {
        return teams.sort((a, b) => b.points - a.points);
    };

    const getRowStyling = (index, totalTeams) => {
        if (index === 0) {
            // First place - gold gradient
            return "bg-gradient-to-r from-yellow-50 to-amber-50 hover:from-yellow-100 hover:to-amber-100 border-l-4 border-l-yellow-400";
        } else if (index === 1 && totalTeams > 1) {
            // Second place - silver gradient
            return "bg-gradient-to-r from-gray-50 to-slate-50 hover:from-gray-100 hover:to-slate-100 border-l-4 border-l-gray-400";
        } else if (index === 2 && totalTeams > 2) {
            // Third place - bronze gradient
            return "bg-gradient-to-r from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-l-4 border-l-orange-400";
        } else if (index === totalTeams - 1 && totalTeams > 3) {
            // Last place - red tint
            return "bg-gradient-to-r from-red-25 to-pink-25 hover:from-red-50 hover:to-pink-50 border-l-4 border-l-red-300";
        }
        return "hover:bg-gray-50 border-l-4 border-l-transparent hover:border-l-blue-200";
    };

    const getPointsStyling = (index, totalTeams) => {
        if (index === 0) return "text-yellow-700 font-bold bg-yellow-100 px-2 py-1 rounded-full";
        if (index === 1 && totalTeams > 1) return "text-gray-700 font-bold bg-gray-100 px-2 py-1 rounded-full";
        if (index === 2 && totalTeams > 2) return "text-orange-700 font-bold bg-orange-100 px-2 py-1 rounded-full";
        return "text-gray-800 font-semibold";
    };

    /*
    useEffect(() => {
        const fetchStandings = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/standings`);
                if (response.data.success) {
                    setStandings(response.data.data);
                } else {
                    setError("Failed to fetch standings");
                }
            } catch (err) {
                setError(err.response?.data?.error || "Something went wrong, try again later.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchStandings();
    }, []);
    */

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-64">
                <div className="text-center p-8 bg-red-50 rounded-2xl border-2 border-red-200 max-w-md">
                    <Target className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-red-800 mb-2">Unable to Load Standings</h3>
                    <p className="text-red-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 lg:space-y-12 mt-6 px-2 sm:px-0">
            {["Kimilili", "Bungoma"].map((conf) => {
                const filtered = standings.filter((s) => s.conference === conf);
                const sortedTeams = sortTeamsByPoints(filtered);
                const isKimilili = conf === "Kimilili";

                return (
                    <div key={conf} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                        {/* Conference Header */}
                        <div className={`px-4 sm:px-6 py-[8px] ${isKimilili 
                            ? 'bg-gradient-to-r from-neutral-600 via-neutral-700 to-gray-700' 
                            : 'bg-gradient-to-l from-neutral-700 via-neutral-600 to-gray-600'}`}>
                            <h2 className="text-[17px] font-bold text-white text-center">
                                {conf} Conference
                            </h2>
                            <div className="mt-2 text-center">
                                <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-white text-sm font-medium">
                                    {sortedTeams.length} Teams
                                </span>
                            </div>
                        </div>

                        {/* Table Container */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                {/* Table Header */}
                                <thead className={`${isKimilili 
                                    ? 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-900' 
                                    : 'bg-gradient-to-r from-red-100 to-pink-100 text-red-900'}`}>
                                    <tr>
                                        <th className="py-4 px-3 sm:px-6 text-left text-xs sm:text-sm font-bold uppercase tracking-wider">
                                            Team
                                        </th>
                                        <th className="py-4 px-2 sm:px-4 text-center text-xs sm:text-sm font-bold uppercase tracking-wider">
                                            <div className="hidden sm:block">Games</div>
                                            <div className="block sm:hidden">GP</div>
                                        </th>
                                        <th className="py-4 px-2 sm:px-4 text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-green-700">
                                            Won
                                        </th>
                                        <th className="py-4 px-2 sm:px-4 text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-red-700">
                                            Lost
                                        </th>
                                        <th className="py-4 px-3 sm:px-6 text-center text-xs sm:text-sm font-bold uppercase tracking-wider">
                                            <div className="hidden sm:block">Points</div>
                                            <div className="block sm:hidden">PTS</div>
                                        </th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody className="divide-y divide-gray-100">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={5} className="py-12 text-center">
                                                <div className="flex items-center justify-center gap-3">
                                                    <div className="w-8 h-8 bg-orange-500 rounded-full animate-bounce flex items-center justify-center">
                                                        <Target className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="text-gray-600 font-medium text-sm sm:text-base">
                                                        Warming up, please wait...
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : sortedTeams.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="py-12 text-center">
                                                <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                                <p className="text-gray-500 text-lg">
                                                    No teams in {conf} conference.
                                                </p>
                                            </td>
                                        </tr>
                                    ) : (
                                        sortedTeams.map((standing, index) => (
                                            <tr
                                                key={index}
                                                className={`transition-all duration-200 ${getRowStyling(index, sortedTeams.length)}`}
                                            >
                                                {/* Team Cell */}
                                                <td className="py-4 px-3 sm:px-6">
                                                    <div className="flex items-center gap-2 sm:gap-3">
                                                        {/* Rank Number */}
                                                        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold ${
                                                            index === 0 ? 'bg-yellow-400 text-yellow-900' :
                                                            index === 1 ? 'bg-gray-400 text-gray-900' :
                                                            index === 2 ? 'bg-orange-400 text-orange-900' :
                                                            'bg-gray-200 text-gray-700'
                                                        }`}>
                                                            {index + 1}
                                                        </div>

                                                        {/* Team Logo */}
                                                        <div className="relative">
                                                            <img
                                                                src={getTeamLogo(standing.team)}
                                                                alt={standing.team}
                                                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                                            />
                                                            {index === 0 && (
                                                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border border-white"></div>
                                                            )}
                                                        </div>

                                                        {/* Team Name */}
                                                        <div>
                                                            <div className="font-semibold text-gray-900 text-sm sm:text-base">
                                                                {standing.team}
                                                            </div>
                                                            <div className="text-xs text-gray-500 sm:hidden">
                                                                #{index + 1} in {conf}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Games Played */}
                                                <td className="py-4 px-2 sm:px-4 text-center">
                                                    <span className="text-lg sm:text-xl font-bold text-gray-800">
                                                        {standing.gamesPlayed}
                                                    </span>
                                                </td>

                                                {/* Won */}
                                                <td className="py-4 px-2 sm:px-4 text-center">
                                                    <span className="text-lg sm:text-xl font-bold text-green-600">
                                                        {standing.won}
                                                    </span>
                                                </td>

                                                {/* Lost */}
                                                <td className="py-4 px-2 sm:px-4 text-center">
                                                    <span className="text-lg sm:text-xl font-bold text-red-600">
                                                        {standing.lost}
                                                    </span>
                                                </td>

                                                {/* Points */}
                                                <td className="py-4 px-3 sm:px-6 text-center">
                                                    <span className={`text-lg sm:text-xl ${getPointsStyling(index, sortedTeams.length)}`}>
                                                        {standing.points}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Table Footer */}
                        {sortedTeams.length > 0 && (
                            <div className={`px-4 sm:px-6 py-4 text-center text-sm ${isKimilili 
                                ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700' 
                                : 'bg-gradient-to-r from-red-50 to-pink-50 text-red-700'} border-t border-gray-100`}>
                                <p className="font-medium">
                                    Standings sorted by total points • Updated live
                                </p>
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Legend */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 sm:p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-3 text-center">Ranking Legend</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">1st Place</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">2nd Place</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">3rd Place</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                        <span className="text-sm font-medium text-gray-700">Other</span>
                    </div>
                </div>
            </div>
        </div>
    );
}