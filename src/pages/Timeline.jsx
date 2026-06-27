import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, MessageSquare, Phone, MapPin, Heart, Compass, Cake, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import timelineData from '../data/timeline.json';

// Map string icons to Lucide components
const iconMap = {
  MessageSquare,
  Phone,
  MapPin,
  Heart,
  Compass,
  Cake,
  Sparkles
};

export const Timeline = () => {
  const navigate = useNavigate();
  const timelineRef = useRef(null);

  const scrollTimeline = (direction) => {
    if (timelineRef.current) {
      const { scrollLeft, clientWidth } = timelineRef.current;
      const scrollAmount = clientWidth * 0.5;
      timelineRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0 select-none">
          <div>
            <button
              onClick={() => navigate('/home')}
              className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
              Our Journey Timeline
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Scroll horizontally to walk through our sweet milestones.
            </p>
          </div>

          {/* Navigation buttons */}
          <div className="flex space-x-3">
            <button
              onClick={() => scrollTimeline('left')}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full cursor-pointer transition shadow-md"
              title="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollTimeline('right')}
              className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full cursor-pointer transition shadow-md"
              title="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Timeline Horizontal Line container */}
        <div className="relative mt-20">
          
          {/* Horizontal Line background */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 via-pink-600 to-rose-900/50 -translate-y-1/2 z-0" />

          {/* Timeline Scroll Box */}
          <div
            ref={timelineRef}
            className="flex space-x-12 overflow-x-auto no-scrollbar scroll-smooth py-12 relative z-10"
          >
            {timelineData.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Heart;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="flex-shrink-0 w-80 md:w-96 flex flex-col justify-center items-center relative"
                >
                  {/* Event card (Alternative Top/Bottom relative to centerline) */}
                  <motion.div
                    className={`w-full glass-panel border border-white/5 rounded-2xl p-5 shadow-xl relative z-10 ${
                      isEven ? 'mb-24' : 'mt-24'
                    }`}
                    initial={{ opacity: 0, y: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {/* Top Card Photo if available */}
                    {item.image && (
                      <div className="w-full h-32 rounded-xl overflow-hidden mb-4 border border-white/5">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}

                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-white text-base md:text-lg leading-tight truncate">
                        {item.title}
                      </h3>
                      <span className="text-[10px] bg-[#E50914]/25 border border-[#E50914]/30 px-2 py-0.5 rounded text-rose-400 font-bold uppercase">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>

                  {/* Centered Connection Node (Icon on the line) */}
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0b0b0b] border-2 border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)] flex items-center justify-center text-rose-400 z-20"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', delay: index * 0.15 }}
                  >
                    <IconComponent className="w-5.5 h-5.5" />
                  </motion.div>

                  {/* Vertically Connecting Dotted Line */}
                  <div
                    className={`absolute w-[2px] bg-dashed bg-rose-500/40 z-0 ${
                      isEven 
                        ? 'top-[50%] h-[75px] -translate-y-[75px]' 
                        : 'top-[50%] h-[75px]'
                    }`}
                    style={{ borderLeft: '2px dashed rgba(244, 63, 94, 0.4)' }}
                  />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};
