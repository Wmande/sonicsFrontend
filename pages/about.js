"use client";
import React from "react";
import { motion } from "framer-motion";
import "../app/globals.css";
import "../app/animate.css";
import "../app/front.css";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.8, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <div className="bg-[#28292b] text-gray-300 relative z-10 pb-28">
      <div className="flex flex-col lg:grid lg:grid-cols-2 max-w-6xl mx-auto text-center gap-12 lg:gap-44 pt-24">
        {/* Section 1 */}
        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="pb-2 text-center underline font-spectral">
            How we began
          </h3>
          <div className="text-center px-2">
             Founded in the early 2000s, Sonics started as a small group of players who loved the game of basketball and were willing to grow together. Most of those players paved the road for the future of basketball in this hometown and through that many players have grown under
         their guidance. Most notable names are Coach Jeff, our Patron Mr.Ouma.....and that is how the basketball culture has been solid in Kimilili.
            <br />
            Through this amazing culture is how we get to build players from when they are young to when they are ready to play in any sort of basketball competition.
          </div>
        </motion.div>

        <motion.div
          className="mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            className="rounded-lg h-60 w-[500px] object-cover cursor-pointer hover:opacity-75"
            src="/prop4.jpg"
          />
        </motion.div>

        {/* Section 2 */}
        <motion.div
          className="mx-auto"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            className="rounded-lg h-64 w-[500px] object-cover mx-auto cursor-pointer hover:opacity-75"
            src="/killer.jpg"
          />
        </motion.div>

        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="text-center px-2">
             We consist of all players male and female from all age groups (6-40s) some who don't just play but 
            take the responsibility of coaching the young and upcoming players by sharing what they have experienced throught their journey in basketball.
            <br />
           It's through their kind sharing that we are able not only to grow in basketball but as a family at large, not only on the court but even outside the basketball court
          </div>
        </motion.div>

        {/* Section 3 */}
        <motion.div
          className="text-center px-2"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="text-center px-2">
            When we are together we consider that our home, where we can all meet, train and interact with each other and build our basketball family, the Kimilili Sonics family.
            We are appreciative of all outside help that we get from well wishers and friends of this family because we never forget their contributions to building this family.
            <br />
            The future is bright for us only if we keep pushing and grinding, and that is just but our aim, to push further and grind harder, all day.
          </div>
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
            src="/prop2.jpg"
          />
        </motion.div>
      </div>
    </div>
  );
}
