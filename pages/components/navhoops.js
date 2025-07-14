"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import "../../app/globals.css";

export default function NavHoops() {
  const [navBg, setNavBg] = useState("#000000b3");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setNavBg("#000000b3");
      } else {
        setNavBg("#000000b3");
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
      className={`w-3/4 mx-auto rounded-2xl h-[60px] mt-2 left-0 z-50 transition-colors duration-300`}
    >
      <div className="flex flex-row justify-center text-md font-kalnia3 h-20 gap-8 pt-4 uppercase tracking-tighter">
        <Link href="/" className="btn hover:scale-90 hover:text-orange-500 text-stone-200">
          Home
        </Link>
        <Link href="/#event3" className="btn hover:scale-90 hover:text-orange-500 text-stone-200">
          About
        </Link>
        <Link href="/" className="btn hover:scale-90 hover:text-orange-500 text-stone-200">
          Contacts
        </Link>
      </div>
    </div>
  );
}