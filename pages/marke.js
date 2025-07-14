import React, { useState, useEffect, useRef } from "react";
import { storage } from "../firebase";
import { ref, getDownloadURL, listAll } from "firebase/storage";
import "../app/animate.css";
import "../app/globals.css";
import Image from "next/image";

export default function Marke() {
  const [gallery, setGallery] = useState([]);
  const marqueeRef = useRef(null);
  const [animationDuration, setAnimationDuration] = useState(10); // Default speed

  useEffect(() => {
    const fetchImages = async () => {
      const storageRef = ref(storage, "sonicsgallery");

      try {
        const res = await listAll(storageRef);
        let urls = await Promise.all(res.items.map((itemRef) => getDownloadURL(itemRef)));

        setGallery(urls.sort(() => Math.random() - 0.5));
      } catch (error) {
        console.error("Error fetching image URLs", error);
      }
    };

    fetchImages();

    const interval = setInterval(() => {
      setGallery((prevGallery) => [...prevGallery].sort(() => Math.random() - 0.5));
    }, 950000); // Shuffle every 250 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (marqueeRef.current) {
      const totalWidth = marqueeRef.current.scrollWidth; // Get total width of images
      const viewportWidth = window.innerWidth;

      // Calculate duration: Increase speed to ~500px per second (faster than 300px per second)
      const speedFactor = viewportWidth < 640 ? 500 : 500; // 400px/s on mobile, 500px/s on larger screens
      const newDuration = totalWidth / speedFactor;
      setAnimationDuration(newDuration);
    }
  }, [gallery]);

  return (
    <div className="relative mt-8 overflow-hidden">
      <div
        ref={marqueeRef}
        className="flex flex-row gap-4 animate-marquee hover:pause-marquee"
        style={{
          "--animation-duration": `${animationDuration}s`, // Dynamic duration
        }}
      >
        {gallery.map((player, index) => (
          <div key={index} className="">
            <div className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px]">
             <div className="relative h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px] rounded-xl">
                  <Image
                    src={player}
                    alt={`Gallery Image ${index}`}
                    fill
                    priority
                    className="object-cover rounded-xl"
                  />
                </div>
            </div>
          </div>
        ))}
        {/* Duplicate the images for seamless looping */}
        {gallery.map((player, index) => (
          <div key={`duplicate-${index}`} className="">
            <div className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px]">
              <img
                src={player}
                className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px] rounded-xl object-cover relative"
                alt={`Gallery Image Duplicate ${index}`}
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
      {/* Fade overlays */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-900 to-transparent pointer-events-none" />
    </div>
  );
}