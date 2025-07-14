"use client";
import Link from 'next/link'
import React, { useState} from 'react'
import '../../app/globals.css'
import Players from '../players/dropdown'
import Events from '../events/dropdown'
import Side from './side'
import Bottom from '../components/bottom'

export default function Navhoops2() {


  return (
    <div className='rounded-b-xl z-50'>
      <Bottom/>
        <div className='hidden lg:flex md:flex'>
          <Side/>
        </div>
    </div>
  )
}
