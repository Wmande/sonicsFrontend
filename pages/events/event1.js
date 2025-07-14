"use client";
import React, { useEffect, useRef, useState } from "react";
import "../../app/globals.css";
import "../../app/animate.css";


export default function Event1() {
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
      <div className="lg:px-2 px-[1px] relative z-10">
        <div>
          <div className="flex flex-col gap-40 justify-between text-xl">
            <div
              ref={divRef}
              className={`slider-sidediv1 mx-auto my-2 flex flex-col w-fit ${
                isVisible ? "pop-up-visible" : "pop-up"
              }`}
             >
              <div className="mx-auto relative slider-sidediv flex h-fit mt-0 pr-2">
                <div className="rounded-xl text-base bg-blue-500 h-20 w-20 font-kalnia3 slider-side px-2 -rotate-3 text-center py-4">
                  Sonics 
                </div>
                <div className="rounded-xl bg-[url(/ballsvg.jpg)] mx-auto bg-cover slider-sideh h-20 w-24 font-kalnia3 rotate-12 mt-4 px-2 slider-side2">
                  <div className="pt-4 text-base tracking-tighter">Basketball</div>
                </div>
              </div>
              <div className="pr-[20px] max-w-full">
               
                <br />
                
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
