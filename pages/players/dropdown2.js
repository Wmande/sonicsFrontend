import React, { useState } from 'react';
import Link from 'next/link';
import '../../app/globals.css';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Dropdown() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="relative">
              <Link href='/players' className="tracking-tighter ">Players</Link>
                    {/* <FontAwesomeIcon
                        icon={faCaretDown}
                        className={`ml-2 h-[20px] w-[20px] text-gray-800 transition-transform duration-200 ${
                            mobileMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                    /> */}
              

                {/* Dropdown Menu */}
                {/* {mobileMenuOpen && (
                    <div className="absolute top-full mt-2 w-[250px] bg-gray-600 rounded-xl shadow-lg z-10">
                        <ul className="flex flex-col space-y-2 p-4 text-white">
                            <li className="hover:text-gray-900">
                                <Link href="/players" scroll={true}>
                                    Old School
                                </Link>
                            </li>
                            <li className="hover:text-gray-900">
                                <Link href="/tiers/#tier-intermediate" scroll={true}>
                                    Under 18
                                </Link>
                            </li>
                            <li className="hover:text-gray-900">
                                <Link href="/tiers/#tier-advanced" scroll={true}>
                                    Juniors
                                </Link>
                            </li>
                        </ul>
                    </div>
                )} */}
            {/* </header> */}
        </div>
    );
}
