import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Slow Zoom */}
      <div className="absolute inset-0">
        <img 
          src="/assets/hero.png" 
          alt="DAO Brand Visual" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-brand-pearl/40"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h2 className="text-brand-pearl text-sm tracking-[0.4em] uppercase mb-6 drop-shadow-md">
            The Way of Soft Power
          </h2>
          <h1 className="text-6xl md:text-8xl font-serif text-brand-pearl mb-8 drop-shadow-xl tracking-tight">
            DAO · 她的自然之道
          </h1>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
            <button className="px-10 py-4 bg-brand-pearl text-brand-wood font-medium tracking-widest hover:bg-brand-sand transition-all duration-500 rounded-sm">
              EXPLORE ENERGY OBJECTS
            </button>
            <button className="px-10 py-4 border border-brand-pearl text-brand-pearl font-medium tracking-widest hover:bg-brand-pearl hover:text-brand-wood transition-all duration-500 rounded-sm">
              DISCOVER YOUR ELEMENT
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] tracking-[0.3em] text-brand-pearl/80 mb-3">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-pearl to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
