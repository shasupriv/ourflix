import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck, Heart, Sparkles, Image } from 'lucide-react';
import { motion } from 'framer-motion';

const secretPhotos = [
  {
    src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=80",
    caption: "The polaroid you keep in your wallet"
  },
  {
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80",
    caption: "Midnight ice cream runs in our pajamas"
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&auto=format&fit=crop&q=80",
    caption: "Cuddling on the sofa while it poured outside"
  }
];

export const SecretPage = () => {
  const navigate = useNavigate();
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    // Check if the quiz was completed
    const isQuizDone = localStorage.getItem('quiz_completed') === 'true';
    setUnlocked(isQuizDone);
  }, []);

  if (!unlocked) {
    return (
      <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32 flex flex-col items-center justify-center px-4 select-none">
        <motion.div
          className="max-w-md w-full glass-panel p-8 rounded-3xl text-center glow-red border-white/5 space-y-6"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="w-16 h-16 rounded-full bg-rose-600/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-500">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-white">This Archive is Locked</h2>
            <p className="text-white/60 text-sm leading-relaxed">
              This secret file is password protected and can only be accessed after proving your memories. Complete the <strong>Love Quiz</strong> in the Play Room to unlock it.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <button
              onClick={() => navigate('/games')}
              className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold py-3 rounded-xl shadow-lg transition"
            >
              Go Solve Love Quiz 🎮
            </button>
            
            <button
              onClick={() => navigate('/home')}
              className="w-full bg-white/5 hover:bg-white/10 text-white/80 py-2.5 rounded-xl text-sm font-semibold transition"
            >
              Return Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-10 select-none">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center space-x-2.5 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>Access Granted • Decrypted Successfully</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif text-white">
            Our Secret Vault
          </h1>
          <p className="text-white/55 text-sm mt-1">
            Welcome to the hidden folder. This was unlocked because you remembered every chapter of us.
          </p>
        </div>

        {/* Secret contents */}
        <div className="space-y-12">
          
          {/* Polaroid Mini-Gallery */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b border-white/10 pb-2 flex items-center space-x-2 select-none">
              <Image className="w-5 h-5 text-rose-500" />
              <span>Hidden Polaroids</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {secretPhotos.map((photo, i) => (
                <motion.div
                  key={i}
                  className="bg-white p-3 pb-6 rounded-lg shadow-xl shadow-black/80 text-stone-900 rotate-[-2deg] hover:rotate-0 hover:scale-105 transition-all duration-300 border border-stone-200 cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div className="w-full aspect-square overflow-hidden bg-stone-100 mb-3 rounded border border-stone-200">
                    <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
                  </div>
                  <p className="font-serif text-xs text-center font-bold text-stone-700 leading-tight">
                    {photo.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Special Private Message */}
          <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 glow-pink relative overflow-hidden">
            <div className="absolute right-[-15px] bottom-[-15px] opacity-5 select-none pointer-events-none">
              <Heart className="w-36 h-36 text-pink-500 fill-pink-500" />
            </div>
            
            <span className="text-pink-400 font-bold text-xs uppercase tracking-widest block mb-2 select-none">Surprise Note</span>
            <h3 className="text-xl font-bold font-serif mb-3 text-white leading-tight">My Ultimate Confession</h3>
            <p className="text-white/80 leading-relaxed text-sm md:text-base whitespace-pre-line">
              If I had a single flower for every time I thought of you, I could walk forever in my garden. You are my greatest inspiration, and my love for you grows with every sunrise. Thank you for choosing to write this beautiful story with me. I love you more than words, numbers, or pages can ever describe.
            </p>
          </div>

          {/* Secret Video */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b border-white/10 pb-2 flex items-center space-x-2 select-none">
              <Sparkles className="w-5 h-5 text-rose-500" />
              <span>Vault Recording</span>
            </h3>

            <div className="w-full aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl relative">
              <video
                controls
                className="w-full h-full object-cover"
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
