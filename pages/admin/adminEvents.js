"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import "../../app/globals.css";
import Nav from "../components/top";
import Bot from "../components/bottom";
import Nav2 from "../components/side";
import Ball from "../components/ball";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapPin } from "@fortawesome/free-solid-svg-icons";

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/events`);
        if (response.data.success) {
          // Filter events with imageUrl, no sorting needed since backend handles it
          setEvents(response.data.data.filter((event) => event.imageUrl));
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
    const interval = setInterval(fetchEvents, 1800000); // Refresh every 30 minutes
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this submission?")) return;

    try {
      const response = await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`);
      if (response.data.success) {
        setEvents((prev) => prev.filter((event) => event.id !== id));
        alert("Submission deleted successfully");
      } else {
        setError("Failed to delete submission: " + response.data.error);
      }
    } catch (err) {
      setError("Error deleting submission: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <>
       <Link href="/" className="inline-block py-4 px-4">
        <div className="bg-indigo-500 px-4 py-2 rounded-xl text-white hover:scale-110 transition-transform">
          Back Home
        </div>
      </Link>
      <div className="relative z-40">
        <Nav2 />
      </div>
      <h1 className="text-2xl font-bold font-kalnia text-xl mb-6 pl-2">Upcoming Events</h1>
      <div className="max-w-4xl mx-auto p-4 relative z-10">
        
        {isLoading && (
          <p className="text-center text-gray-900">
            <Ball />
            <span><h1 className="font-kalnia">Loading events...</h1></span>
          </p>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}
        {!isLoading && !error && events.length === 0 && (
          <p className="text-center text-gray-500">No events found.</p>
        )}

        {!isLoading && !error && events.length > 0 && (
          <div className="">
            {events.map((event) => (
              <div
                key={event.id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:cursor-pointer mx-auto text-center transition-shadow flex flex-col lg:grid lg:grid-cols-2 mb-4"
              >
                {event.imageUrl && (
                  <div className="mt-4 relative w-[170px] h-[220px] lg:w-[240px] lg:h-[290px] mx-auto z-0">
                    <Image
                      src={event.imageUrl}
                      alt={event.name || "Event Image"}
                      fill
                      className="object-cover rounded-md"
                      onError={() => console.error("Image failed to load:", event.imageUrl)}
                      placeholder="blur"
                      blurDataURL="/placeholder-image.jpg"
                    />
                  </div>
                )}

                <div className="mt-8">
                  <h2 className="text-xl text-gray-600 font-semibold mb-4">{event.name}</h2>
                  <p className="text-gray-600 mt-1">{event.description}</p>
                  <p className="text-gray-500 mt-1">
                    <strong>Event Date:</strong> {event.date}
                  </p>
                  <p className="text-gray-500 mb-4">
                      <FontAwesomeIcon icon={faMapPin}/><span className="ml-1">{event.location}</span>
                  </p>
                  {/* <p className="text-gray-500 mt-1">
                    <strong>Created At:</strong> {new Date(event.createdAt).toLocaleString()}
                  </p> */}
                  <div className="mx-auto mt-2 inline-block">
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent Link click when deleting
                        handleDelete(event.id);
                      }}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 bg-red-500 w-[140px] h-[40px] text-white rounded-lg hover:bg-red-600 transition-colors text-[20px] sm:text-xs mx-auto hover:scale-110 transition-transform"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Bot/>
    </>
  );
};

export default EventsList;