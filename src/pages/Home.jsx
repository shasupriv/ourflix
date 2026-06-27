import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Info, Heart, Lock, Sparkles, Image, Film, FileText, Calendar, Compass, Gamepad2, Gift } from 'lucide-react';
import { motion } from 'framer-motion';
import { MovieRow } from '../components/MovieRow';
import { VideoPlayer } from '../components/VideoPlayer';
import { CONFIG } from '../config';

import storiesData from '../data/stories.json';
import videosData from '../data/videos.json';
import lettersData from '../data/letters.json';

const teaserMemories = [
  "/memories/20260110_114808.jpg",
  "/memories/20260226_232911.jpg",
  "/memories/IMG-20250928-WA0006.jpg",
  "/memories/IMG-20251230-WA0025.jpg",
  "/memories/IMG-20260110-WA0075.jpg"
];
// Timeline and dreams removed

const heroSlides = [
  {
    image: "/2.jpeg",
    title: "Our Story: The Ultimate Series",
    subtitle: "Season 1 • Romantic • Full of Life",
    description: "An original production of our laughs, tears, late-night conversations, and everything in between. Happy Birthday, my absolute favorite person!"
  },
  {
    image: "/5.jpeg",
    title: "The Magic of Us",
    subtitle: "Special Edition • Musical • Magical",
    description: "Exploring the milestones that defined our destiny. Follow us through the chapters that led us right here today."
  },
  {
    image: "/3.jpeg",
    title: "Forever & Counting",
    subtitle: "Drama • Adventure • Heartwarming",
    description: "Every journey we shared was a masterpiece. Catch up on all our trips, dates, and hilarious moments before the next big reveal!"
  }
];

export const Home = () => {
  const navigate = useNavigate();
  const [heroIndex, setHeroIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  // Automatically cycle hero slides every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleExploreClick = () => {
    const firstRow = document.getElementById('rows-start');
    if (firstRow) {
      firstRow.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // No story rows on Home — removed Love Stories and Funny Moments

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pb-32">
      {/* Hero Banner Section */}
      <div className="relative h-[80vh] md:h-[90vh] w-full flex items-end overflow-hidden">
        {/* Slideshow background */}
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
              idx === heroIndex ? 'opacity-60 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
        ))}

        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/40 to-transparent z-10" />

        {/* Hero Content */}
        <div className="relative z-20 max-w-4xl px-4 md:px-8 pb-16 md:pb-24 select-none">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 text-rose-500 font-semibold tracking-wider text-xs md:text-sm uppercase">
              <Sparkles className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>{heroSlides[heroIndex].subtitle}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white drop-shadow-lg max-w-2xl font-serif leading-none">
              {heroSlides[heroIndex].title}
            </h1>

            <p className="text-white/80 text-sm md:text-base max-w-xl leading-relaxed drop-shadow-md">
              {heroSlides[heroIndex].description}
            </p>

            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={() => setShowVideo(true)}
                className="bg-white hover:bg-white/90 text-black font-bold px-6 py-2.5 rounded-lg flex items-center space-x-2 text-sm md:text-base shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-black" />
                <span>Play Story</span>
              </button>

              <button
                onClick={handleExploreClick}
                className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center space-x-2 text-sm md:text-base backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Info className="w-5 h-5" />
                <span>Explore</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Rows Container */}
      <div id="rows-start" className="relative z-25 mt-[-5vh]">

        {/* 📸 Gallery Row Teaser */}
        <MovieRow
          title="📸 Memory Gallery"
          items={teaserMemories}
          renderCard={(src) => (
            <div
              onClick={() => navigate('/gallery')}
              className="w-36 md:w-48 h-48 md:h-64 rounded-xl overflow-hidden relative cursor-pointer group glass-card glass-card-hover"
            >
              <img src={src} alt="Memory Teaser" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-rose-950/10 transition-all" />
              <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full text-white/80 group-hover:text-rose-500 transition-colors">
                <Image className="w-3.5 h-3.5" />
              </div>
            </div>
          )}
        />

        {/* 🎥 Video Theatre Row Teaser */}
        <MovieRow
          title="🎥 Special Videos"
          items={videosData}
          renderCard={(video) => (
            <div
              onClick={() => navigate('/videos')}
              className="w-48 md:w-64 h-28 md:h-36 rounded-xl overflow-hidden relative cursor-pointer group glass-card glass-card-hover"
            >
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-rose-950/20 transition-all">
                <Play className="w-8 h-8 text-white fill-white/20 group-hover:scale-110 group-hover:text-rose-500 group-hover:fill-rose-500/50 transition-all duration-300" />
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-bold text-white/90">
                <span className="bg-black/60 px-1.5 py-0.5 rounded truncate max-w-[70%]">{video.title}</span>
                <span className="bg-black/80 px-1.5 py-0.5 rounded">{video.duration}</span>
              </div>
            </div>
          )}
        />

        {/* 💌 Love Letters Teaser */}
        <MovieRow
          title="💌 Love Letters"
          items={lettersData}
          renderCard={(letter) => (
            <div
              onClick={() => navigate('/letters')}
              className="w-44 md:w-56 h-28 md:h-36 rounded-xl overflow-hidden relative cursor-pointer group glass-card glass-card-hover flex flex-col justify-between p-4"
            >
              <div className="flex justify-between items-start">
                <FileText className="w-8 h-8 text-rose-500/80 group-hover:text-rose-500 transition-colors" />
                <span className="text-[10px] text-white/40">{letter.date}</span>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm truncate">{letter.title}</h4>
                <p className="text-white/60 text-xs truncate mt-0.5">{letter.preview}</p>
              </div>
            </div>
          )}
        />

        {/* ⭐ Reasons I Love You Teaser */}
        <MovieRow
          title="⭐ Reasons I Love You"
          items={[{ id: 1, label: 'Search 100 Cards' }, { id: 2, label: 'Front & Back Flip' }, { id: 3, label: 'Personal Memories' }]}
          renderCard={(teaser, idx) => (
            <div
              onClick={() => navigate('/reasons')}
              className="w-40 md:w-52 h-40 md:h-52 rounded-xl overflow-hidden relative cursor-pointer group glass-card glass-card-hover flex flex-col items-center justify-center p-4 text-center border-dashed border-rose-500/20"
            >
              <Heart className="w-8 h-8 text-[#E50914] fill-[#E50914] mb-3 group-hover:scale-125 transition-transform" />
              <span className="text-[10px] text-rose-500 font-bold uppercase tracking-widest mb-1">Reason #{idx === 0 ? '12' : idx === 1 ? '50' : '99'}</span>
              <h4 className="text-white font-semibold text-xs md:text-sm">{teaser.label}</h4>
              <p className="text-white/40 text-[10px] mt-2 group-hover:text-white/60 transition-colors">Click to explore cards →</p>
            </div>
          )}
        />





        {/* 🎮 Love Games Teaser */}
        <MovieRow
          title="🎮 Interactive Games"
          items={[
            { name: 'Love Quiz', desc: 'Score & unlock secret page', icon: 'quiz' },
            { name: 'Memory Cards', desc: 'Match our real photos', icon: 'memory' },
            { name: 'Photo Puzzle', desc: 'Piece together our picture', icon: 'puzzle' }
          ]}
          renderCard={(game) => (
            <div
              onClick={() => navigate('/games')}
              className="w-40 md:w-52 h-40 md:h-52 rounded-xl overflow-hidden relative cursor-pointer group glass-card glass-card-hover flex flex-col items-center justify-center p-4 text-center"
            >
              <Gamepad2 className="w-9 h-9 text-[#E50914] mb-3 group-hover:scale-110 transition-transform duration-300" />
              <h4 className="text-white font-bold text-sm">{game.name}</h4>
              <p className="text-white/60 text-[10px] mt-1 leading-snug">{game.desc}</p>
              <span className="text-[9px] bg-[#E50914]/20 border border-[#E50914]/30 px-2 py-0.5 rounded-full text-rose-400 font-bold mt-4">PLAY GAME</span>
            </div>
          )}
        />

        {/* 🎁 Birthday Special Teaser */}
        <div className="px-4 md:px-8 my-10 max-w-7xl mx-auto">
          <div
            onClick={() => navigate('/birthday')}
            className="w-full h-44 md:h-64 rounded-3xl overflow-hidden relative cursor-pointer group glass-panel glow-red hover:border-[#E50914]/30 transition-all flex flex-col md:flex-row items-center p-6 md:p-10 select-none border border-white/5"
          >
            {/* Background floating hearts for design */}
            <div className="absolute inset-0 bg-cover bg-center opacity-10 filter blur-sm" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80')` }} />
            
            {/* Gift Icon Left */}
            <div className="relative z-10 w-24 h-24 md:w-36 md:h-36 rounded-2xl bg-gradient-to-tr from-red-600 to-pink-500 flex items-center justify-center text-white shadow-lg group-hover:scale-105 group-hover:rotate-6 transition-transform duration-500 mb-4 md:mb-0 md:mr-8 flex-shrink-0">
              <Gift className="w-12 h-12 md:w-20 md:h-20 animate-bounce" />
            </div>

            {/* Content Right */}
            <div className="relative z-10 text-center md:text-left flex-grow">
              <span className="text-pink-500 font-bold text-xs uppercase tracking-widest">Happy Birthday Special Surprise</span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white mt-1 font-serif">
                Unpack Your Special Birthday Gift Box!
              </h2>
              <p className="text-white/70 text-sm md:text-base mt-2 max-w-xl">
                I have packed a special surprise for you, complete with a birthday song, visual treats, a letter, and a secret final recording. Locked until you click here!
              </p>
              <button className="mt-4 bg-gradient-to-r from-red-600 to-pink-600 group-hover:from-red-500 group-hover:to-pink-500 text-white font-bold px-6 py-2 rounded-xl text-sm shadow-md transition-all">
                Unlock Birthday Gift 💖
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Fullscreen Video Player Modal */}
      {showVideo && (
        <VideoPlayer
          src="/harinii.mp4"
          onClose={() => setShowVideo(false)}
        />
      )}
    </div>
  );
};
