"use client";
import { useEffect, useRef, useState } from "react";

export default function LogoWatermark() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.4, // 40% of the section in view
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <>
      <section ref={sectionRef} id="about" className="py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4"></h2>
          <p className="text-lg">
            
          </p>
        </div>
      </section>

      {isVisible && (
        <img
          src="/bbllogo.jpeg"
          width="300"
          height="300"
          alt="Bungoma Basketball League Logo"
          className="rounded-full"
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 0,
            opacity: 1.0,
            pointerEvents: "none",
          }}
          loading="lazy"
        />
      )}
    </>
  );
}