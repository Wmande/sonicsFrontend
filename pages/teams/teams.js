"use client";
import React, { useState, useRef, useEffect } from "react";
import Head from "next/head";
import "../../app/globals.css";
import "../../app/animate.css";
import Nav from "../components/top";
import Side from "../components/side";
import Bot from "../components/bottom";
import Image from "next/image";
import Cheptais from "./cheptais";
import Chetambe from "./chetambe";
import Fsk from "./fsk";
import Hawks from "./hawks";
import Kisiwa from "./kisiwa";
import Jogoo from "./jogoo";
import Seven from "./seven";
import BgPoly from "./bgpoly";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Ad Unit Component
const AdUnit = ({ slot, format = "auto", style = { display: 'block' } }) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.log('AdSense error:', err);
    }
  }, []);

  return (
    <div className="my-8 text-center">
      <ins 
        className="adsbygoogle"
        style={style}
        data-ad-client="ca-pub-8434155856469742"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

const teams = [
  { name: "Bungoma Poly", image: "/poly.jpeg", slug: "bgpoly", content: <BgPoly /> },
  { name: "Cheptais Hunters", image: "/cheptais.jpeg", slug: "cheptais", content: <Cheptais /> },
  { name: "Chetambe Bulls", image: "/chetambe.jpeg", slug: "chetambe", content: <Chetambe /> },
  { name: "FSK Tigers", image: "/fsk.jpeg", slug: "fsk", content: <Fsk /> },
  { name: "Jogoo Club", image: "/jogoo.jpeg", slug: "jogoo", content: <Jogoo /> },
  { name: "Kisiwa Rockets", image: "/kisiwa.png", slug: "kisiwa", content: <Kisiwa /> },
  { name: "Malaba Hawks", image: "/hawks.jpeg", slug: "hawks", content: <Hawks /> },
  { name: "Team Seven", image: "/nenini.jpg", slug: "seven", content: <Seven /> },
];

export default function Teams() {
  const [selectedTeam, setSelectedTeam] = useState(teams[0]);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    // Load team from localStorage if available
    const savedSlug = localStorage?.getItem("selectedTeamSlug");
    if (savedSlug) {
      const foundTeam = teams.find((team) => team.slug === savedSlug);
      if (foundTeam) {
        setSelectedTeam(foundTeam);
      }
    }
  }, []);

  useEffect(() => {
    // Save team slug to localStorage whenever it changes
    if (selectedTeam && typeof window !== 'undefined') {
      localStorage.setItem("selectedTeamSlug", selectedTeam.slug);
    }
  }, [selectedTeam]);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      }
    };
  }, []);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (el) {
      const scrollAmount = 200;
      el.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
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
      <div className="z-50 sticky top-0 bg-gray-100"><Nav/></div>
      <Side/>
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Select a Team</h1>

        {/* Ad Unit 1 - After page title */}
        {/* <AdUnit slot="1111111111" /> */}

        {/* TAB NAVIGATION with Arrows */}
        <div className="relative w-full mb-8">
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-1 rounded-full"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex justify-start md:justify-center overflow-x-auto gap-4 px-4 scrollbar-hide scroll-smooth"
          >
            {teams.map((team) => (
             <button
              key={team.slug}
              onClick={() => setSelectedTeam(team)}
              className={`flex flex-col items-center justify-center text-center px-2 py-1 border-b-2 transition shrink-0 w-24
                ${
                  selectedTeam.slug === team.slug
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-blue-500 hover:border-gray-300"
                }
                text-sm
              `}
            >
            <img
              src={team.image}
              alt={team.name}
              loading="lazy"
              className="rounded-full object-cover w-12 h-12 mb-1"
              onError={(e) => e.target.src = "/favicon.ico"}
            />
            <span className="whitespace-nowrap text-xs">{team.name}</span>
          </button>
            ))}
          </div>

          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow p-1 rounded-full"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          )}
        </div>

        {/* TEAM CONTENT */}
        <div className="bg-white shadow rounded-lg p-6">{selectedTeam.content}</div>

        {/* Ad Unit 2 - After team content */}
        <AdUnit 
          slot="2222222222" 
          format="rectangle"
          style={{ display: 'block', textAlign: 'center' }}
        />
      </div>
      <Bot/>
    </div>
  );
}