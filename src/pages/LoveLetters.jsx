import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, MailOpen, Calendar, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import lettersData from '../data/letters.json';

export const LoveLetters = () => {
  const navigate = useNavigate();
  const [activeLetter, setActiveLetter] = useState(null);
  const [typedText, setTypedText] = useState('');

  // Handle typing effect for the active letter text
  useEffect(() => {
    if (activeLetter) {
      setTypedText('');
      let index = 0;
      const fullText = activeLetter.text;
      
      const interval = setInterval(() => {
        if (index < fullText.length) {
          setTypedText((prev) => prev + fullText.charAt(index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 15); // Adjust typing speed (ms per character)

      return () => clearInterval(interval);
    }
  }, [activeLetter]);

  const handleEnvelopeClick = (letter) => {
    if (activeLetter && activeLetter.id === letter.id) {
      // Close active letter
      setActiveLetter(null);
      setTypedText('');
    } else {
      setActiveLetter(letter);
    }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
            Love Letters & Promises
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Pick an envelope. Click it to break the seal and read my heart.
          </p>
        </div>

        {/* Layout: Envelopes Row and Letter Box */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          
          {/* Envelopes List column */}
          <div className="lg:col-span-2 space-y-8 flex flex-col items-center">
            {lettersData.map((letter) => {
              const isOpen = activeLetter?.id === letter.id;

              return (
                <div
                  key={letter.id}
                  onClick={() => handleEnvelopeClick(letter)}
                  className="envelope-wrapper select-none cursor-pointer flex flex-col items-center group"
                >
                  <span className="text-xs text-white/55 font-bold uppercase tracking-wider mb-2">
                    {letter.date}
                  </span>
                  
                  {/* The 3D CSS Envelope */}
                  <div className={`envelope rounded-xl ${isOpen ? 'open' : ''}`}>
                    {/* Flap */}
                    <div className="envelope-flap" />
                    
                    {/* Inner Letter representation */}
                    <div className="envelope-letter flex flex-col justify-between">
                      <div className="border-b border-rose-950/10 pb-1 flex justify-between">
                        <span className="text-[10px] font-bold text-rose-800 uppercase">CONFIDENTIAL</span>
                        <span className="text-[9px] text-stone-600 italic">sealed with love</span>
                      </div>
                      <div className="text-center font-serif text-[#E50914] text-sm font-semibold my-2">
                        {letter.title}
                      </div>
                      <div className="text-[10px] text-center text-stone-500 truncate">
                        {letter.preview}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 mt-3 text-xs text-rose-500 font-bold tracking-widest uppercase">
                    {isOpen ? (
                      <>
                        <MailOpen className="w-4 h-4" />
                        <span>CLOSE LETTER</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-white/70 group-hover:text-rose-500 group-hover:animate-bounce" />
                        <span>OPEN ENVELOPE</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Opened Letter Display Box column */}
          <div className="lg:col-span-3 min-h-[450px]">
            <AnimatePresence mode="wait">
              {activeLetter ? (
                <motion.div
                  key={activeLetter.id}
                  className="bg-[#fdf6e2] text-stone-900 border border-amber-900/10 p-6 md:p-10 rounded-2xl shadow-2xl relative select-none max-w-xl mx-auto"
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                >
                  {/* Decorative Vintage Stamp / Seal */}
                  <div className="absolute top-6 right-6 w-14 h-14 rounded-full border-2 border-dashed border-red-800/40 flex items-center justify-center text-red-800/50 transform rotate-12 select-none pointer-events-none font-bold text-[9px] text-center uppercase leading-none">
                    Certified<br />Love
                  </div>

                  {/* Letter Details */}
                  <div className="border-b-2 border-dashed border-stone-400/30 pb-4 mb-6">
                    <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">
                      {activeLetter.title}
                    </span>
                    <div className="flex items-center space-x-1 text-stone-500 text-xs mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{activeLetter.date}</span>
                    </div>
                  </div>

                  {/* Letter Text (Typing effect container) */}
                  <div className="font-serif text-[#1e1a15] leading-relaxed text-sm md:text-base whitespace-pre-line min-h-[250px]">
                    {typedText}
                    {/* Blink cursor if typing is in progress */}
                    {typedText.length < activeLetter.text.length && (
                      <span className="inline-block w-1.5 h-4 bg-rose-600 animate-pulse ml-0.5" />
                    )}
                  </div>

                  {/* Quick restart option */}
                  {typedText.length === activeLetter.text.length && (
                    <div className="mt-8 flex justify-end">
                      <button
                        onClick={() => {
                          setTypedText('');
                          setTimeout(() => {
                            let idx = 0;
                            const full = activeLetter.text;
                            const tm = setInterval(() => {
                              if (idx < full.length) {
                                setTypedText(full.substring(0, idx + 1));
                                idx++;
                              } else {
                                clearInterval(tm);
                              }
                            }, 15);
                          }, 100);
                        }}
                        className="text-stone-500 hover:text-[#E50914] text-xs flex items-center space-x-1.5 cursor-pointer"
                        title="Replay Letter Typing"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Replay Letter</span>
                      </button>
                    </div>
                  )}

                </motion.div>
              ) : (
                <motion.div
                  className="h-full border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-white/30 max-w-xl mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Mail className="w-16 h-16 mb-4 text-white/15" />
                  <h3 className="text-xl font-bold">No Letter Unsealed</h3>
                  <p className="text-sm mt-1 max-w-xs">
                    Please select and click an envelope on the left to reveal the romantic messages inside.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};
