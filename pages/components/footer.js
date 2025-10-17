"use client";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Ball from "../components/balll";
import React from "react";
import Vote from "../../pages/events/event1";
import Link from "next/link";
import "../../app/globals.css";
import "../../app/animate.css";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 py-12  relative overflow-hidden">
      {/* Subtle Basketball Background */}
      <div className="absolute inset-0 opacity-10 bg-[url('/ballsvg.jpg')] bg-cover bg-center pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 mx-auto">
          <h2 className="text-slate-100 text-xl tracking-tighter">In Partnership with</h2>
          <div className="max-w-[150px] mb-4 h-[2px] mx-auto bg-gray-100"/>
          <div className="">
            <img
              src="/wamukota.jpeg"
              alt="Wamukota Foundation Logo"
              width="80"
              height="80"
              loading="lazy"
              className="mx-auto mb-1 rounded-full shadow-lg"
            />
            <p className="text-slate-100/80 tracking-tighter text-sm px-2">The Wamukota Foundation</p>
          </div>
        </div>
        {/* Vote Component */}
        {/* <div className="mb-2 text-center">
          <Vote />
        </div> */}

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 text-gray-300 mt-4">
          {/* Contact Info Card */}
          <div className="bg-neutral-200/10 p-6 rounded-lg shadow-md text-center sm:text-left">
            <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
            <div className="flex items-center mb-1 justify-center sm:justify-start">
                <div>
                  <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-blue-500" />
                  <a href="mailto:bungomabasketballleague@gmail.com" className="tracking-wide text-blue-400 hover:text-blue-500 transition-colors">
                    bungomabasketballleague@gmail.com
                  </a>
                </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start py-[1px]">
              <FontAwesomeIcon icon={faPhone} className="mr-2 text-blue-500" />
              <a href="tel:+254717517697" className="text-blue-400 hover:text-blue-500 transition-colors">
                +254 717517697
              </a>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="bg-neutral-200/10 p-6 rounded-lg shadow-md text-center sm:text-left">
            <h3 className="text-lg font-bold text-white mb-4">Follow Us</h3>
            <Link
              href="https://www.instagram.com/bungoma_basketball_league/"
              className="flex items-center hover:text-blue-400 transition-colors justify-center sm:justify-start"
              aria-label="Visit our Instagram page"
            >
              <img
                src='/insta.png'
                width="25"
                height="25"
                alt="Instagram icon"
                loading="lazy"
                className="mr-2"
              />
              <span className="tracking-wide text-blue-400 hover:text-blue-500">bungoma_basketball_league</span>
            </Link>
          </div>

          {/* Branding Card */}
          
        </div>
        <div className="h-2" />
        {/* Copyright */}
        <div className="mt-8 mb-4 text-center">
          {/* <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="px-4 py-2 bg-blue-500 rounded-md hover:bg-blue-600 transition-colors text-white text-sm"
          >
            Back to Top
          </button> */}
        </div>
        <div className="mt-12 text-center text-sm text-gray-400">
          Copyright © 2025 Bungoma Basketball League. Website by<a href="https://www.mandevs.com/" className="underline text-indigo-600"> Mandevs developers</a> 
        </div>
      </div>
    </footer>
  );
}

export default Footer;