"use client";
import Link from 'next/link'
import React, { useState} from 'react'
import '../../app/globals.css'
import Side from '../components/side'

export default function Navhoops2() {


  return (
    <div className='rounded-b-xl z-10'>
       
       <div className='hidden lg:flex md:flex'>
          <Side/>
        </div>
    </div>
  )
}
