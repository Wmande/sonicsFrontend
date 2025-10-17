"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarCheck, faCamera, faExpandArrowsAlt, faTimes, faBars, faPeopleGroup, faTrophy } from '@fortawesome/free-solid-svg-icons';
import '../../app/globals.css';

function Side() {
  const [position, setPosition] = useState({ x: 0, y: 330 });
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const dragRef = useRef(null);
  const initialPosition = useRef({ x: 0, y: 0 });
  const lastScrollY = useRef(0);

  // Set initial position to the far right side of the screen
  useEffect(() => {
    const updatePosition = () => {
      const windowWidth = window.innerWidth;
      const sidebarWidth = 100;
      const paddingRight = 40;
      const initialX = windowWidth - sidebarWidth - paddingRight;
      setPosition({ x: 10, y: 220 });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  // Set isMobile on the client side after hydration
  useEffect(() => {
    setIsMobile(window.innerWidth < 640);
  }, []);

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setIsOpen(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up
        setIsOpen(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseDown = (e) => {
    if (isMobile) return;
    setIsDragging(true);
    initialPosition.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = Math.max(0, Math.min(e.clientX - initialPosition.current.x, window.innerWidth - 100));
      const newY = Math.max(0, Math.min(e.clientY - initialPosition.current.y, window.innerHeight - dragRef.current.offsetHeight));
      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (isMobile) return;
    const touch = e.touches[0];
    setIsDragging(true);
    initialPosition.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    };
  };

  const handleTouchMove = (e) => {
    if (isDragging) {
      const touch = e.touches[0];
      const newX = Math.max(0, Math.min(touch.clientX - initialPosition.current.x, window.innerWidth - 100));
      const newY = Math.max(0, Math.min(touch.clientY - initialPosition.current.y, window.innerHeight - dragRef.current.offsetHeight));
      setPosition({ x: newX, y: newY });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      ref={dragRef}
      style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isMobile ? 'default' : isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        zIndex: 9999,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className='hidden lg:block md:block'
    >
      <div
        className={`w-[100px] rounded-2xl mx-auto text-center bg-white tracking-tighter 
        flex flex-col font-kalnia gap-4 py-4 text-gray-700 text-[12px] transition-all duration-300 
        border border-gray-100 shadow-lg ${isOpen ? 'h-[240px]' : 'h-[40px]'}`}
      >
        <div className="mb-[5px] flex justify-center items-center">
          {isOpen ? (
            <FontAwesomeIcon
              icon={faTimes}
              className="cursor-pointer text-gray-600 hover:text-gray-900 hover:scale-110 
              transition-all duration-200 w-4 h-4"
              onClick={toggleSidebar}
            />
          ) : (
            <FontAwesomeIcon
              icon={faBars}
              className="cursor-pointer text-gray-600 hover:text-gray-900 
              transition-all duration-200"
              onClick={toggleSidebar}
            />
          )}
        </div>
        {isOpen && (
          <>
            <Link href="/teams/teams" 
              className="btn2 px-2 py-1.5 hover:bg-gray-50 rounded-lg transition-all duration-200 
              text-gray-700 hover:text-gray-900 group">
              <FontAwesomeIcon 
                icon={faPeopleGroup} 
                className="w-5 h-5 mr-[1px] inline-block align-middle group-hover:scale-110 
                transition-transform" 
              />
              <span className="inline-block align-middle">Teams</span>
            </Link>
            <Link href="/upcomings" 
              className="btn2 px-2 py-1.5 hover:bg-gray-50 rounded-lg transition-all duration-200 
              text-gray-700 hover:text-gray-900 group">
              <FontAwesomeIcon 
                icon={faCalendarCheck} 
                className="w-5 h-5 mr-[1px] inline-block align-middle group-hover:scale-110 
                transition-transform" 
              />
              <span className="inline-block align-middle">Events</span>
            </Link>
            <Link href="/fullGallery" 
              className="btn2 px-2 py-1.5 hover:bg-gray-50 rounded-lg transition-all duration-200 
              text-gray-700 hover:text-gray-900 group">
              <FontAwesomeIcon 
                icon={faCamera} 
                className="w-5 h-5 mr-[1px] inline-block align-middle group-hover:scale-110 
                transition-transform" 
              />
              <span className="inline-block align-middle">Gallery</span>
            </Link>
            <Link href="/scores" 
              className="btn2 px-2 py-1.5 hover:bg-gray-50 rounded-lg transition-all duration-200 
              text-gray-700 hover:text-gray-900 group">
              <FontAwesomeIcon 
                icon={faTrophy} 
                className="w-5 h-5 mr-[1px] inline-block align-middle group-hover:scale-110 
                transition-transform" 
              />
              <span className="inline-block align-middle">Scores</span>
            </Link>
            <FontAwesomeIcon 
              icon={faExpandArrowsAlt} 
              className="mt-3 mx-auto text-gray-400 h-4 w-4 inline-block align-middle 
              animate-pulse" 
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Side;