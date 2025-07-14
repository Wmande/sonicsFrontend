import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import '../../app/globals.css'
import '../../app/animate.css'
import { faBasketball, faShuttleSpace } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function UpButton() {
    const [showUpButton, setShowUpButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const imageHeight = 100; // Approximate height of each image (adjust if needed)
      const threshold = 25 * imageHeight; // Scroll position after 25 images

      if (scrollPosition > threshold) {
        setShowUpButton(true);
      } else {
        setShowUpButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  
  return (

   <div>
    {showUpButton && (
     <div className='mx-auto flex flex-col gap-2 group'>
        <FontAwesomeIcon icon={faShuttleSpace}  className='text-[#f26e19]/90 w-[30px] h-[30px] mx-auto group-hover:-translate-y-4 rotate-[-90deg] transition-transform ease-in-out duration-350 delay-300'/>
         <button className='w-[60px] h-[60px] group-hover:scale-110  text-center cursor-pointer bg-gray-900 mx-auto text-white font-bold  rounded-full shadow-lg transition ease-in-out delay-150'>
         <FontAwesomeIcon icon={faBasketball}  className='text-[#f26e19]/90 w-[60px] h-[60px] transition ease-in-out delay-150 rotate-[-45deg]'/>
         </button>

         <div className='flex justify-center my-auto text-white bg-black w-[100px] h-8 rounded-xl font-semibold'>Back to top</div>
    </div> 
    )} 
   </div>
  )
}
