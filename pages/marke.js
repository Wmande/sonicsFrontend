import React, { useState, useEffect, useRef } from "react";
import { storage } from "../firebase";
import { ref, getDownloadURL, listAll } from "firebase/storage";
import "../app/animate.css";
import "../app/globals.css";
import { getImageUrl } from "../lib/cloudinary";  

export default function Marke() {
  const [gallery, setGallery] = useState([]);
  const marqueeRef = useRef(null);
  const [animationDuration, setAnimationDuration] = useState(10); // Default speed

  useEffect(() => {
    const fetchImages = async () => {
      const storageRef = ref(storage, "bblGallery");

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
    const totalWidth = marqueeRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;

    // Faster scroll on smaller screens
    const speedFactor =
      viewportWidth < 640
        ? 100 // 🟢 mobile: faster (smaller factor)
        : viewportWidth < 1024
        ? 300 // 🟡 tablet: medium speed
        : 500; // 🔵 desktop: slower, smoother

    const newDuration = totalWidth / speedFactor;
    setAnimationDuration(newDuration);
  }
}, [gallery]);


  return (
    <div className="relative overflow-hidden">
      <div
        ref={marqueeRef}
        className="flex flex-row gap-2 animate-marquee hover:pause-marquee"
        style={{
          "--animation-duration": `${animationDuration}s`, // Dynamic duration
        }}
      >
       {gallery.map((player, index) => (
        <div key={index} className="flex-shrink-0">
          <div className="w-[180px] h-[180px] sm:w-[230px] sm:h-[230px] md:w-[280px] md:h-[280px] lg:w-[230px] lg:h-[230px] rounded-xl overflow-hidden">
            <img
              src={getImageUrl(player, 'large')}
              alt={`Gallery image ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
))}

        {/* Duplicate the images for seamless looping */}
        {/* {gallery.map((player, index) => (
          <div key={`duplicate-${index}`} className="">
            <div className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px]">
              <img
                src={player}
                alt={`Gallery Image ${index}`}
                loading="lazy"
                className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-[200px] lg:w-[200px] rounded-xl object-cover"
              />
            </div>
          </div>
        ))} */}
      </div>
      {/* Fade overlays */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-900 to-transparent pointer-events-none" />
    </div>
  );
}