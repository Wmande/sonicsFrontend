"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faCalendarCheck, faCamera, faPeopleGroup } from '@fortawesome/free-solid-svg-icons';
import '../../app/globals.css';

function Down() {
  const [isVisible, setIsVisible] = useState(true); // Track visibility of the component
  const [lastScrollY, setLastScrollY] = useState(0); // Track the last scroll position

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]); // Re-run effect when lastScrollY changes

  return (
    <div
      className={`fixed bottom-0 left-0  w-full transition-transform duration-300 z-50 lg:hidden md:hidden sm:block ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-yellow-700 max-w-full h-[45px] flex flex-row text-gray-200 items-center justify-center gap-4 sm:gap-6 md:gap-8 shadow-md">
        <Link href="/teams/teams" className="btn2 hover:text-orange-500 flex items-center text-sm">
          <FontAwesomeIcon icon={faPeopleGroup} className="w-5 h-5 mr-1" />
          <span>Teams</span>
        </Link>
        <Link href="/upcomings" className="btn2 hover:text-orange-500 flex items-center text-sm sm:text-base">
          <FontAwesomeIcon icon={faCalendarCheck} className="w-5 h-5 mr-1" />
          <span>Events</span>
        </Link>
        <Link href="/fullGallery" className="btn2 hover:text-orange-500 flex items-center text-sm sm:text-base">
          <FontAwesomeIcon icon={faCamera} className="w-5 h-5 mr-1" />
          <span>Gallery</span>
        </Link>
         <Link href="/scores" className="btn2 hover:text-orange-500 flex items-center text-sm sm:text-base">
          <FontAwesomeIcon icon={faTrophy} className="w-5 h-5 mr-1" />
          <span>Scores</span>
        </Link>
        {/* <FontAwesomeIcon icon={faExpandArrowsAlt} className="mt-3 mx-auto text-bg-danger h-4 w-4 inline-block align-middle" /> */}
      </div>
    </div>
  );
}

export default Down;