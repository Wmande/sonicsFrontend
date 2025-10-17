"use client";

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../app/globals.css";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBasketball } from "@fortawesome/free-solid-svg-icons";
import { getImageUrl } from "../lib/cloudinary";  

const AUTO_SCROLL_INTERVAL = 4000;

export default function CenterMode() {
  const [events, setEvents] = useState([]);
  const [imageSources, setImageSources] = useState({});
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);

  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/events`);
        if (response.data.success) {
          const filtered = response.data.data.filter((event) => event.imageUrl);
          setEvents(filtered);
          setImageSources(
            filtered.reduce((acc, event) => {
              acc[event.id] = event.imageUrl;
              return acc;
            }, {})
          );
        } else {
          setError("Failed to fetch events.");
        }
      } catch {
        setError("Error fetching events.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width < 768) setCardsPerView(1); // Mobile
      else if (width < 1024) setCardsPerView(2); // Tablet
      else setCardsPerView(3); // Desktop
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  useEffect(() => {
    if (events.length === 0) return;

    startAutoScroll(0);

    return () => stopAutoScroll();
  }, [events, cardsPerView]);

  const startAutoScroll = (startIndex = 0) => {
    scrollToIndex(startIndex);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const newIndex = (prevIndex + 1) % events.length;
        scrollToIndex(newIndex);
        return newIndex;
      });
    }, AUTO_SCROLL_INTERVAL);
  };

  const stopAutoScroll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const scrollToIndex = (index) => {
    const container = containerRef.current;
    const cardWidth = container.scrollWidth / events.length;
    const scrollTo = index * cardWidth;

    container.scrollTo({
      left: scrollTo,
      behavior: "smooth",
    });
  };

  const handleImageError = (eventId) => {
    setImageSources((prev) => ({
      ...prev,
      [eventId]: "/bbllogo.jpeg",
    }));
  };

  const scrollByAmount = (direction) => {
    stopAutoScroll();
    const newIndex = (currentIndex + direction + events.length) % events.length;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
    startAutoScroll(newIndex);
  };

  return (
    <section className="py-10 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 relative">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Upcoming Events
        </h2>

        {isLoading && (
          <div className="flex items-center justify-center gap-2">
            <FontAwesomeIcon
              icon={faBasketball}
              bounce
              className="rounded-full text-[#f26e19]/90 w-[30px] h-[30px]"
            />
            <span className="text-gray-500">Loading Events...</span>
          </div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!isLoading && !error && events.length === 0 && (
          <p className="text-center text-gray-400">No events available.</p>
        )}

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scrollByAmount(-1)}
            className="absolute z-10 top-1/2 -left-4 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          {/* Scrollable Cards */}
          <div
            ref={containerRef}
            className="flex overflow-x-scroll scroll-smooth snap-x snap-mandatory scrollbar-hide"
          >
            {events.map((event) => (
              <div
                key={event.id}
                className="flex-shrink-0 snap-start transition-shadow hover:shadow-xl rounded-xl bg-white px-2"
                style={{
                  width: `${100 / cardsPerView}%`,
                  maxWidth: "100%",
                }}
              >
                <Link href="/upcomings">
                  <div className="relative w-full h-[45vh] rounded-lg">
                    <img 
                        src={getImageUrl(imageSources[event.id] || event.imageUrl, 'medium')} 
                        alt={event.name || "Event"} 
                        loading="lazy" 
                      />
                  </div>
                </Link>
                <div className="p-4">
                  <h3 className="text-base font-semibold text-gray-800 truncate">{event.name}</h3>
                  <p className="text-sm text-gray-700 truncate">{event.location}</p>
                  <p className="text-sm text-gray-700 truncate">{event.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scrollByAmount(1)}
            className="absolute z-10 top-1/2 -right-4 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-100 transition"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Carousel Dots */}
        {events.length > 0 && (
          <div className="flex justify-center mt-6 space-x-2">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  stopAutoScroll();
                  setCurrentIndex(index);
                  scrollToIndex(index);
                  startAutoScroll(index);
                }}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex ? "bg-gray-800 scale-110" : "bg-gray-300"
                } transition-all`}
              ></button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}