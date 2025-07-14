"use client";
import React, { useEffect, useState } from "react";
import Event1 from "./events/event1";
import Event2 from "./events/event2";
import Event3 from "./events/event3";
import '../app/globals.css';
import Ball from "./components/ball";
import Slidee from './slider'
import Hoza from './hoza'



export default function Hoops() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const event1Section = document.getElementById("event11");
    

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsDarkMode(true); // Turn dark mode on when event1 is in view
        } else {
          setIsDarkMode(false); // Revert to light mode when event1 is out of view
        }
      },
      { threshold: 0.5 } // Adjust this threshold for when the theme should toggle (50% in view)
    );

    if (event1Section) {
      observer.observe(event1Section);
    }

    return () => {
      if (event1Section) {
        observer.unobserve(event1Section);
      }
    };
  }, []);

  return (
    <div
      className={`${
        isDarkMode ? "bg-[#3c4043] text-white" : "bg-white"
      } transition-colors duration-1000 relative z-10 px-[10px]`}
    >
      {/* Spacer */}
      {/* <div className="h-8"></div> */}

      
      {/* <section id="event1" className="py-4 scroll-content">
        <Event1 />
      </section> */}

      {/* Upcoming Events Section */}
      <section id="event11" className="scroll-content">
        <div className="h-4"></div>
        <div className="text-center mx-auto mb-8 font-kalnia3 text-2xl">
          UPCOMING EVENTS & GAMES
          <div>
          <Slidee/>

          </div>
        </div>
        <h3 className="font-kalnia2 my-24 text-center"></h3>
      </section>

      {/* Event 2 Section with Gradient Background */}
      <section
        className="bg-[#3c4043] py-8 scroll-content"
        id="event2"
      >
        <Event2 />
        <div className="h-8"></div>
        <Ball />
      </section>
      {/* <section><WithDip/></section> */}

      {/* Event 3 */}
      <section className="mb-4 scroll-content">
        <Event3 />
      </section>


      {/* Event 4 */}
      {/* <section className="mb-4">
        <Hoza/>
      </section> */}
    </div>
  );
}
