// lib/cloudinary.js
export const optimizeImage = (firebaseUrl, options = {}) => {
  if (!firebaseUrl) return '/bbllogo.jpeg'; // fallback
  
  const cloudName = 'ddhysctis'; 
  const encodedUrl = encodeURIComponent(firebaseUrl);
  
  // Default optimizations
  const {
    width = 800,
    quality = 'auto',
    format = 'auto',
    crop = 'limit'
  } = options;
  
  return `https://res.cloudinary.com/${cloudName}/image/fetch/f_${format},q_${quality},w_${width},c_${crop}/${encodedUrl}`;
};

// Different size presets
export const getImageUrl = (firebaseUrl, size = 'medium') => {
  const sizes = {
    thumbnail: { width: 150, quality: 'auto' },
    small: { width: 400, quality: 'auto' },
    medium: { width: 800, quality: 'auto' },
    large: { width: 1200, quality: 'auto' },
    full: { width: 1920, quality: 'auto' }
  };
  
  return optimizeImage(firebaseUrl, sizes[size]);
};