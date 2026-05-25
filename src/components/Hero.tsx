import { motion } from "motion/react";
import { Compass, ArrowRight, Anchor } from "lucide-react";

interface HeroProps {
  onExploreMenu: () => void;
  onBookTable: () => void;
}

export default function Hero({ onExploreMenu, onBookTable }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-6 md:px-12 pt-20"
    >
      {/* Background Cinematic image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/hero_bg_1779691415654.png" 
          alt="Bioluminescent Ocean Starry Sky" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
        {/* Soft dark ocean gradients overlays for pristine text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.15)_0%,rgba(0,0,0,0)_50%)]" />
      </div>

      {/* Decorative bioluminescent wave pattern at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent z-10" />

      {/* Floating Elements (Coffee elements & marine symbols) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden" id="hero-floating-elements">
        {/* Floating Coffee Cup on table */}
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [2, -2, 2]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute right-[5%] sm:right-[10%] lg:right-[15%] top-[25%] lg:top-[30%] hidden md:flex flex-col items-center"
          id="floating-coffee-element"
        >
          <div className="relative p-2 rounded-full border border-cyan-500/20 bg-slate-900/40 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 rounded-full bg-cyan-400/5 blur-md" />
            <img 
              src="/src/assets/images/signature_coffee_1779691439194.png" 
              alt="Floating Signature Macchiato" 
              className="h-44 w-44 lg:h-52 lg:w-52 rounded-full object-cover border border-cyan-500/30"
              referrerPolicy="no-referrer"
            />
            {/* Soft decorative steam / light rays */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-10 bg-cyan-400/20 rounded-full blur-md animate-pulse" />
          </div>
          <span className="mt-3 text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase px-3 py-1 bg-slate-950/80 rounded-full border border-slate-900">
            Signature Macchiato
          </span>
        </motion.div>

        {/* Floating Sea Shell Particle 1 */}
        <motion.div
          animate={{ y: [0, 10, 0], x: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute left-[8%] top-[20%] text-cyan-500/30"
        >
          <Compass className="h-6 w-6 animate-pulse" />
        </motion.div>

        {/* Floating Marine Particle 2 */}
        <motion.div
          animate={{ y: [0, -12, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute left-[15%] bottom-[25%] text-teal-500/20"
        >
          <Anchor className="h-5 w-5" />
        </motion.div>

        {/* Ambient floating salt/gold flakes particles */}
        <div className="absolute right-[40%] bottom-[35%] h-1.5 w-1.5 rounded-full bg-cyan-400/40 animate-ping" />
        <div className="absolute left-[30%] top-[45%] h-1.5 w-1.5 rounded-full bg-cyan-400/30 animate-pulse" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Text Block */}
        <div className="md:col-span-7 flex flex-col items-start text-left" id="hero-content">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-cyan-400/20 bg-slate-900/50 backdrop-blur-md mb-6"
            id="hero-tag"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-300">
              An Elevated Sea-Facing Ritual
            </span>
          </motion.div>

          {/* Majestic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-sans font-light tracking-tight text-white leading-[1.1] uppercase"
            id="hero-title"
          >
            Where Dark Ocean<br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-400">
              Luxury Meets Craft
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl font-normal"
            id="hero-desc"
          >
            Nestled directly on cliffside coastlines, <strong className="text-white">Cafe Ocean</strong> fuses high-altitude single-origin beans, salt-cured delicacies, and custom botanical elixirs within an ultra-exclusive maritime lounge.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
            id="hero-ctas"
          >
            <button
              onClick={onBookTable}
              className="px-8 py-3.5 rounded-xl border border-cyan-300 bg-cyan-400 text-slate-950 font-mono text-xs tracking-widest uppercase font-semibold transition-all duration-300 hover:bg-transparent hover:text-cyan-300 hover:border-cyan-300 shadow-[0_15px_30px_rgba(6,182,212,0.25)] hover:shadow-none focus:outline-none"
              id="hero-cta-book"
            >
              Secure Salon Table
            </button>
            
            <button
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md text-slate-300 font-mono text-xs tracking-widest uppercase hover:text-white hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 focus:outline-none focus:border-cyan-500"
              id="hero-cta-menu"
            >
              <span>Explore Gastronomy</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Stats Bar (Simple Ambient Badge) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex items-center space-x-6 text-xs text-slate-500 font-mono"
            id="hero-metas"
          >
            <div className="flex items-center space-x-2">
              <span className="text-cyan-400">●</span>
              <span>Open Daily: 06:00 - Midnight</span>
            </div>
            <span>|</span>
            <div className="flex items-center space-x-2">
              <span className="text-cyan-400">●</span>
              <span>Coast Concourse Suite 40</span>
            </div>
          </motion.div>
        </div>

        {/* Small screen mobile coffee card */}
        <div className="md:hidden block mt-8" id="hero-mobile-img-card">
          <div className="relative p-1.5 rounded-2xl border border-cyan-500/25 bg-slate-900/40 backdrop-blur-md">
            <img 
              src="/src/assets/images/signature_coffee_1779691439194.png" 
              alt="Macchiato" 
              className="w-full h-48 object-cover rounded-xl border border-cyan-500/20"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Decorative Slide Mouse Pointer Scroller indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase mb-2">PROCEED</span>
        <div className="w-5 h-8 rounded-full border border-slate-700 flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-cyan-400"
          />
        </div>
      </div>

      <style>{`
        @keyframes zoomSlow {
          0%, 100% { transform: scale(1.02); }
          50% { transform: scale(1.07); }
        }
        .animate-subtle-zoom {
          animation: zoomSlow 25s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
