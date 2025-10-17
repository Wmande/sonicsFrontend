/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';
import { getStorage, ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../firebase';
import Link from 'next/link';
import '../app/globals.css';
import NavHoops from '../pages/components/top';
import NavHoops2 from '../pages/components/navhoops2';
import Bottom from '../pages/components/bottom'
import UpButton from '../pages/components/upButton';
import Image from 'next/image';
import { motion, AnimatePresence } from "framer-motion";
import Ball from '../pages/components/ball'
import Footer from '../pages/components/footer'; 
import Head from 'next/head';
import { getImageUrl } from '../lib/cloudinary';

export default function FullGallery() {
  const [gallery, setGallery] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 50;
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const fetchImages = async () => {
      const storageRef = ref(storage, "bblGallery");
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

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showModal) {
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'Escape') closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showModal, selectedIndex]);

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
    setSelectedIndex(indexOfFirstImage + index);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  const prevImage = () => {
    if (selectedIndex > 0) {
      setDirection(-1);
      setSelectedIndex(selectedIndex - 1);
      setSelectedImage(gallery[selectedIndex - 1]);
    }
  };

  const nextImage = () => {
    if (selectedIndex < gallery.length - 1) {
      setDirection(1);
      setSelectedIndex(selectedIndex + 1);
      setSelectedImage(gallery[selectedIndex + 1]);
    }
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <>
      <Head>
        <title>Bungoma basketball league</title>
        <meta name="Bungoma basketball league" content="Bungoma basketball league" />
        <link rel="icon" href='/favicon.ico' />
      </Head>
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className='bg-gradient-to-br from-slate-50 via-gray-100 to-blue-50 min-h-screen relative overflow-hidden'>
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.1),transparent_50%)] pointer-events-none"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,165,0,0.1),transparent_50%)] pointer-events-none"></div>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_40%,rgba(255,255,255,0.05)_50%,transparent_60%)] pointer-events-none"></div>
          
          <div className='' id='navz'><NavHoops /></div>
          <div className='pl-2 lg:pb-4 pb-8'><NavHoops2 /></div>
          
          {/* Hero section */}
          <div className='gvs relative z-10 px-4 lg:px-8 pt-8 pb-12'>
            <div className="max-w-7xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center mb-12"
              >
                <h1 className='font-kalnia text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-500 bg-clip-text text-gray-800 mb-4'>
                  Photo Gallery
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-4 rounded-full"></div>
                <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
                  Capturing the spirit, passion, and unforgettable moments of the Bungoma Basketball League
                </p>
              </motion.div>

              {/* Gallery stats */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex justify-center items-center mb-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 max-w-md mx-auto"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-1">{gallery.length}</div>
                  <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">Total Photos</div>
                </div>
                <div className="w-px h-12 bg-gray-300 mx-8"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-1">{totalPages}</div>
                  <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">Pages</div>
                </div>
              </motion.div>
            </div>
          </div>

          <Link className='fixed lg:bottom-28 lg:right-6 bottom-8 right-8 z-30' href='/fullGallery/#navz'>
            <UpButton />
          </Link>

          {/* Gallery Grid */}
          <div className='px-4 lg:px-8 pb-12 gvs'>
            <div className='max-w-7xl mx-auto'>
              {currentImages.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className='flex flex-col items-center justify-center py-24 bg-white/60 backdrop-blur-sm rounded-3xl border border-white/50 shadow-lg'
                >
                  <Ball/>
                  <div className='mt-6 text-xl font-[500] tracking-wider font-kalnia4 text-gray-700'>
                    Loading amazing moments...
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6'
                >
                  {currentImages.map((gall, index) => (
                    <motion.div 
                      key={index} 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                      className='group cursor-pointer relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2'
                      onClick={() => openModal(gall, index)}
                    >
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 rounded-2xl"></div>
                      
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 z-20"></div>
                      
                      <div className="relative w-full h-full overflow-hidden rounded-2xl">
                        <img 
                          src={getImageUrl(gall, 'full')} 
                          alt="..." 
                          loading="lazy" 
                        />
                      </div>
                      
                      {/* Play icon overlay */}
                      {/* <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-30">
                        <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div> */}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Enhanced Modal */}
          {showModal && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 bg-black/95 backdrop-blur-md flex justify-center items-center z-50'
            >
              <div className='relative max-w-7xl w-full h-full p-4 flex items-center justify-center'>
                
                {/* Enhanced close button */}
                <motion.button 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className='absolute top-6 right-6 text-white text-2xl z-[100] bg-red-600/80 hover:bg-red-500 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 border-2 border-white/20 hover:border-white/40 backdrop-blur-sm' 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                  }}
                >
                  ✕
                </motion.button>

                {/* Enhanced image counter */}
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className='absolute top-6 left-1/2 transform -translate-x-1/2 text-white bg-black/70 backdrop-blur-md px-6 py-3 rounded-full text-sm font-semibold z-[90] border border-white/20'
                >
                  <span className="text-orange-400">{selectedIndex + 1}</span> 
                  <span className="text-white/60 mx-2">of</span> 
                  <span className="text-amber-400">{gallery.length}</span>
                </motion.div>

                {/* Enhanced previous button */}
                <motion.button 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  whileHover={{ scale: selectedIndex === 0 ? 1 : 1.1 }}
                  whileTap={{ scale: selectedIndex === 0 ? 1 : 0.9 }}
                  className={`absolute left-6 top-1/2 transform -translate-y-1/2 text-white text-4xl z-[100] bg-black/70 hover:bg-black/90 rounded-full w-16 h-16 flex items-center justify-center transition-all duration-300 backdrop-blur-md border border-white/20 ${
                    selectedIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:border-white/40'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (selectedIndex > 0) prevImage();
                  }}
                  disabled={selectedIndex === 0}
                >
                  &#10094;
                </motion.button>

                {/* Enhanced image container */}
                <div className='relative w-full h-full flex items-center justify-center overflow-hidden z-10'>
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.img 
                      key={selectedIndex}
                      src={getImageUrl(selectedImage, 'full')} 
                      alt='Selected' 
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 }
                      }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={1}
                      onDragEnd={(e, { offset, velocity }) => {
                        const swipe = Math.abs(offset.x) * velocity.x;
                        
                        if (swipe < -10000) {
                          nextImage();
                        } else if (swipe > 10000) {
                          prevImage();
                        }
                      }}
                      className='max-w-full max-h-[85vh] object-contain rounded-lg cursor-grab active:cursor-grabbing pointer-events-auto shadow-2xl'
                    />
                  </AnimatePresence>
                </div>

                {/* Enhanced next button */}
                <motion.button 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  whileHover={{ scale: selectedIndex === gallery.length - 1 ? 1 : 1.1 }}
                  whileTap={{ scale: selectedIndex === gallery.length - 1 ? 1 : 0.9 }}
                  className={`absolute right-6 top-1/2 transform -translate-y-1/2 text-white text-4xl z-[100] bg-black/70 hover:bg-black/90 rounded-full w-16 h-16 flex items-center justify-center transition-all duration-300 backdrop-blur-md border border-white/20 ${
                    selectedIndex === gallery.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:border-white/40'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (selectedIndex < gallery.length - 1) nextImage();
                  }}
                  disabled={selectedIndex === gallery.length - 1}
                >
                  &#10095;
                </motion.button>

                {/* Enhanced navigation dots */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className='absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2 max-w-xs overflow-x-auto z-[90] bg-black/50 backdrop-blur-md px-4 py-2 rounded-full'
                >
                  {gallery.slice(Math.max(0, selectedIndex - 5), Math.min(gallery.length, selectedIndex + 6)).map((_, index) => {
                    const actualIndex = Math.max(0, selectedIndex - 5) + index;
                    return (
                      <motion.button
                        key={actualIndex}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDirection(actualIndex > selectedIndex ? 1 : -1);
                          setSelectedIndex(actualIndex);
                          setSelectedImage(gallery[actualIndex]);
                        }}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          actualIndex === selectedIndex 
                            ? 'bg-orange-400 ring-2 ring-white/50' 
                            : 'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    );
                  })}
                </motion.div>

                {/* Enhanced swipe instruction */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className='absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/70 text-sm text-center z-[90] bg-black/30 backdrop-blur-md px-4 py-2 rounded-full'
                >
                  Swipe, use arrow keys, or click to navigate
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Enhanced Pagination */}
          <div className="px-4 lg:px-8 pb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center items-center w-full max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50"
            >
              <div className="flex items-center space-x-4">
                {/* Previous Button */}
                <motion.button
                  whileHover={{ scale: currentPage === 1 ? 1 : 1.05 }}
                  whileTap={{ scale: currentPage === 1 ? 1 : 0.95 }}
                  onClick={prePage}
                  disabled={currentPage === 1}
                  className={`px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg ${
                    currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  ← Previous
                </motion.button>

                {/* Page Numbers */}
                <div className="flex items-center space-x-2 max-w-md overflow-x-auto">
                  {numbers.map((n) => (
                    <motion.button
                      key={n}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => changeCpage(n)}
                      className={`w-12 h-12 rounded-xl font-semibold transition-all duration-300 border-2 ${
                        currentPage === n 
                          ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-400 shadow-lg transform -translate-y-1" 
                          : "bg-white/70 text-gray-700 border-gray-200 hover:bg-orange-50 hover:border-orange-300 hover:-translate-y-0.5"
                      }`}
                    >
                      {n}
                    </motion.button>
                  ))}
                </div>

                {/* Next Button */}
                <motion.button
                  whileHover={{ scale: currentPage === totalPages ? 1 : 1.05 }}
                  whileTap={{ scale: currentPage === totalPages ? 1 : 0.95 }}
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className={`px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg ${
                    currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  Next →
                </motion.button>
              </div>
            </motion.div>
          </div>

          <Bottom/>
          <div className='h-8 bg-transparent'/>
          <Footer/>
        </div>
      </motion.div>
    </>
  );
}