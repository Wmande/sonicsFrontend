import Link from 'next/link'
import React, { useState } from 'react'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Dialog, DialogPanel } from '@headlessui/react'
import Players from '../players/dropdown2'
import Events from '../events/dropdown2'

function Hamburger() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div>
      <div className="flex lg:hidden">
        <button
          type="button"
          className="items-center rounded-md text-gray-700"
          onClick={() => setMobileMenuOpen(true)}
        >
          <span className="sr-only">Open main menu</span>
          <FontAwesomeIcon icon={faBars} className="h-8 w-8 hover:scale-110 text-gray-900" aria-hidden="true" />
        </button>
      </div>

      <Dialog
        as="div"
        className="lg:hidden fixed inset-0 z-50 flex justify-end"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      >
        <DialogPanel className="fixed left-0 top-0 z-50 w-[400px] rounded-b-lg h-full pl-2 overflow-y-auto bg-slate-100">
          <div className="Xmark">
            <button
              type="button"
              className="h-[55px] w-[54px] text-white rounded-full bg-gray-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <FontAwesomeIcon icon={faXmark} className="h-[45px] w-[45px]" aria-hidden="true" />
            </button>
          </div>

          <div className="text-gray-700 pr-4">
            <ul className="font-kalnia">
              <div className="flex flex-col text-bold text-gray-900 mt-8 space-y-12">
                <div className="hover:shadow-lg">
                  <Players />
                </div>
                <div className="hover:shadow-lg">
                  <Events />
                </div>
                <Link href="/" className="btn2">
                  Stats Chart
                </Link>
                <Link href="/fullGallery" className="btn2">
                  Gallery
                </Link>
              </div>
            </ul>
          </div>
        </DialogPanel>
      </Dialog>
    </div>
  )
}

export default Hamburger

