"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "../app/globals.css";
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
          observer.unobserve(divRef.current);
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
    <div className="relative w-full overflow-hidden font-sans m">
      {/* Background Image */}
      <div
        ref={divRef}
        className={`bg-no-repeat bg-center bg-contain transition-opacity duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: "url('/banana.png')",
          backgroundPosition: "97% center", // 👈 Shift image slightly to the right
          backgroundSize: "95%",            // 👈 Slightly reduce size to fit content
          height: "500px",
        }}
      >
        {/* Responsive height overrides */}
        <style jsx>{`
          @media (min-width: 640px) {
            div[ref] {
              height: 600px;
            }
          }
          @media (min-width: 1024px) {
            div[ref] {
              height: 700px;
            }
          }
        `}</style>

        {/* Content Over Image */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-white text-center px-4 z-20">
            {/* Example Headline Content (Uncomment if needed) */}
            {/* <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Bungoma Basketball League
            </motion.h1> */}
          </div>
        </div>
      </div>

      {/* Decorative Wave Line (Optional) */}
      <div className="bg-white h-12" />
    </div>
  );
}
