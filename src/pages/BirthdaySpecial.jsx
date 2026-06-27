import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Gift, Heart, Sparkles, Check, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const birthdayLetter = `Happiest Birthday, Harinii ❤️🎂

Happiest Birthday, my beautiful Harinii. ❤️

Happy 20 my babes!!!

Innum oru varusham nee older aanaalum, enakku nee first time paatha adhe azhagana ponnu dhaan. Every year, every day, every second, you become more special to me. I don't know how I got so lucky to have someone as caring, kind, funny, and beautiful as you in my life.

Unna meet pannadhuku munnadi life was just going on... but after you came, life started feeling beautiful. Nee siricha na enakku happiness. Nee upset na ennakum oru mari silent aaidum.. Your smile has become my favorite place, your voice my favorite song, and your love my biggest strength.

Sometimes I may not express everything properly, sometimes I make mistakes sometimes I annoy you... but one thing will never change ✨...I will always choose you. Again and again every single day

Enakku love-na nee dhaan. Home-na nee dhaan. Peace-na nee dhaan .Irritate na nee thaan.Elame nee thaaan.

Thank you for being the person who listens to me, supports me, believes in me, and loves me even when I'm not perfect. You make ordinary days feel magical without even trying.

I promise to stand beside you through every laugh, every tear, every success, and every challenge. I want to celebrate  your  birthday, hold your hand through every chapter of life, and keep making memories that we'll smile about years till we goo.

Nee en life-la vandhadhu enakku kedaicha biggest blessing. I honestly can't imagine a future without you in it.

So today, on your special day, I have only one wish...
Ketuko thangameeee😁
May your smile never fade.
May your heart always stay peaceful.
May all your dreams come true.
And may I always have the privilege of being the reason behind your smile.
May your heart have little space for me too

No matter where life takes us, remember one thing...

You will always have a place in my heart that no one else can ever replace.

I love you more than words can ever explain, more than letters can ever express, and more than time can ever measure.

Once again...

Happiest Birthday, my love, my happiness, my forever... Harinii. ❤️✨

With love,
Your dumbestt`;

export const BirthdaySpecial = () => {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const [stage, setStage] = useState(0); // 0: Locked Present, 1: Opening Present, 2: Present Opened & Cake, 3: Candles Blown & Letter, 4: Video reveal
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [letterTyped, setLetterTyped] = useState('');

  // Play letter song on loop when this page mounts, stop when it unmounts
  useEffect(() => {
    const audio = new Audio('/letter-song.mp3');
    audio.loop = true;
    audio.volume = 0.6;
    audioRef.current = audio;

    audio.play().catch(() => {
      // Autoplay blocked — we'll start it on first user click
      const startAudio = () => {
        audio.play().catch(() => {});
        document.removeEventListener('click', startAudio);
      };
      document.addEventListener('click', startAudio);
    });

    return () => {
      // Cleanup: stop and release audio when navigating away
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const triggerMassiveConfetti = () => {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleOpenGift = () => {
    setStage(1);

    setTimeout(() => {
      setStage(2);
      triggerMassiveConfetti();
    }, 1500);
  };

  const handleBlowCandle = (index) => {
    const nextCandles = [...candlesLit];
    nextCandles[index] = false;
    setCandlesLit(nextCandles);

    confetti({
      particleCount: 20,
      spread: 30,
      origin: { y: 0.7 }
    });

    if (nextCandles.every(c => !c)) {
      setTimeout(() => {
        setStage(3);
        triggerMassiveConfetti();
      }, 1000);
    }
  };

  // Typing effect for birthday letter
  useEffect(() => {
    if (stage === 3) {
      setLetterTyped('');
      let index = 0;
      const timer = setInterval(() => {
        if (index < birthdayLetter.length) {
          setLetterTyped(prev => prev + birthdayLetter.charAt(index));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 20);
      return () => clearInterval(timer);
    }
  }, [stage]);

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32 flex flex-col items-center">
      <div className="w-full max-w-4xl px-4 md:px-8">
        
        {/* Navigation Header */}
        <div className="w-full mb-8 flex justify-start select-none">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Surprise Presentation Content */}
        <div className="w-full flex justify-center">
          <AnimatePresence mode="wait">
            
            {/* STAGE 0: LOCKED PRESENT BOX */}
            {stage === 0 && (
              <motion.div
                key="locked"
                className="text-center space-y-8 select-none py-10 flex flex-col items-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="space-y-2">
                  <span className="text-pink-500 font-extrabold text-xs md:text-sm uppercase tracking-widest block">
                    Birthday Box Surprise
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black font-serif tracking-tight text-white leading-tight max-w-xl">
                    You have a special package waiting to be opened!
                  </h1>
                  <p className="text-white/50 text-sm max-w-sm mx-auto">
                    Please click the gift wrap box below to unlock your special birthday surprise items.
                  </p>
                </div>

                {/* Wrapped Present Box */}
                <motion.div
                  onClick={handleOpenGift}
                  className="relative w-48 h-48 md:w-56 md:h-56 bg-gradient-to-tr from-red-600 to-pink-500 rounded-3xl cursor-pointer shadow-[0_0_40px_rgba(229,9,20,0.5)] flex items-center justify-center border border-rose-500/20 group"
                  whileHover={{ scale: 1.05, rotate: [0, -3, 3, -3, 0] }}
                  transition={{ rotate: { duration: 0.5, repeat: Infinity, repeatType: 'reverse' } }}
                >
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-yellow-400 z-10 shadow-md" />
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 bg-yellow-400 z-10 shadow-md" />
                  <div className="absolute top-[-10px] w-14 h-8 bg-yellow-500 rounded-full z-15 shadow-md flex items-center justify-center font-bold text-stone-900 text-xs">
                    PULL
                  </div>
                  
                  <Gift className="w-20 h-20 text-white z-20 group-hover:scale-110 transition-transform duration-300" />
                </motion.div>

                <button
                  onClick={handleOpenGift}
                  className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-extrabold px-8 py-3.5 rounded-2xl text-base shadow-[0_4px_25px_rgba(229,9,20,0.4)] transition-transform active:scale-95 cursor-pointer"
                >
                  Unlock Present 💝
                </button>
              </motion.div>
            )}

            {/* STAGE 1: OPENING PRESENT TRANSITION */}
            {stage === 1 && (
              <motion.div
                key="opening"
                className="text-center py-20 flex flex-col items-center space-y-4 select-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <motion.div
                    className="absolute inset-0 bg-yellow-400 rounded-full filter blur-xl opacity-30"
                    animate={{ scale: [1, 2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <Gift className="w-20 h-20 text-rose-500 animate-ping" />
                </div>
                <h3 className="text-xl font-bold tracking-widest text-pink-400 uppercase animate-pulse">
                  Opening Special Present...
                </h3>
              </motion.div>
            )}

            {/* STAGE 2: PRESENT OPENED & CAKE SURPRISE */}
            {stage === 2 && (
              <motion.div
                key="cake-stage"
                className="text-center space-y-8 select-none flex flex-col items-center"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="space-y-1">
                  <span className="text-rose-500 font-bold text-xs uppercase tracking-widest block">Stage 1: Blow Candles</span>
                  <h2 className="text-2xl md:text-4xl font-extrabold text-white font-serif">Blow Out Your Candles! 🎂</h2>
                  <p className="text-white/50 text-xs md:text-sm max-w-sm mx-auto">
                    Click each candle flame to blow it out and unlock your birthday letter card.
                  </p>
                </div>

                {/* Animated Birthday Cake */}
                <div className="relative w-64 h-64 flex flex-col justify-end items-center py-6">
                  
                  {/* Candle Flames */}
                  <div className="flex space-x-12 mb-2 relative z-25">
                    {candlesLit.map((isLit, idx) => (
                      <div
                        key={idx}
                        onClick={() => isLit && handleBlowCandle(idx)}
                        className="flex flex-col items-center cursor-pointer group"
                      >
                        <AnimatePresence>
                          {isLit && (
                            <motion.div
                              className="w-4 h-7 bg-gradient-to-t from-yellow-400 via-orange-500 to-red-600 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.8)] filter blur-[0.5px]"
                              animate={{ scale: [1, 1.15, 0.95, 1], y: [0, -2, 0] }}
                              transition={{ repeat: Infinity, duration: 0.5 }}
                              exit={{ scale: 0, opacity: 0 }}
                            />
                          )}
                        </AnimatePresence>
                        <div className="w-1 h-2 bg-stone-300" />
                        <div className={`w-3.5 h-12 bg-gradient-to-b ${idx === 0 ? 'from-rose-400 to-rose-600' : idx === 1 ? 'from-amber-400 to-amber-600' : 'from-pink-400 to-pink-600'} rounded-t`} />
                      </div>
                    ))}
                  </div>

                  <div className="w-48 h-4 bg-stone-100 rounded-full shadow-lg relative z-20" />
                  
                  <div className="w-44 h-16 bg-pink-700 border-x-4 border-pink-800 rounded-t-lg relative z-10 flex flex-col justify-between overflow-hidden shadow-inner">
                    <div className="w-full h-4 bg-[#fdf6e2] rounded-b-xl shadow-sm" />
                    <div className="w-full h-3 bg-pink-900/40" />
                  </div>
                  
                  <div className="w-52 h-20 bg-rose-800 border-x-4 border-rose-950 rounded-t-lg flex flex-col justify-between overflow-hidden relative z-5 shadow-lg">
                    <div className="w-full h-5 bg-[#fdf6e2] rounded-b-2xl shadow-sm" />
                    <div className="w-full h-3 bg-rose-950/40" />
                  </div>

                  <div className="w-56 h-3 bg-white/20 rounded-full" />
                </div>

                <div className="flex items-center space-x-1.5 text-xs text-rose-500 font-semibold italic">
                  <Music className="w-4 h-4 animate-spin-slow text-rose-400" />
                  <span>Playing birthday track...</span>
                </div>
              </motion.div>
            )}

            {/* STAGE 3: LETTERS TYPING SURPRISE */}
            {stage === 3 && (
              <motion.div
                key="letter-stage"
                className="w-full flex flex-col items-center select-none"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="space-y-1 text-center mb-8">
                  <span className="text-rose-500 font-bold text-xs uppercase tracking-widest block">Stage 2: Birthday Note</span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white font-serif">A Letter For You 💌</h2>
                </div>

                {/* Cream paper letter container */}
                <div className="bg-[#fdf6e2] text-stone-900 border border-amber-900/10 p-6 md:p-8 rounded-2xl shadow-2xl relative max-w-xl w-full mx-auto">
                  <div className="w-12 h-12 absolute top-6 right-6 border border-dashed border-red-700/30 rounded-full flex items-center justify-center text-red-800/40 rotate-12 font-bold text-[8px] uppercase pointer-events-none">
                    For You
                  </div>

                  <div className="font-serif text-[#1e1a15] leading-relaxed text-sm md:text-base whitespace-pre-line min-h-[250px]">
                    {letterTyped}
                    {letterTyped.length < birthdayLetter.length && (
                      <span className="inline-block w-1.5 h-4 bg-rose-600 animate-pulse ml-0.5" />
                    )}
                  </div>

                  {letterTyped.length === birthdayLetter.length && (
                    <div className="mt-8 flex justify-end">
                      <button
                        onClick={() => setStage(4)}
                        className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center space-x-1"
                      >
                        <span>Reveal Final Surprise Video</span>
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STAGE 4: FINAL SURPRISE VIDEO EMBED */}
            {stage === 4 && (
              <motion.div
                key="video-stage"
                className="text-center space-y-8 select-none py-4 flex flex-col items-center w-full"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="space-y-1">
                  <span className="text-rose-500 font-bold text-xs uppercase tracking-widest block">Stage 3: Special Video</span>
                  <h2 className="text-2xl md:text-4xl font-extrabold text-white font-serif">Our Best Moments Recap 🎥</h2>
                  <p className="text-white/60 text-xs md:text-sm max-w-md mx-auto">
                    Here is a compilation of all the sweet videos we took together. Thank you for making every day a movie!
                  </p>
                </div>

                <div className="w-full max-w-2xl aspect-video rounded-3xl overflow-hidden border border-rose-500/20 shadow-2xl relative bg-black">
                  <video
                    controls
                    className="w-full h-full object-cover"
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
                  />
                  <div className="absolute top-3 left-3 bg-[#E50914] px-2 py-0.5 rounded text-[8px] font-bold tracking-widest text-white uppercase border border-white/5">
                    SPECIAL REACTION
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 w-full flex flex-col items-center select-none">
                  <button
                    onClick={() => navigate('/ending')}
                    className="bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:scale-105 active:scale-95 text-white font-extrabold px-10 py-4 rounded-full text-base shadow-[0_0_25px_rgba(229,9,20,0.6)] transition-all cursor-pointer flex items-center space-x-2"
                  >
                    <span>Proceed to the Ending 🎬</span>
                  </button>
                  <span className="text-[10px] text-white/30 mt-2">The end of the chapter... or is it?</span>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
