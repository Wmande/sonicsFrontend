import React from 'react'
import Link from 'next/link'
import '../../app/globals.css'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


export default function Dropdown() {
  return (
    <div className='z-50'>
    <header className='dropdown'>
    <Link href='/players' className='flex items-center'><h3 className='inline-flex w-full justify-center tracking-tighter'>Players
        {/* <span>
          <FontAwesomeIcon icon={faCaretDown} className="my-auto  -mt-0.5 items-center h-[25px] w-[25px] group-hover:rotate-180" aria-hidden="true" />
          </span> */}
        </h3>
          </Link>
        {/* <div className='bg-gray-600 z-99 group-hover:block h-[350px] w-[500px] z-10 ring-inset rounded-xl dropdown-menu absolute hidden h-auto'>
            <ul className='flex flex-row justify-between tracking-tight text-white pt-4 pl-4 pr-4'>
            <Link href='/players' scroll={true}><li className='hover:text-gray-900'>Veterans</li></Link>
            <Link href='/players' scroll={true}><li className='hover:text-gray-900 '>Under 29</li></Link>
            <Link href='/players' scroll={true}><li className='hover:text-gray-900 '>Under 18</li></Link>
            </ul>
            <ul className='flex flex-row justify-between tracking-tight text-white pt-4 pl-4 pr-4'>
            <Link href='/players' scroll={true}><li className='hover:text-gray-900'>Under 16</li></Link>
            </ul>
        </div> */}
    </header>
    </div>
  )
}
