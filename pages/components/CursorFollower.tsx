"use client";
import { useEffect, useState } from "react";
import { faBasketball } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FaStar } from "react-icons/fa"; // Example FontAwesome icon

const CursorFollower = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX + 20, y: e.clientY + 20 }); // 20px offset
    };

    window.addEventListener("mousemove", updatePosition);
    
    return () => {
      window.removeEventListener("mousemove", updatePosition);
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none transition-transform duration-100 ease-out"
      style={{
        top: position.y,
        left: position.x,
        zIndex: 9999,
        position: "fixed",
      }}
    >
      <FontAwesomeIcon icon={faBasketball} className="text-2xl text-[#f26e19]/90 animate-bounce"/>
    </div>
  );
};

export default CursorFollower;
