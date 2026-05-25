import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Quote, Star, ArrowLeft, ArrowRight, Waves } from "lucide-react";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500); // automatic sliding every 5.5s

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[index];

  return (
    <section 
      id="testimonials" 
      className="relative py-24 md:py-32 bg-slate-950 overflow-hidden px-6 md:px-12 border-t border-slate-900"
    >
      {/* Heavy Blur backlighting backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-80 w-80 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 h-80 w-80 rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mb-16" id="testimonials-header">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-4">
            <Waves className="h-4 w-4 animate-pulse" />
            <span>CRITICS & CHRONICLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight text-white uppercase">
            The Shore <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Whispers</span>
          </h2>
          <div className="h-[2px] w-20 bg-cyan-500 mx-auto mt-4 mb-6" />
        </div>

        {/* Carousel slide card container with blur visual effects */}
        <div className="relative w-full min-h-[380px] sm:min-h-[300px] flex items-center justify-center mb-8" id="testimonials-slider-box">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute w-full p-8 md:p-12 rounded-3xl border border-slate-900 bg-slate-900/30 backdrop-blur-xl shadow-2xl text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              id={`test-slide-${active.id}`}
            >
              
              {/* Reviewer avatar visual */}
              <div className="md:col-span-4 flex justify-center" id="reviewer-avatar">
                <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-full p-1 border-2 border-cyan-400/30 bg-slate-950 shadow-xl overflow-hidden">
                  <div className="absolute inset-0 bg-cyan-400/5 animate-pulse" />
                  <img 
                    src={active.image} 
                    alt={active.name} 
                    className="h-full w-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Review details */}
              <div className="md:col-span-8 flex flex-col items-center md:items-start" id="reviewer-review-text">
                {/* Large double-quote symbol */}
                <Quote className="h-8 w-8 text-cyan-400/20 mb-3" />
                
                {/* Rating row stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(active.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-cyan-400 stroke-cyan-400" />
                  ))}
                </div>

                {/* Main feedback quotes */}
                <p className="text-slate-200 text-sm md:text-base leading-relaxed font-sans italic">
                  "{active.review}"
                </p>

                {/* Reviewer branding info */}
                <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between w-full border-t border-slate-900 pt-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-sans font-medium text-white">{active.name}</span>
                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase mt-0.5">{active.role}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 mt-2 md:mt-0">{active.date}</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        {/* Manual Slides selection controls and dots indicators */}
        <div className="flex items-center space-x-6 mt-4" id="testimonials-controls">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-xl border border-slate-900 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-300 cursor-pointer focus:outline-none"
            aria-label="Previous review"
            id="test-btn-prev"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Carousel dots indicators */}
          <div className="flex space-x-2" id="test-dots-wrap">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full cursor-pointer transition-all duration-300 focus:outline-none ${
                  idx === index ? "w-6 bg-cyan-400" : "w-2 bg-slate-800 hover:bg-slate-700"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
                id={`test-dot-${idx}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-xl border border-slate-900 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 bg-slate-900/40 hover:bg-slate-900/80 transition-all duration-300 cursor-pointer focus:outline-none"
            aria-label="Next review"
            id="test-btn-next"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
