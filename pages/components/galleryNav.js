"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import "../../app/globals.css";

export default function NavHoops() {
  const [navBg, setNavBg] = useState("transparent");
  const [textColor, setTextColor] = useState("text-[#e7e5e4]"); // Default text color

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setNavBg(`#000000b3`);
        setTextColor("text-stone-200"); // Change to stone-200 when scrolled
      } else {
        setNavBg("transparent");
        setTextColor("text-[#e7e5e4]"); // Revert to original color
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{ backgroundColor: navBg }}
      className="w-3/4 rounded-2xl h-[60px] mt-2 z-50 transition-colors duration-300 fixed top-0 left-1/2 transform -translate-x-1/2"
// Added fixed and top-0 for sticky nav
    >
      <div className="flex flex-row justify-center text-base font-kalnia3 h-20 gap-8 pt-4 uppercase tracking-tight">
        <Link href="/" className={`btn hover:scale-90 hover:text-orange-500 ${textColor}`}>
          Home
        </Link>
        <Link href="/#event3" className={`btn hover:scale-90 hover:text-orange-500 ${textColor}`}>
          About
        </Link>
        <Link href="/" className={`btn hover:scale-90 hover:text-orange-500 ${textColor}`}>
          Contacts
        </Link>
      </div>
    </div>
  );
}