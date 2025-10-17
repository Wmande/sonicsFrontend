"use client";

import React, { useState, useEffect } from "react";
import Head from "next/head";
import axios from "axios";
import "../app/globals.css";
import Nav from "./components/top";
import Nav2 from "./components/navhoops2";
import Ball from "./components/ball";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDay, faMapMarkerAlt, faUsers, faClock } from "@fortawesome/free-solid-svg-icons";
import Footer from './components/footer'
import { motion } from "framer-motion";
import { getImageUrl } from "../lib/cloudinary";
// Ad Unit Component
// const AdUnit = ({ slot, format = "auto", style = { display: 'block' } }) => {
//   useEffect(() => {
//     try {
//       (window.adsbygoogle = window.adsbygoogle || []).push({});
//     } catch (err) {
//       console.log('AdSense error:', err);
//     }
//   }, []);

//   return (
//     <div className="my-8 text-center">
//       <ins 
//         className="adsbygoogle"
//         style={style}
//         data-ad-client="ca-pub-8434155856469742"
//         data-ad-slot={slot}
//         data-ad-format={format}
//         data-full-width-responsive="true"
//       />
//     </div>
//   );
// };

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
    const interval = setInterval(fetchEvents, 1800000);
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

  // Function to insert ads between events
  const renderEventWithAds = (event, index) => {
    const shouldShowAd = (index + 1) % 3 === 0; // Show ad after every 3 events
    
    return (
      <React.Fragment key={event.id}>
        <Link href={`/events/event/${event.id}`} className="group block">
          <div className="bg-white border border-stone-200 rounded-xl shadow-sm hover:shadow-lg hover:border-stone-300 transition-all duration-300 overflow-hidden">
            <div className="lg:grid lg:grid-cols-5 lg:gap-6">
              {/* Event Image */}
              {event.imageUrl && (
                <div className="lg:col-span-2 p-6 flex justify-center">
                  <div className="relative w-[200px] h-[250px] lg:w-full lg:h-[280px] rounded-lg overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={getImageUrl(event.imageUrl, 'medium')} 
                      alt={`${event.name}'s image`} 
                      loading="lazy" 
                    />
                    {/* Event number badge */}
                    <div className="absolute top-3 left-3 bg-stone-800 text-white text-xs font-bold px-2 py-1 rounded-full">
                      #{index + 1}
                    </div>
                  </div>
                </div>
              )}

              {/* Event Details */}
              <div className="lg:col-span-3 p-6 lg:py-8">
                <div className="space-y-4">
                  {/* Event Title */}
                  <div>
                    <h2 className="text-2xl font-bold text-stone-800 group-hover:text-orange-600 transition-colors duration-200 uppercase tracking-wide">
                      {event.name}
                    </h2>
                  </div>

                  {/* Event Meta Information */}
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <FontAwesomeIcon 
                        icon={faCalendarDay} 
                        className="text-orange-500 mt-1 w-4 h-4" 
                      />
                      <div>
                        <span className="text-stone-700 font-medium">Date</span>
                        <p className="text-stone-600">{event.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <FontAwesomeIcon 
                        icon={faMapMarkerAlt} 
                        className="text-red-500 mt-1 w-4 h-4" 
                      />
                      <div>
                        <span className="text-stone-700 font-medium">Location</span>
                        <p className="text-stone-600">{event.location}</p>
                      </div>
                    </div>
                  </div>

                  {/* Event Description */}
                  <div className="pt-2">
                    <p className="text-stone-700 leading-relaxed line-clamp-3">
                      {event.description}
                    </p>
                  </div>

                  {/* Call to Action */}
                  <div className="pt-4">
                    <div className="inline-flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 px-4 py-2 rounded-lg transition-colors duration-200 group-hover:bg-orange-50 group-hover:text-orange-700">
                      <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
                      <span className="font-medium text-sm">View Event Details</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
        
        {/* Insert ad after every 3 events */}
        {/* {shouldShowAd && (
          <AdUnit 
            slot={`${3333333330 + Math.floor(index / 3)}`} 
            format="rectangle"
            style={{ display: 'block', textAlign: 'center' }}
          />
        )} */}
      </React.Fragment>
    );
  };

  return (
    <>
      <Head>
        <title>Bungoma basketball league</title>
        <meta name="Bungoma basketball league" content="Bungoma basketball league" />
        <link rel="icon" href='/favicon.ico' />
        
        {/* Google AdSense Script */}
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8434155856469742"
          crossOrigin="anonymous"
        />
      </Head>
      
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="min-h-screen bg-stone-50">
          {/* Navigation */}
          <div className="sticky top-0 z-50 mb-8">
            <Nav />
          </div>
          <div className="relative z-40">
            <Nav2 />
          </div>

          {/* Header */}
          <div className="bg-white border-b border-stone-200 py-8 mb-8">
            <div className="max-w-4xl mx-auto px-4">
              <h1 className="text-3xl font-bold font-kalnia text-stone-800 text-center">
                Upcoming Events
              </h1>
              <p className="text-stone-600 text-center mt-2">
                Don't miss out on the latest basketball action
              </p>
            </div>
          </div>

          {/* Ad Unit 1 - After header */}
          {/* <div className="max-w-4xl mx-auto px-4">
            <AdUnit slot="1111111111" />
          </div> */}

          {/* Content */}
          <div className="max-w-4xl mx-auto p-4 relative z-10">
            {isLoading && (
              <div className="text-center py-16">
                <Ball />
                <h2 className="font-kalnia text-stone-700 text-lg mt-4">Loading events...</h2>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center mb-8">
                <p className="text-red-600 font-medium">{error}</p>
              </div>
            )}

            {!isLoading && !error && events.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-8">
                  <FontAwesomeIcon 
                    icon={faCalendarDay} 
                    className="text-amber-400 text-4xl mb-4" 
                  />
                  <p className="text-stone-600 text-lg">No upcoming events at the moment.</p>
                  <p className="text-stone-500 text-sm mt-2">Check back soon for new events!</p>
                </div>
              </div>
            )}

            {!isLoading && !error && events.length > 0 && (
              <div className="space-y-6">
                {events.map((event, index) => renderEventWithAds(event, index))}
              </div>
            )}

            {/* Ad Unit 2 - At the bottom before footer */}
            {/* {!isLoading && !error && events.length > 0 && (
              <AdUnit 
                slot="2222222222" 
                format="leaderboard"
                style={{ display: 'block', textAlign: 'center' }}
              />
            )} */}
          </div>

          <div className="mt-16">
            <Footer />
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default EventsList;