import Image from 'next/image'
import React from 'react'
import '../../app/globals.css'

export default function sponsers() {
  return (
    <div className='h-fit w-3/4 bg-gray-100 mx-auto rounded-t-lg py-[2px]'>
        <div>
            <Image
              src="/wamukota.jpeg"
              alt="Wamukota Foundation Logo"
              width={55}
              height={50}
              className="mx-auto mb-1 rounded-full shadow-lg"
            />
        </div>
    </div>
  )
}
