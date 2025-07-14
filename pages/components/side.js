"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowsAlt, faCalendarCheck, faCamera, faExpandArrowsAlt, faPerson, faTimes, faBars } from '@fortawesome/free-solid-svg-icons';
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
      setPosition({ x: initialX, y: 330 });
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
    >
      <div
        className={`w-[100px] rounded-xl mx-auto text-center bg-gray-100 tracking-tighter flex flex-col font-kalnia gap-4 py-4 text-gray-800 text-[12px] transition-all duration-300 shadow-xl shadow-indigo-300 ${
          isOpen ? 'h-[200px]' : 'h-[40px]'
        }`}
      >
        <div className="mb-[10px] flex justify-center items-center">
          {isOpen ? (
            <>
               <FontAwesomeIcon
                  icon={faTimes}
                  className="cursor-pointer text-gray-800 hover:text-orange-500 hover:scale-110 transition-transform w-4 h-4"
                  onClick={toggleSidebar}
                />
            </>
          ) : (
            <FontAwesomeIcon
              icon={faBars}
              className="cursor-pointer text-gray-800 hover:text-orange-500"
              onClick={toggleSidebar}
            />
          )}
        </div>
        {isOpen && (
          <>
            <Link href="/players" className="btn2 hover:text-orange-500">
              <FontAwesomeIcon icon={faPerson} className="w-5 h-5 mr-[1px] inline-block align-middle" />
              <span className="inline-block align-middle">Players</span>
            </Link>
            <Link href="/upcomings" className="btn2 hover:text-orange-500">
              <FontAwesomeIcon icon={faCalendarCheck} className="w-5 h-5 mr-[1px] inline-block align-middle" />
              <span className="inline-block align-middle">Events</span>
            </Link>
            <Link href="/fullGallery" className="btn2 hover:text-orange-500">
              <FontAwesomeIcon icon={faCamera} className="w-5 h-5 mr-[1px] inline-block align-middle" />
              <span className="inline-block align-middle">Gallery</span>
            </Link>
             <FontAwesomeIcon icon={faExpandArrowsAlt} className="mt-3 mx-auto text-bg-danger h-4 w-4 inline-block align-middle" />
          </>
        )}
      </div>
    </div>
  );
}

export default Side;