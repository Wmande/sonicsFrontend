"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import "../../app/globals.css";
import "../../app/animate.css";
import "../../app/front.css";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.8, ease: "easeOut" },
  },
};

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end center"],
  });

  const [isDark, setIsDark] = useState(false);

useEffect(() => {
  const unsubscribe = scrollYProgress.on("change", (value) => {
    setIsDark(value > 0.1 && value < 0.9); // Dark from 10% to 90%
  });

  return () => unsubscribe();
}, [scrollYProgress]);


  return (
    <div
      ref={sectionRef}
      className={`relative z-10 pb-28 transition-colors duration-[2000ms] rounded-xl ${
        isDark ? "bg-neutral-700 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="flex flex-col lg:grid lg:grid-cols-2 max-w-6xl mx-auto text-center gap-12 lg:gap-44 pt-24">
        {/* Section 1 */}
        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h3 className="pb-2 text-center underline font-spectral text-yellow-600/80">
            How we began
          </h3>
          <p className="text-center px-2 ">
           The Bungoma Basketball League (BBL) began as a passionate effort by local basketball enthusiasts to create a structured platform for competitive play and talent development in the region. What started with a few community games has grown into a well-organized league that unites teams from schools, colleges, and neighborhoods.
            <br />
             BBL provides young athletes with opportunities to showcase their skills, build character, and connect through the spirit of sport. 
          </p>
        </motion.div>

        <motion.div
          className="mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <img
            className="rounded-lg h-60 w-fit object-contain cursor-pointer hover:opacity-75"
            src="/banana.png"
            alt="Team Founding"
          />
        </motion.div>

        {/* Section 2 */}
        <motion.div
          className="mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <img
            className="rounded-lg h-64 w-[500px] object-cover mx-auto cursor-pointer hover:opacity-75"
            src="/hiaa.jpeg"
            alt="Team Training"
          />
        </motion.div>

        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <p className="text-center px-2">
            Currently, the league boasts a dynamic mix of teams including Fsk Tigers, Kimilili Sonics, Jogoo Club, Bungoma Polytechnic, Kisiwa Technical, Malaba All Stars, and several others from within and beyond the county.
            <br />
            Each team brings unique energy, talent, and commitment to the game, enriching the competition and strengthening the basketball culture in the region. 
          </p>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <p className="text-center px-2">
            The growing participation also highlights the league’s increasing popularity and impact.
            <br />
            These teams represent a blend of institutional, community-based, and emerging clubs, making BBL a true reflection of grassroots sports development.
          </p>
        </motion.div>

        <motion.div
          className="mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <img
            className="rounded-lg h-60 object-cover cursor-pointer mx-auto hover:opacity-75"
            src="/group.png"
            alt="Sonics Family"
          />
        </motion.div>
      </div>
    </div>
  );
}
