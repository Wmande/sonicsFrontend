"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "../app/globals.css";
import "../app/animate.css";
import "../app/front.css";
import Link from "next/link";

export default function Front() {
  const [isVisible, setIsVisible] = useState(false);
  const divRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting && divRef.current) {
          observer.unobserve(divRef.current); // Stop observing after visible
        }
      },
      { threshold: 0.3 }
    );

    if (divRef.current) {
      observer.observe(divRef.current);
    }

    return () => {
      if (divRef.current) observer.unobserve(divRef.current);
    };
  }, []);

  return (
    <div className="relative font-sans overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative min-h-[50vh] lg:min-h-[50vh] h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className={`absolute bg-fixed inset-0 bg-center bg-cover bg-no-repeat z-0 transition-opacity duration-1000 ${
            isVisible ? "opacity-90" : "opacity-0"
          }`}
          ref={divRef}
        ></div>

        {/* Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b h-[100vh] from-transparent to-gray-900/60 z-10"></div>

        {/* Text Content */}
        <div className="relative z-20 text-center text-white px-4 sm:px-6 lg:px-8 pb-12">
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-wider mb-4 ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
          >
            Bungoma Basketball League
          </h1>
          <p
            className={`text-lg sm:text-xl font-kalnia3 lg:text-xl mb-6 tracking-tighter ${
              isVisible ? "animate-slide-up delay-200" : "opacity-0"
            }`}
          >
            Bring the heat. Ignite the Court.
          </p>
          <div
            className={`flex flex-col sm:flex-row justify-center pb-8 gap-3 sm:gap-4 ${
              isVisible ? "animate-slide-up delay-400" : "opacity-0"
            }`}
          >
            <Link
              href="/#event11"
              className="bg-transparent w-fit mx-auto border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold py-2 px-5 sm:py-3 sm:px-6 rounded-full transition duration-300"
            >
              Game Schedule
            </Link>
          </div>
        </div>
      </div>

      {/* Animated SVG Wave */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        className="absolute bottom-0 w-full h-[150px] z-10 mt-8 mb-12"
      >
        <motion.path
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          d="M0,192L48,170.7C96,149,192,107,288,90.7C384,75,480,85,576,122.7C672,160,768,224,864,229.3C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
