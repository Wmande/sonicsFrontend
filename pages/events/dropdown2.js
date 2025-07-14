import React, { useState } from 'react'
import Link from 'next/link'
import '../../app/globals.css'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


export default function Dropdown() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <div className=''>
            <header className='group dropdown relative'>
            <div
                    className="flex items-center cursor-pointer"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <h3 className='x inline-flex w-full tracking-tighter'>
                        Events
                        <span>
                            <FontAwesomeIcon
                                icon={faCaretDown}
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className={`my-auto -mr-2 -mt-0.5 items-center pl-[8px] h-[25px] w-[25px] transition-transform duration-200 ${
                                    mobileMenuOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                            />
                        </span>
                    </h3>
                    </div>

                {/* Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className='bg-gray-600 z-99 h-[350px] w-[500px] ring-inset rounded-xl dropdown-menu absolute top-full mt-2'>
                        <ul className='flex flex-col space-y-2 p-2 tracking-tight text-white'>
                            <Link href='/tiers/#tier-basic' scroll={true}>
                                <li className='hover:text-gray-900 mt-2 lining'>Upcoming events</li>
                            </Link>
                            <Link href='/tiers/#tier-intermediate' scroll={true}>
                                <li className='hover:text-gray-900 lining'>Yearly Events</li>
                            </Link>
                            <Link href='/tiers/#tier-advanced' scroll={true}>
                                <li className='hover:text-gray-900 mb-4 lining'>Basketball camps</li>
                            </Link>
                        </ul>
                    </div>
                )}
            </header>
        </div>
    )
}
