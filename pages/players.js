import React from 'react'
import '../app/vgs.css'
import Playerlist from './players/playerlist'
import Nav from './components/navhoopsSub'
import Nav2 from './components/navhoops2Sub'
import '../app/animate.css'
import Bottom from './components/bottom'
import Footer from './components/footer'
import { motion } from "framer-motion";

export default function players() {
  return (
    <motion.div
  initial={{ x: 300, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  exit={{ x: -300, opacity: 0 }}
  transition={{ duration: 0.5, ease: "easeInOut" }}
>
    <div className='player-page'>
 <div className="sticky top-0 z-50 mb-28">
        <Nav />
      </div>
      <div className="relative z-40">
        <Nav2 />
      </div>
        <div  className="timekeeper"/>
        <h2 className='pl-2 font-kalnia text-xl font-semibold'>Players</h2>
        <div className='h-4'></div>
        <div className='z-0'>
            <Playerlist/>
        </div>
        <Bottom/>
        <Footer/>
    </div>
    </motion.div>
  )
}
