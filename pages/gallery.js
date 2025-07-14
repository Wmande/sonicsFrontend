"use client";
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import '../app/globals.css'
import '../app/animate.css'
import {  faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Gallery() {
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
    className='px-4 pt-16 h-80 rounded-b-xl w-full'>
        <div 
        ref={divRef}
        className={`text-white ${
          isVisible ? 'rise-up-visible' : 'rise-up'
        }`}
        >OUR GALLERY</div>

        <div 
         ref={divRef}
         className={`grid grid-cols-2 gap-4 pt-[10px] ${
           isVisible ? 'rise-up-visible' : 'rise-up'
         }`}
        >
            <div className='uppercase text-slate-50 lg:text-3xl text-2xl font-kalnia5 tracking-wider'>Wall of Fame, a collection of Massive talent</div>
            <div className=' text-slate-50 lg:text-[16px] text-[14px] mx-auto font-kalnia'>Enjoy a versatile collection of photos and moments shared by our community. It makes you want to see more!</div>

            <div className='eshuu w-40  mb-8 mt-2 lg:mx-0 h-[48px] group float-left'>
              <Link href='/fullGallery' className='flex items-center justify-center text-lg tracking-tighter w-32 rounded-3xl text-slate-50 font-[400] lg:mx-0 h-[48px] cursor-pointer bg-[url(/ballsvg.jpg)] bg-cover'>
              Gallery 
            <span>
              <div className='w-[30px] h-[30px] rounded-full bg-black/50 items-center ml-2 flex justify-center opacity-0 group-hover:opacity-100'><FontAwesomeIcon icon={faArrowRight} className='group-hover:scale-110 '/></div></span>
            </Link></div>
        </div>
       
    </div>
  )
}
