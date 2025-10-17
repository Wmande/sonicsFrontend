"use client";
import { faBasketball } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function ball() {
  return (
    <div>
            {/* Basketball  */}
        <div className='mx-auto text-center pt-16 '>
          <FontAwesomeIcon icon={faBasketball} bounce className='rounded-full text-[#f26e19]/90 w-[50px] h-[50px]'/>
        </div>
    </div>
  )
}

export default ball