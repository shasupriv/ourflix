import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const MovieRow = ({ title, items, renderCard }) => {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount = clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative my-8 group/row">
      {/* Category Title */}
      <h2 className="text-white text-lg md:text-xl font-bold px-4 md:px-8 mb-4 hover:text-[#E50914] transition-colors duration-300 inline-block">
        {title}
      </h2>

      {/* Row Wrapper */}
      <div className="relative px-4 md:px-8">
        {/* Left Arrow Button */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30 h-full bg-black/60 text-white p-2 rounded-r-md opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hover:bg-black/90 cursor-pointer hidden md:flex items-center"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-30 h-full bg-black/60 text-white p-2 rounded-l-md opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hover:bg-black/90 cursor-pointer hidden md:flex items-center"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Horizontal Scroll Content */}
        <div
          ref={rowRef}
          className="flex space-x-4 overflow-x-auto no-scrollbar scroll-smooth py-4"
        >
          {items.map((item, index) => (
            <motion.div
              key={item.id || index}
              className="flex-shrink-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              {renderCard(item)}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
