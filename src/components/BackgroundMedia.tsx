import React from 'react';
import { motion } from 'motion/react';
import bgImage from '../assets/images/iridescent_wave_bg_1785511977797.jpg';

interface BackgroundMediaProps {
  mode?: 'fluid_wave' | 'luxury_estate' | 'ambient_mesh';
}

export const BackgroundMedia: React.FC<BackgroundMediaProps> = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Generated High-Res Iridescent Chromatic Wave Image Background */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.8 }}
        animate={{ scale: [1.02, 1.07, 1.02], opacity: [0.75, 0.9, 0.75] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* 2. Fluid Iridescent Video Overlay blending motion into the background */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-45 mix-blend-screen transition-opacity duration-700">
        <video
          src="https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-lines-4156-large.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-110 filter brightness-125 contrast-125"
        />
      </div>

      {/* 3. Deep Atmospheric Radiant Glass Tint Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-indigo-950/60 to-slate-950/90 backdrop-blur-[1px]" />

      {/* 4. Dynamic Sweeping Optical Light Ribbon Accent Effect */}
      <svg className="absolute inset-0 w-full h-full opacity-35 mix-blend-screen" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="iridescentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#818cf8" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#c084fc" stopOpacity="0.8" />
            <stop offset="85%" stopColor="#f43f5e" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -100,200 Q 400,-50 900,300 T 1900,100"
          fill="none"
          stroke="url(#iridescentGrad)"
          strokeWidth="35"
          filter="blur(16px)"
          animate={{
            d: [
              "M -100,200 Q 400,-50 900,300 T 1900,100",
              "M -100,150 Q 500,50 1000,250 T 1900,200",
              "M -100,200 Q 400,-50 900,300 T 1900,100"
            ]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* 5. Glowing Ambient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.35, 0.55, 0.35],
          x: [0, 40, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/4 w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-indigo-600/35 via-purple-600/25 to-pink-500/15 filter blur-[130px]"
      />

      {/* Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)`,
          backgroundSize: '36px 36px'
        }}
      />
    </div>
  );
};
