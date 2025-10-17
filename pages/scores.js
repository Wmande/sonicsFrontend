"use client";
import React, { useEffect, useState } from 'react'
import "../app/globals.css";
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBasketball } from '@fortawesome/free-solid-svg-icons';
import Nav from './components/top'
import Side from './components/side'
import Bot from './components/bottom'
import Head from 'next/head';

// Ad Unit Component
// const AdUnit = ({ slot, format = "auto", style = { display: 'block' } }) => {
//   useEffect(() => {
//     try {
//       (window.adsbygoogle = window.adsbygoogle || []).push({});
//     } catch (err) {
//       console.log('AdSense error:', err);
//     }
//   }, []);

//   return (
//     <div className="my-8 text-center">
//       <ins 
//         className="adsbygoogle"
//         style={style}
//         data-ad-client="ca-pub-8434155856469742"
//         data-ad-slot={slot}
//         data-ad-format={format}
//         data-full-width-responsive="true"
//       />
//     </div>
//   );
// };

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

export default function Scores() {
    const [scores, setScores] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const getTeamLogo = (teamName) => {
        const team = teams.find((t) => t.name === teamName);
        return team?.image || "/placeholder.jpg";
    };

    useEffect(() => {
        const fetchScores = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/recent-scores`);
                if (response.data.success) {
                    setScores(response.data.data);
                } else {
                    setError("Failed to fetch scores");
                }
            } catch (err) {
                setError(err.response?.data?.error || "Something went wrong, try again later.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchScores();
    }, []);

    // Function to render scores with ads
    const renderScoreWithAds = (score, index) => {
        const shouldShowAd = (index + 1) % 4 === 0; // Show ad after every 4 scores
        
        return (
            <React.Fragment key={index}>
                <div className="p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0 sm:justify-between">
                        {/* Team A */}
                        <div className="flex items-center space-x-3 sm:space-x-4">
                            <img 
                                src={getTeamLogo(score.teamA)} 
                                alt={score.teamA} 
                                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-gray-200 shadow-sm" 
                            />
                            <div>
                                <h3 className="font-semibold text-gray-800 text-sm sm:text-lg">{score.teamA}</h3>
                            </div>
                        </div>

                        {/* Score Display */}
                        <div className="flex items-center space-x-4 sm:space-x-6">
                            <div className="text-center">
                                <div className="text-xl sm:text-3xl font-bold text-gray-800 bg-gray-100 px-3 sm:px-4 py-1 sm:py-2 rounded-lg min-w-[45px] sm:min-w-[60px]">
                                    {score.teamAscores}
                                </div>
                            </div>
                            
                            <div className="text-gray-400 font-medium text-base sm:text-lg">VS</div>
                            
                            <div className="text-center">
                                <div className="text-xl sm:text-3xl font-bold text-gray-800 bg-gray-100 px-3 sm:px-4 py-1 sm:py-2 rounded-lg min-w-[45px] sm:min-w-[60px]">
                                    {score.teamBscores}
                                </div>
                            </div>
                        </div>

                        {/* Team B */}
                        <div className="flex items-center space-x-3 sm:space-x-4">
                            <div className="text-right">
                                <h3 className="font-semibold text-gray-800 text-sm sm:text-lg">{score.teamB}</h3>
                            </div>
                            <img 
                                src={getTeamLogo(score.teamB)} 
                                alt={score.teamB} 
                                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-gray-200 shadow-sm" 
                            />
                        </div>
                    </div>

                    {/* Winner Indicator */}
                    {score.teamAscores !== score.teamBscores && (
                        <div className="mt-3 sm:mt-4 text-center">
                            <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-green-100 text-green-800">
                                {score.teamAscores > score.teamBscores ? score.teamA : score.teamB} Wins
                            </span>
                        </div>
                    )}
                </div>

                {/* Insert ad after every 4 scores */}
                {/* {shouldShowAd && scores.length > index + 1 && (
                    <div className="px-4 sm:px-6 py-4 bg-gray-50">
                        <AdUnit 
                            slot={`${4444444440 + Math.floor(index / 4)}`} 
                            format="rectangle"
                            style={{ display: 'block', textAlign: 'center' }}
                        />
                    </div>
                )} */}
            </React.Fragment>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <Head>
                <title>Bungoma basketball league</title>
                <meta name="Bungoma basketball league" content="Bungoma basketball league" />
                <link rel="icon" href='/favicon.ico' />
                
                {/* Google AdSense Script */}
                <script 
                    async 
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8434155856469742"
                    crossOrigin="anonymous"
                />
            </Head>
            
            <Nav/>
            <Side/>
            
            <div className="container mx-auto px-4 py-4 sm:py-8">
                <div className="text-center mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 mb-2">Recent Scores</h1>
                    <div className="w-16 sm:w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                {/* Ad Unit 1 - After header */}
                {/* <div className="max-w-4xl mx-auto mb-6">
                    <AdUnit slot="1111111111" />
                </div> */}

                <div className="max-w-4xl mx-auto">
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                            <div className="flex items-center">
                                <div className="text-red-600 text-xs sm:text-sm font-medium">{error}</div>
                            </div>
                        </div>
                    )}

                    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                        {isLoading ? (
                            <div className="p-8 sm:p-12 text-center">
                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <FontAwesomeIcon
                                        icon={faBasketball}
                                        bounce
                                        className="text-orange-500 text-2xl sm:text-3xl"
                                    />
                                </div>
                                <p className="text-gray-600 text-base sm:text-lg font-medium">Checking scoreline, please wait...</p>
                            </div>
                        ) : scores.length === 0 ? (
                            <div className="p-8 sm:p-12 text-center">
                                <FontAwesomeIcon
                                    icon={faBasketball}
                                    className="text-gray-300 text-3xl sm:text-4xl mb-4"
                                />
                                <p className="text-gray-500 text-base sm:text-lg">No recent scores available</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {scores.map((score, index) => renderScoreWithAds(score, index))}
                            </div>
                        )}
                    </div>

                    {/* Ad Unit 2 - After scores table */}
                    {/* {!isLoading && scores.length > 0 && (
                        <AdUnit 
                            slot="2222222222" 
                            format="leaderboard"
                            style={{ display: 'block', textAlign: 'center' }}
                        />
                    )} */}
                </div>
            </div>
            <Bot/>    
        </div>
    )
}