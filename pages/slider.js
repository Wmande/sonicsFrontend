"use client";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "../app/globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import { faCircleRight, faCircleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import Image from "next/image";

function CenterMode() {
  const [centerSlide, setCenterSlide] = useState(0);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageSources, setImageSources] = useState({});

  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/events`);
        if (response.data.success) {
          const filteredEvents = response.data.data.filter((event) => event.imageUrl);
          setEvents(filteredEvents);
          setImageSources(
            filteredEvents.reduce((acc, event) => {
              acc[event.id] = event.imageUrl;
              return acc;
            }, {})
          );
        } else {
          setError("Failed to fetch events");
        }
      } catch (err) {
        setError(err.response?.data?.error || "Something went wrong, try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
    const interval = setInterval(() => {
      if (!error && events.length > 0) fetchEvents();
    }, 1800000); // 30 minutes
    return () => clearInterval(interval);
  }, [error, events.length]);

  const handleImageError = (eventId, originalUrl) => {
    console.error("Image failed to load:", originalUrl);
    setImageSources((prev) => ({
      ...prev,
      [eventId]: "/fallback-image.jpg", // Update only the failed image
    }));
  };

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: Math.min(3, events.length || 1),
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 640,
        settings: {
          slidesToShow: Math.min(2, events.length || 1),
          centerPadding: "20px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: Math.min(2, events.length || 1),
          centerPadding: "30px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(3, events.length || 1),
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: Math.min(3, events.length || 1),
          centerPadding: "60px",
        },
      },
    ],
    afterChange: (current) => setCenterSlide(current),
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
  };

  return (
    <div className="bg-transparent mx-auto py-12 px-4 sm:px-6 lg:px-8 max-w-7xl relative">
      {isLoading && <p className="text-center text-gray-500">Loading events, please wait...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!isLoading && !error && events.length === 0 && (
        <p className="text-center text-gray-500">No events available.</p>
      )}
      {!isLoading && !error && events.length > 0 && (
        <Slider {...settings}>
          {events.map((event, index) => (
            <Link href="/upcomings" key={event.id} className="block">
              <div
                className={`p-2 sm:p-3 lg:p-4 rounded-xl transition-all duration-300 ${
                  centerSlide === index
                    ? "scale-105 hover:scale-110 shadow-xl"
                    : "scale-90 opacity-75 hover:opacity-100 shadow-md"
                }`}
              >
                <div className="relative w-full h-40 sm:h-40 md:h-48 lg:h-56 rounded-xl mx-auto overflow-hidden">
                  <Image
                    src={imageSources[event.id] || event.imageUrl}
                    alt={event.name || `Gallery Image ${index + 1}`}
                    fill
                    className="object-cover rounded-xl"
                    placeholder="blur" // ✅ Valid value
                    blurDataURL="/eight.png"
                    onError={() => handleImageError(event.id, event.imageUrl)}
                  />
                </div>
              </div>
            </Link>
          ))}
        </Slider>
      )}
    </div>
  );
}

function CustomNextArrow(props) {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 right-4 -translate-y-1/2 z-10 p-3 bg-gray-800 text-white rounded-full cursor-pointer hover:bg-gray-600 transition-all duration-300 hover:scale-110"
      onClick={onClick}
      aria-label="Next Slide"
    >
      <FontAwesomeIcon icon={faCircleRight} className="w-6 h-6" />
    </button>
  );
}

function CustomPrevArrow(props) {
  const { onClick } = props;
  return (
    <button
      className="absolute top-1/2 left-4 -translate-y-1/2 z-10 p-3 bg-gray-800 text-white rounded-full cursor-pointer hover:bg-gray-600 transition-all duration-300 hover:scale-110"
      onClick={onClick}
      aria-label="Previous Slide"
    >
      <FontAwesomeIcon icon={faCircleLeft} className="w-6 h-6" />
    </button>
  );
}

export default CenterMode;