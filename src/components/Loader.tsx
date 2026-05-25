import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 25; // 4 steps to 100%
      });
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div id="loader-container" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden font-sans">
      {/* Background ambience */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,37,55,0.4)_0%,rgba(0,0,0,1)_80%)] opacity-85"
        id="loader-bg-ambient"
      />
      
      {/* Moving ocean wave lines behind */}
      <div className="absolute inset-x-0 bottom-0 h-40 opacity-15 overflow-hidden Pointer-events-none" id="loader-waves">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-[200%] h-full animate-wave">
          <path 
            fill="url(#wave-gradient)" 
            d="M0,96L120,112C240,128,480,160,720,154.7C960,149,1200,107,1320,85.3L1440,64L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
          ></path>
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
        {/* Animated Brand Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mb-8"
          id="loader-logo-wrap"
        >
          {/* Bioluminescent soft pulsing glow ring */}
          <div className="absolute -inset-4 rounded-full bg-cyan-500/10 blur-xl animate-pulse" />
          
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900/60 backdrop-blur-md">
            {/* Minimalist sailing ship / coffee cup vector hybrid */}
            <svg 
              className="h-10 w-10 text-cyan-400" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582" />
            </svg>
          </div>
        </motion.div>

        {/* Premium Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl font-light tracking-[0.25em] text-white font-sans uppercase"
          id="loader-brand-title"
        >
          CAFE <span className="text-cyan-400 font-normal">OCEAN</span>
        </motion.h1>

        {/* Cinematic subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-2 text-xs font-mono tracking-widest text-slate-400 uppercase"
          id="loader-brand-subtitle"
        >
          Crafting Waves of Gastronomy
        </motion.p>

        {/* Interactive progress bar */}
        <div className="relative mt-12 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800" id="loader-progress-bar-wrap">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-500 to-sky-400"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut", duration: 0.4 }}
            id="loader-progress-filled"
          />
        </div>

        {/* Progress reading */}
        <motion.div 
          className="mt-3 font-mono text-[10px] tracking-widest text-cyan-400/80"
          id="loader-percentage"
        >
          {progress}% SECURING ANCHOR
        </motion.div>
      </div>

      <style>{`
        @keyframes waveMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-wave {
          animation: waveMove 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
