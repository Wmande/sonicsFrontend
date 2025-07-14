/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';
import { getStorage, ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../firebase';
import Link from 'next/link';
import '../app/globals.css';
import NavHoops from './components/galleryNav';
import NavHoops2 from './components/navhoops2';
import Bottom from './components/bottom'
import UpButton from './components/upButton';
import Image from 'next/image';
import { motion } from "framer-motion";
import Ball from './components/ball'
import Footer from './components/footer'; 

export default function FullGallery() {
  const [gallery, setGallery] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 50;
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      const storageRef = ref(storage, "sonicsgallery"); // Folder reference
      try {
        const res = await listAll(storageRef);
        const urls = await Promise.all(res.items.map((itemRef) => getDownloadURL(itemRef)));
        setGallery(urls);
      } catch (error) {
        console.error("Error fetching image URLs", error);
      }
    };
    fetchImages();
  }, []);

  const indexOfLastImage = currentPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = gallery.slice(indexOfFirstImage, indexOfLastImage);
  const totalPages = Math.ceil(gallery.length / imagesPerPage);
  const numbers = [...Array(totalPages + 1).keys()].slice(1);

  function changeCpage(id) {
    setCurrentPage(id);
  }
  function prePage(){
    if (currentPage !== 1){
      setCurrentPage(currentPage - 1);
    }
  }
  function nextPage(){
    if (currentPage !== totalPages){
      setCurrentPage(currentPage + 1);
    }
  }

  const openModal = (image, index) => {
    setSelectedImage(image);
    setSelectedIndex(index);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  const prevImage = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
      setSelectedImage(gallery[selectedIndex - 1]);
    }
  };

  const nextImage = () => {
    if (selectedIndex < gallery.length - 1) {
      setSelectedIndex(selectedIndex + 1);
      setSelectedImage(gallery[selectedIndex + 1]);
    }
  };

  return (
        <motion.div
  initial={{ x: 300, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  exit={{ x: -300, opacity: 0 }}
  transition={{ duration: 0.5, ease: "easeInOut" }}
>
    <div className='bg-[#28292b] gvs min-h-screen'>
      <div className='' id='navz'><NavHoops /></div>
      <div className='pl-2 lg:pb-4 pb-8'><NavHoops2 /></div>
      <div className='h-20'/>
      <h2 className='pl-2 font-kalnia text-xl font-semibold text-stone-200'>Gallery</h2>

      <Link className='fixed lg:bottom-28 lg:right-6 bottom-8 right-8 z-30' href='/fullGallery/#navz'>
        <UpButton />
      </Link>

      <div className='grid sm:grid-cols-2 grid-cols-2 lg:grid-cols-4 gap-2 mt-8 max-w-7xl mx-auto relative z-20'>
      {currentImages.length === 0 ? (
        <div className='flex flex-row justify-center'>
          <div className='mx-auto text-center'>
            <Ball/>
            <div className='text-white font-[500] tracking-wider font-kalnia4 lowercase'>Please Wait...</div>
          </div>
        </div>
      ) :
        (currentImages.map((gall, index) => (
          <div key={index} className='cursor-pointer shadow-xl' onClick={() => openModal(gall, index)}>
            <div className="relative w-full h-auto">
              <Image
                src={gall}
                alt={`Gallery Image ${index}`}
                width={800} // adjust width based on your layout
                height={500} // adjust height proportionally or based on the image
                className="object-cover shadow rounded-xl w-full h-auto"
                blurDataURL="/eight.png"
                
              />
            </div>
          </div>
        )))}
      </div>

      {showModal && (
        <div className='fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50'>
          <div className='relative max-w-4xl w-full p-4 flex items-center justify-center'>
            <button className='absolute top-8 right-8 text-white text-6xl' onClick={closeModal}>&times;</button>
            <button className='absolute left-4 text-white text-3xl' onClick={prevImage} disabled={selectedIndex === 0}>&#10094;</button>
            <img src={selectedImage} alt='Selected' className='w-full h-auto rounded-lg'/>
            <button className='absolute right-4 text-white text-3xl' onClick={nextImage} disabled={selectedIndex === gallery.length - 1}>&#10095;</button>
          </div>
        </div>
      )}

      <div className='h-8'/>
      <div className="flex justify-center items-center w-full mt-6 space-x-4">
        <ul className='uel'>
        <button
          onClick={prePage}
          disabled={currentPage === 1}
          className={`px-4 py-2 bg-gradient-to-r from-blue-500 to-[#28292b] text-white rounded-lg ${
            currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-600"
          }`}
        >
          Previous
        </button>
        <span className="text-white">
        {
            numbers.map((n, i) => (
                <li className={`page-item  ${currentPage === n ? "bg-blue-700 text-white hover:bg-blue-700 m-auto" : ""}`} onClick={() => changeCpage(n)} key={i} >
                <a   className=' link cursor-pointer'>
                {n}</a>
              </li>
            ))
          }
        </span>
        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 bg-gradient-to-r from-[#28292b] to-blue-500 text-white rounded-lg ${
            currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-600"
          }`}
        >
          Next
        </button>
        </ul>
      </div>
      <div className='h-8'/>
      <Bottom/>
      <div className='h-8 bg-transparent'/>
      <Footer/>
    </div>
    </motion.div>
  );
}
