import React from 'react'
import Link from 'next/link'
import '../../app/globals.css'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


export default function Dropdown() {
  return (
    <div className='z-40'>
    <header className='group dropdown'>
        <Link href='/upcomings' className='flex items-center'><h3 className='x inline-flex w-full justify-center tracking-tighter'>Events
        {/* <span>
          <FontAwesomeIcon icon={faCaretDown}className="my-auto -mr-2 -mt-0.5 items-center h-[25px] w-[25px]  group-hover:rotate-180" aria-hidden="true" />
          </span> */}
        </h3>
          </Link>
        {/* <div className='z-40 bg-gray-700  group-hover:block h-[450px] w-[500px] ring-inset rounded-xl dropdown-menu absolute hidden h-auto'>
            <ul className='flex flex-col space-y-2 top-0 p-2 tracking-tight text-white'>
            <Link href='/upcoming' scroll={true}><li className='hover:text-gray-900 mt-2 lining'>Upcoming events</li></Link>
            <Link href='/upcoming' scroll={true}><li className='hover:text-gray-900 lining'>Yearly Events</li></Link>
            <Link href='/upcoming' scroll={true}><li className='hover:text-gray-900 mb-4 lining'>Basketball camps</li></Link>
            </ul>
        </div> */}
    </header>
    </div>
  )
}
