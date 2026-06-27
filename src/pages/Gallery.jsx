import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, X, ZoomIn, ZoomOut, Play, Pause, ChevronLeft, ChevronRight, Gift } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

// Reordered chronologically from newest/recent to oldest
const memoriesImages = [
  "/memories/IMG-20260627-WA0056.jpg",
  "/memories/IMG-20260627-WA0054.jpg",
  "/memories/IMG-20260627-WA0052.jpg",
  "/memories/IMG-20260627-WA0051.jpg",
  "/memories/IMG-20260627-WA0042.jpg",
  "/memories/IMG-20260627-WA0041.jpg",
  "/memories/IMG-20260627-WA0031.jpg",
  "/memories/IMG-20260627-WA0030.jpg",
  "/memories/IMG-20260627-WA0027.jpg",
  "/memories/IMG-20260627-WA0006.jpg",
  "/memories/PXL_20260627_123412692.PORTRAIT.jpg",
  "/memories/IMG_20260328_164821.jpg",
  "/memories/IMG_20260325_164402.jpg",
  "/memories/PXL_20260323_193239492.PORTRAIT.jpg",
  "/memories/PXL_20260323_191717032.PORTRAIT.jpg",
  "/memories/PXL_20260323_191116953.PORTRAIT.jpg",
  "/memories/IMG-20260317-WA0083.jpg",
  "/memories/IMG-20260315-WA0003.jpg",
  "/memories/IMG-20260308-WA0014.jpg",
  "/memories/IMG-20260308-WA0013.jpg",
  "/memories/20260226_232911.jpg",
  "/memories/20260110_114808.jpg",
  "/memories/IMG_20260110_162831_1.jpg",
  "/memories/IMG-20260110-WA0116.jpg",
  "/memories/IMG-20260110-WA0106.jpg",
  "/memories/IMG-20260110-WA0075.jpg",
  "/memories/IMG_20260104_151252.jpg",
  "/memories/IMG_20260104_151133_1.jpg",
  "/memories/IMG-20251230-WA0025.jpg",
  "/memories/IMG-20250928-WA0006.jpg",
  "/memories/IMG_0192.jpg",
  "/memories/IMG_6922.JPG"
];

// Balloon list generation
const balloonsList = Array.from({ length: 30 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 4,
  color: ["#ec4899", "#f43f5e", "#d946ef", "#8b5cf6", "#eab308", "#3b82f6"][i % 6],
  size: Math.random() * 30 + 35
}));

export const Gallery = () => {
  const navigate = useNavigate();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  // Play Happy Birthday song on mount, stop on unmount
  useEffect(() => {
    const audio = new Audio('/happy-birthday.mp3');
    audio.loop = true;
    audio.volume = 0.5;

    const playAudio = () => {
      audio.play().catch(() => {});
    };

    playAudio();
    document.addEventListener('click', playAudio, { once: true });

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
      document.removeEventListener('click', playAudio);
    };
  }, []);

  // Slideshow interval logic
  useEffect(() => {
    let interval;
    if (selectedPhotoIndex !== null && isPlayingSlideshow) {
      interval = setInterval(() => {
        if (selectedPhotoIndex === memoriesImages.length - 1) {
          // Slide completed! Trigger celebration overlay.
          setSelectedPhotoIndex(null);
          setShowCelebration(true);
          setIsPlayingSlideshow(false);
        } else {
          setSelectedPhotoIndex((prev) => prev + 1);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [selectedPhotoIndex, isPlayingSlideshow]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'ArrowRight') {
        if (selectedPhotoIndex === memoriesImages.length - 1) {
          setSelectedPhotoIndex(null);
          setShowCelebration(true);
        } else {
          setSelectedPhotoIndex((prev) => prev + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev - 1 + memoriesImages.length) % memoriesImages.length);
      } else if (e.key === 'Escape') {
        setSelectedPhotoIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex]);

  // Celebration Fireworks burst effect
  useEffect(() => {
    if (showCelebration) {
      // First burst
      confetti({
        particleCount: 160,
        spread: 80,
        origin: { y: 0.6 }
      });

      // Continuous bursts for 4 seconds
      const end = Date.now() + 4000;
      const interval = setInterval(() => {
        if (Date.now() > end) return clearInterval(interval);
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 600);
    }
  }, [showCelebration]);

  const handlePhotoClick = (index) => {
    setSelectedPhotoIndex(index);
    setIsZoomed(false);
    setIsPlayingSlideshow(true);
  };

  const toggleZoom = (e) => {
    e.stopPropagation();
    setIsZoomed(!isZoomed);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedPhotoIndex((prev) => (prev - 1 + memoriesImages.length) % memoriesImages.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (selectedPhotoIndex === memoriesImages.length - 1) {
      setSelectedPhotoIndex(null);
      setShowCelebration(true);
    } else {
      setSelectedPhotoIndex((prev) => prev + 1);
    }
  };

  const toggleSlideshow = (e) => {
    e.stopPropagation();
    setIsPlayingSlideshow(!isPlayingSlideshow);
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 space-y-4 md:space-y-0">
          <div>
            <button
              onClick={() => navigate('/home')}
              className="flex items-center space-x-2 text-white/60 hover:text-white mb-2 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400">
              travel your special memories again
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Every picture holds a beautiful piece of our journey. Click any photo to play slideshow.
            </p>
          </div>
        </div>

        {/* Pinterest-Style Masonry Grid - Pure Photos (No Captions/Dates) */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {memoriesImages.map((src, index) => (
            <motion.div
              key={index}
              className="break-inside-avoid bg-white/5 rounded-2xl overflow-hidden border border-white/5 cursor-pointer relative group"
              onClick={() => handlePhotoClick(index)}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={src}
                alt="Memory"
                className="w-full object-cover transition-transform duration-750 group-hover:scale-105"
                style={{
                  height: index % 3 === 0 ? '380px' : index % 3 === 1 ? '240px' : '310px'
                }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-rose-900/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Slideshow Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/98 flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            {/* Top Toolbar */}
            <div className="absolute top-4 left-0 right-0 z-55 flex items-center justify-between px-6 py-2 bg-gradient-to-b from-black/80 to-transparent">
              <div className="text-white/60 text-xs font-semibold flex items-center space-x-2">
                <span>Photo {selectedPhotoIndex + 1} of {memoriesImages.length}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleSlideshow}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition cursor-pointer"
                  title={isPlayingSlideshow ? "Pause Slideshow" : "Play Slideshow"}
                >
                  {isPlayingSlideshow ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                </button>
                <button
                  onClick={toggleZoom}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition cursor-pointer"
                  title={isZoomed ? "Zoom Out" : "Zoom In"}
                >
                  {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setSelectedPhotoIndex(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white/80 hover:text-white transition cursor-pointer"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 z-55 p-3 md:p-4 bg-white/5 hover:bg-white/10 rounded-full text-white/70 hover:text-white transition-all transform hover:scale-105 active:scale-95 cursor-pointer border border-white/10"
              title="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 z-55 p-3 md:p-4 bg-white/5 hover:bg-white/10 rounded-full text-white/70 hover:text-white transition-all transform hover:scale-105 active:scale-95 cursor-pointer border border-white/10"
              title="Next Photo"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image Container */}
            <div className="w-full max-w-7xl h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
              <motion.img
                key={selectedPhotoIndex}
                src={memoriesImages[selectedPhotoIndex]}
                alt="Enlarged Memory"
                className={`max-w-full max-h-full object-contain rounded-lg transition-transform duration-300 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleZoom(e);
                }}
              />
            </div>

            {/* Progress Bar */}
            {isPlayingSlideshow && (
              <motion.div 
                className="absolute bottom-4 left-0 h-1 bg-gradient-to-r from-rose-500 to-amber-500"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                key={`progress-${selectedPhotoIndex}`}
                transition={{ duration: 3, ease: "linear" }}
              />
            )}
          </div>
        )}
      </AnimatePresence>

      {/* Birthday Surprise Celebration Popup (Balloons & upward flowing text) */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center overflow-hidden">
            
            {/* Close Button */}
            <button
              onClick={() => setShowCelebration(false)}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer z-55"
              title="Close Surprise"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Flying Balloons (float upward) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
              {balloonsList.map((balloon) => (
                <motion.div
                  key={balloon.id}
                  initial={{ y: "110vh", opacity: 0.9 }}
                  animate={{ y: "-120vh", opacity: 0 }}
                  transition={{
                    duration: 6 + Math.random() * 4,
                    delay: balloon.delay,
                    ease: "easeOut"
                  }}
                  className="absolute"
                  style={{
                    left: `${balloon.x}%`,
                    width: balloon.size,
                    height: balloon.size * 1.25,
                    backgroundColor: balloon.color,
                    borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
                    boxShadow: "inset -8px -8px 0 rgba(0,0,0,0.12)"
                  }}
                >
                  {/* Balloon String */}
                  <div className="absolute left-1/2 -bottom-4 w-[2px] h-4 bg-white/40 -translate-x-1/2" />
                </motion.div>
              ))}
            </div>

            {/* Celebratory Text flowing upward and staying at center */}
            <div className="text-center relative z-20 px-6 select-none max-w-xl">
              <motion.div
                initial={{ y: "100vh", opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 40,
                  damping: 15,
                  duration: 2.2
                }}
                className="space-y-4"
              >
                <div className="flex justify-center">
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 1 }}
                    className="w-20 h-20 bg-gradient-to-tr from-rose-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/20"
                  >
                    <Gift className="w-10 h-10 text-white" />
                  </motion.div>
                </div>

                <h1 className="text-4xl md:text-6xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-b from-white via-rose-300 to-rose-500 tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(244,63,94,0.3)]">
                  Happiest Birthday Haniee
                </h1>

                <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-md mx-auto">
                  May your heart be filled with endless joy, beautiful smiles, and magical memories today and forever. 💖🎂🎉
                </p>

                <div className="pt-6">
                  <button
                    onClick={() => setShowCelebration(false)}
                    className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-extrabold px-8 py-3 rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Back to Gallery ✨
                  </button>
                </div>
              </motion.div>
            </div>

          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
