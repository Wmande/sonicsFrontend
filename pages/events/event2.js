"use client";
import React, { useState, useEffect, useRef } from 'react'
import Gallery from '../components/gallery.js'
import '../../app/animate.css'
import '../../app/globals.css'
import Mark from '../marke'
import Marke from '../markee'

export default function Event2() {
    const [isVisible, setIsVisible] = useState(false);
    const divRef = useRef(null);
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setIsVisible(entry.isIntersecting);
          if (entry.isIntersecting && divRef.current) {
            observer.unobserve(divRef.current); // Stop observing after the element becomes visible
          }
        },
        { threshold: 0.2 }
      );
    
      if (divRef.current) {
        observer.observe(divRef.current);
      }
    
      return () => {
        if (divRef.current) observer.unobserve(divRef.current);
      };
    }, []);
  return (
    <div
   className='gvs mx-auto rounded-t-lg overflow-hidden'
    >
        <div className=' max-w-7xl'>
          <div className='rounded-b-xl'><Gallery/></div>
          <div className='marquee--inner  overflow-hidden px-4 bg-transparent'><Mark/></div>
          <div className='marquee--innerr overflow-hidden px-4 pb-12 bg-transparent'><Marke/></div>
      </div>

    </div>
  )
}
