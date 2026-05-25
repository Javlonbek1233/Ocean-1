import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { STATISTICS } from "../data";
import { Compass, Sparkles, Anchor, MapPin } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom scroll parallax tracking for images
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate parallax offsets
  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <section 
      ref={containerRef}
      id="about" 
      className="relative py-24 md:py-32 bg-slate-950 overflow-hidden px-6 md:px-12 border-t border-slate-900"
    >
      {/* Bioluminescent noise particle overlay backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_top,rgba(20,184,166,0.04)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_bottom,rgba(14,165,233,0.03)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      {/* Aesthetic layout columns */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Left Column: Visual parralax stack */}
        <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center" id="about-visuals">
          {/* Parallax frames */}
          <div className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.9)] border border-slate-800" id="about-main-image-wrap">
            <motion.img 
              style={{ y: imageY }}
              src="/src/assets/images/cafe_interior_1779691467162.png" 
              alt="Cafe Ocean Luxury Seaside Interior" 
              className="w-full h-[120%] object-cover absolute top-[-10%]"
              referrerPolicy="no-referrer"
            />
            {/* Dark luxury glass overlay at the edge */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
            
            {/* Small Floating coordinates stamp in bottom corner */}
            <div className="absolute bottom-6 left-6 z-20 flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-lg border border-cyan-500/10">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <div className="flex flex-col">
                <span className="text-[9px] font-mono tracking-widest text-white">43.7225° N, 7.4180° E</span>
                <span className="text-[7px] font-mono text-slate-400">MONACO CLIFFSIDE CHANNEL</span>
              </div>
            </div>
          </div>

          {/* Floating Offset Frame 2 (Smaller parallax element overlapping) */}
          <motion.div 
            style={{ y: secondaryY }}
            className="absolute -right-4 md:-right-10 top-1/3 w-1/2 aspect-square rounded-xl overflow-hidden border border-cyan-500/20 bg-slate-950 shadow-2xl p-1 pointer-events-none"
            id="about-secondary-image-wrap"
          >
            <div className="h-full w-full rounded-lg overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/about-drip/400/400" 
                alt="Slow drip gold coffee" 
                className="w-full h-full object-cover grayscale opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-cyan-950/20 mix-blend-color" />
              {/* Luxury crest badge */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-10 w-10 rounded-full bg-slate-950/90 border border-cyan-400/30 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Golden/Cyan abstract geometric wireframe floating on background */}
          <div className="absolute -left-12 -top-12 h-44 w-44 rounded-full border border-teal-500/10 -z-10 pointer-events-none animate-pulse" />
        </div>

        {/* Right Column: Copy & Animated Stats */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-1 lg:order-2" id="about-content">
          {/* Subheader category indicator */}
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-4">
            <Compass className="h-4 w-4" />
            <span>DISCOVER THE RITUAL</span>
          </div>

          {/* Editorial Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight text-white leading-snug uppercase">
            A Sensory Sanctuary<br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
              Suspended Over Sea & Foam
            </span>
          </h2>

          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-transparent mt-6 mb-8" />

          {/* Main descriptions */}
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
            Every cup served at <strong className="font-medium text-white">Cafe Ocean</strong> begins with beans meticulously harvested from mineral-dense volcanic small-lots. Roasted over blue birch fires and vacuum preserved, our coffee extractors fuse temperature-precise thermal siphon brewing with clean marine sea minerals.
          </p>

          <p className="mt-4 text-slate-400 text-sm leading-relaxed max-w-2xl">
            Our luxury coastal concourse features seamless views of the deep channel. Accompanied by the soothing deep-frequency pulse of high-latitude waves breaking, guests are invited to slow-sip, contemplate, and experience curated culinary delicacies matched exclusively to maritime salt levels.
          </p>

          {/* Statistics Grid */}
          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 w-full pt-10 border-t border-slate-900" id="about-stats-root">
            {STATISTICS.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col"
                id={`stat-card-${idx}`}
              >
                {/* Visual Number */}
                <div className="text-3xl sm:text-4xl font-sans font-normal text-white flex items-baseline tracking-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 font-medium">
                    {stat.value}
                  </span>
                  <span className="text-cyan-400 text-lg sm:text-xl ml-0.5">{stat.suffix}</span>
                </div>
                {/* Statistic Label */}
                <span className="text-xs font-mono tracking-wider text-slate-200 mt-2 uppercase">
                  {stat.label}
                </span>
                {/* Description */}
                <span className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {stat.description}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
