// app/recentscores/page.jsx (or wherever you keep pages)
"use client";

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBasketball, faTrophy, faFire } from '@fortawesome/free-solid-svg-icons';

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

export default function RecentScores() {
  const [scores, setScores] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getTeamLogo = (teamName) => {
    const team = teams.find((t) => t.name === teamName);
    return team?.image || "/placeholder.jpg";
  };

  const getWinnerInfo = (teamAScore, teamBScore, teamA, teamB) => {
    if (teamAScore > teamBScore) {
      return { winner: teamA, isWinnerA: true, margin: teamAScore - teamBScore };
    } else if (teamBScore > teamAScore) {
      return { winner: teamB, isWinnerA: false, margin: teamBScore - teamAScore };
    }
    return { winner: null, isWinnerA: null, margin: 0 };
  };

  useEffect(() => {
    const fetchScores = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores`);
        if (response.data.success) {
          // Get only the latest 5 scores
          const latestScores = response.data.data.slice(0, 5);
          setScores(latestScores);
        } else {
          setError("Failed to fetch scores.");
        }
      } catch (err) {
        setError(err.response?.data?.error || "Something went wrong.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchScores();
  }, []);

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <div className="text-red-600 font-medium">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl overflow-hidden border border-gray-200 max-w-full">
      {/* <div className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 px-4 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          {/* <FontAwesomeIcon icon={faFire} className="text-orange-400 text-xl sm:text-2xl" /> */}
          {/* <h3 className="text-white text-lg sm:text-2xl font-bold tracking-tight">Latest Results</h3> */}
          {/* <FontAwesomeIcon icon={faBasketball} className="text-orange-400 text-xl sm:text-2xl" /> */}
        {/* </div> */}
      {/* </div> */} 

      {/* Content */}
      <div className="p-4 sm:p-8">
        {isLoading ? (
          <div className="text-center py-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FontAwesomeIcon
                icon={faBasketball}
                bounce
                className="text-orange-500 text-4xl"
              />
            </div>
            <p className="text-gray-600 text-xl font-medium">Loading scores...</p>
          </div>
        ) : scores.length === 0 ? (
          <div className="text-center py-16">
            <FontAwesomeIcon
              icon={faBasketball}
              className="text-gray-300 text-5xl mb-4"
            />
            <p className="text-gray-500 text-xl">No recent scores available</p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {scores.map((score, index) => {
              const winnerInfo = getWinnerInfo(
                score.teamAscores,
                score.teamBscores,
                score.teamA,
                score.teamB
              );

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
                >
                  {/* Main Score Display - Stack on mobile, row on desktop */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0 sm:justify-between">
                    {/* Team A */}
                    <div className={`flex items-center space-x-3 sm:space-x-4 ${
                      winnerInfo.isWinnerA === true ? 'text-green-600' : 'text-gray-700'
                    }`}>
                      <div className="relative">
                        <img
                          src={getTeamLogo(score.teamA)}
                          alt={score.teamA}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-gray-100 shadow-md hover:scale-110 transition-transform duration-200"
                        />
                        {winnerInfo.isWinnerA === true && (
                          <FontAwesomeIcon
                            icon={faTrophy}
                            className="absolute -top-1 -right-1 text-yellow-500 text-xs sm:text-sm bg-white rounded-full p-1 shadow-lg"
                          />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm sm:text-base">{score.teamA}</h4>
                        {winnerInfo.isWinnerA === true && (
                          <span className="text-xs sm:text-sm text-green-500 font-semibold">Winner</span>
                        )}
                      </div>
                    </div>

                    {/* Score Display */}
                    <div className="flex items-center space-x-4 sm:space-x-6">
                      <div className={`text-center transform transition-transform duration-200 ${
                        winnerInfo.isWinnerA === true ? 'scale-105 sm:scale-110' : ''
                      }`}>
                        <div className={`text-2xl sm:text-3xl font-bold px-3 sm:px-4 py-1 sm:py-2 rounded-lg ${
                          winnerInfo.isWinnerA === true 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {score.teamAscores}
                        </div>
                      </div>
                      
                      <div className="text-gray-400 font-bold text-xl sm:text-2xl">vs</div>
                      
                      <div className={`text-center transform transition-transform duration-200 ${
                        winnerInfo.isWinnerA === false ? 'scale-105 sm:scale-110' : ''
                      }`}>
                        <div className={`text-2xl sm:text-3xl font-bold px-3 sm:px-4 py-1 sm:py-2 rounded-lg ${
                          winnerInfo.isWinnerA === false 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {score.teamBscores}
                        </div>
                      </div>
                    </div>

                    {/* Team B */}
                    <div className={`flex items-center space-x-3 sm:space-x-4 ${
                      winnerInfo.isWinnerA === false ? 'text-green-600' : 'text-gray-700'
                    }`}>
                      <div className="text-right">
                        <h4 className="font-bold text-sm sm:text-base">{score.teamB}</h4>
                        {winnerInfo.isWinnerA === false && (
                          <span className="text-xs sm:text-sm text-green-500 font-semibold">Winner</span>
                        )}
                      </div>
                      <div className="relative">
                        <img
                          src={getTeamLogo(score.teamB)}
                          alt={score.teamB}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-gray-100 shadow-md hover:scale-110 transition-transform duration-200"
                        />
                        {winnerInfo.isWinnerA === false && (
                          <FontAwesomeIcon
                            icon={faTrophy}
                            className="absolute -top-1 -right-1 text-yellow-500 text-xs sm:text-sm bg-white rounded-full p-1 shadow-lg"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Game Stats */}
                  {winnerInfo.winner && (
                    <div className="mt-3 sm:mt-4 text-center">
                      <span className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-50 text-green-700 rounded-full text-xs sm:text-sm font-semibold shadow-sm">
                        <FontAwesomeIcon icon={faTrophy} className="text-yellow-500" />
                        {winnerInfo.winner} wins by {winnerInfo.margin} points
                      </span>
                    </div>
                  )}

                  {/* Tie Game */}
                  {winnerInfo.winner === null && (
                    <div className="mt-3 sm:mt-4 text-center">
                      <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-50 text-blue-700 rounded-full text-xs sm:text-sm font-semibold shadow-sm">
                        Tie Game
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      {scores.length > 0 && (
        <div className="bg-gray-50 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100">
          <p className="text-gray-600 text-xs sm:text-sm font-medium">
            Showing latest {scores.length} results
          </p>
        </div>
      )}
    </div>
  );
}