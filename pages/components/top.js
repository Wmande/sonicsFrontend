"use client";
import '../../app/globals.css'
import '../../app/animate.css'
import Image from 'next/image'
import Link from 'next/link'

export default function Top() {
  return (
    <div className='z-50 sticky top-0 bg-gray-100 h-fit'>
<header className="py-2 px-[1px]">
  <div className="flex flex-col sm:justify-between px-4">
    <div className="flex items-center justify-between mb-4 sm:mb-0">
      <Link href='/'>
        <Image
          src="/bbllogo.jpeg"
          width={55}
          height={50}
          alt="Bungoma Basketball League Logo"
          className="rounded-full"
        />
      </Link>

      <nav className="space-x-4 tracking-tight text-sm sm:block flex items-center justify-end text-yellow-600/80">
        <Link href="/#about" className="transition inline-block duration-200 delay-70 hover:scale-90 hover:text-gray-600">About us</Link>
        <Link href="/#standings" className="transition inline-block duration-200 delay-70 hover:scale-90 hover:text-gray-600">Standings</Link>
        <Link href="/#contact" className="transition inline-block duration-200 delay-70 hover:scale-90 hover:text-gray-600">Contact us</Link>
      </nav>
    </div>
  </div>
</header>

    </div>
  )
}
