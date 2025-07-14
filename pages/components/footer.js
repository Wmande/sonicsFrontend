"use client";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Ball from "../components/balll";
import React from "react";
import Vote from "../events/event1";
import Link from "next/link";
import Image from "next/image";
import "../../app/globals.css";
import "../../app/animate.css";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 py-12 rounded-t-xl relative overflow-hidden">
      {/* Subtle Basketball Court Background */}
      <div className="absolute inset-0 opacity-10 bg-[url('/ballsvg.jpg')] bg-cover bg-center pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Vote Component */}
        <div className="mb-12 text-center">
          <Vote />
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-300">
          {/* Contact Info Card */}
          <div className="bg-neutral-200/10 p-6 rounded-lg shadow-md text-center sm:text-left">
            <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
            <div className="flex items-center mb-3 justify-center sm:justify-start">
              <Image
                src="/mappinn.png"
                width={15}
                height={20}
                alt="Location pin"
                className="mr-2"
              />
              <span>Kimilili, Kenya</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <FontAwesomeIcon icon={faPhone} className="mr-2 text-blue-500" />
              <a href="tel:+254798052236" className="hover:text-blue-400 transition-colors">
                +254 798052236
              </a>
            </div>
          </div>

          {/* Social Links Card */}
          <div className="bg-neutral-200/10 p-6 rounded-lg shadow-md text-center sm:text-left">
            <h3 className="text-lg font-bold text-white mb-4">Follow Us</h3>
            <Link
              href="https://www.facebook.com/groups/2401787816705791"
              className="flex items-center hover:text-blue-400 transition-colors justify-center sm:justify-start"
              aria-label="Visit our Facebook page"
            >
              <Image
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAADK0lEQVR4nO2Zz08TQRTHNzM0MQHixaMnI2jE4Mmr/4A/okej3r0oAn+AiYke9IYkpDNFDAkRqokHL4bEEzFelIqAJP5IDPvetrXQAhXSsrRjplYMboGdnd0th/0m79TN7Pcz8+bN7KthRIoUKZJUbNg8Qxj0UYZJwnCGcsxTjpv1yBOGH2u/cbNXPmscCCVy7YRDP2XwmXIUSsFgXgIbg9m28I3fFS1yJinDZWXjDhBcIgzvyDHDMR/Hk4RjStv4f0EYThsJOBGodxqHS5RD0W/z9F9arVEOFwMxTxLWDcrBDsw8/xtgE25dD2LmQzCP2xCUwQV/3A+ZHX+WVs9U24glOiey4uzLn6LreVZ0jGfE4afWXhBFud98qDbeN2wLR3H1TV5Mpctis1IVjXR5cnn3jc3hg1Z1qpVKj+YPDVti4vuG2E9X9gCoQcSxx5v70XQr5ZDzCvBwpriveTcA8pyQB6aH2Yd+r+aPjmVEeZeUUQbg8oyAPmUAT9eDevS+W2lotlCuiPupNXFzqrAdx55l9h+TwbySeXnZ0qk4498a5/65VznPY8YS6dOhpI+Mt5myw/zs8qbn8ajqZpbXXp2XzeVtB8DY1w0tAMpwXGEF8JPOyxYKToDHc7/0VoBjSmUFlvwGGNAEoBxyKgDlgweApUAA7k2viXypsiO2GhwBpa2q47l8qSK6X2QDAXCdQo9cnriNVBVCtI9Y/qeQyibWAfhR3ApsEyfDAJiEUkBlVLZHQgAYUNjYhONt1wAxbnarfKgcGU3viC8rzirEFtYdz7U+cZv/KGIs3eUaoL4KswolLtgyyhQvc6ppFDQA4WZvqB80vgIwXPLcvZMds2YDEIa3DK2PeobTzQIgHN4bSUENLfHF45TBavgA4ENbpS7Z7lNpbOkDgE0T5nnDT8l2n1sIPQCwCcNrRhCS7T43XTrPAAxWfZ95hxh0yo6Z3wBEbtghs8MIRbI6xbFnt2u3GgDkaqVSu9p40WC2TZ7YhMOcKoC8qhB5wjblL6YGkpet2qpwnHhtlgqLRbuybleFDLNoVx6kVi15Ja61R4atU832GylSJONg6DekIcfGE7hs2QAAAABJRU5ErkJggg=="
                width={25}
                height={25}
                alt="Facebook icon"
                className="mr-2"
              />
              <span>Facebook</span>
            </Link>
          </div>

          {/* Branding Card */}
          <div className="bg-neutral-200/10 p-6 rounded-lg shadow-md text-center sm:text-left lg:text-center">
            <h3 className="text-lg font-bold text-white mb-4">Sonics Basketball</h3>
            <p className="text-sm text-gray-400 mb-4">
              Empowering youth through basketball in Kimilili, Kenya.
            </p>
            <div className="flex justify-center lg:justify-end mt-2">
              <div className="relative w-8 h-8 animate-bounce-slow">
                <Ball />
              </div>
            </div>
          </div>
        </div>
        <div className="h-16" />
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
          Copyright © 2025 Sonics Basketball. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;