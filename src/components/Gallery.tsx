import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { Camera, Eye, X, ArrowLeft, ArrowRight, Compass } from "lucide-react";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Portfolios" },
    { id: "ambiance", label: "Ocean Ambiance" },
    { id: "brews", label: "Espresso Crafts" },
    { id: "delicacies", label: "Marine Plates" },
  ];

  const filteredItems = activeCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const openLightbox = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  // Divide filtered items into 3 columns for genuine responsive masonry effect
  const col1 = filteredItems.filter((_, i) => i % 3 === 0);
  const col2 = filteredItems.filter((_, i) => i % 3 === 1);
  const col3 = filteredItems.filter((_, i) => i % 3 === 2);

  return (
    <section 
      id="gallery" 
      className="relative py-24 md:py-32 bg-slate-950 px-6 md:px-12 border-t border-slate-900"
    >
      {/* Abstract mesh accents */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16" id="gallery-header">
          <div className="inline-flex items-center space-x-1.5 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-4">
            <Camera className="h-4 w-4 animate-pulse" />
            <span>PORTALS OF PERFECTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight text-white uppercase">
            Visual <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">Sanctuaries</span>
          </h2>
          <div className="h-[2px] w-20 bg-cyan-500 mx-auto mt-4 mb-6" />
          <p className="text-sm text-slate-400 leading-relaxed">
            A visual overview across our submerged bioluminescent glass rooms, laboratory siphon bars, and fresh oysters harvested direct from neighboring ocean currents.
          </p>
        </div>

        {/* Categories filters for Gallery */}
        <div 
          className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mb-12 px-4 py-2 border border-slate-900 rounded-xl bg-slate-950/60"
          id="gallery-filters"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-lg text-[10px] font-mono tracking-wider uppercase cursor-pointer transition-all duration-300 focus:outline-none ${
                  isActive 
                    ? "text-slate-950 font-semibold" 
                    : "text-slate-500 hover:text-slate-300"
                }`}
                id={`gal-cat-btn-${cat.id}`}
              >
                <span className="relative z-10">{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeGalleryIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-lg"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Masonry Layout (True Column split layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full items-start" id="gallery-masonry-root">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-6" id="masonry-col-1">
            {col1.map((item) => (
              <GalleryCard key={item.id} item={item} onClick={() => openLightbox(item)} />
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6" id="masonry-col-2">
            {col2.map((item) => (
              <GalleryCard key={item.id} item={item} onClick={() => openLightbox(item)} />
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-6 justify-self-stretch" id="masonry-col-3">
            {col3.map((item) => (
              <GalleryCard key={item.id} item={item} onClick={() => openLightbox(item)} />
            ))}
          </div>

        </div>

      </div>

      {/* COMPACT DETAILED LIGHTBOX MODAL TRIGGER */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
            
            {/* Dark Lightbox Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-black/98"
              id="lightbox-backdrop"
            />

            {/* Close trigger overlay */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 transition-colors z-20 bg-slate-900/40 cursor-pointer"
              id="lightbox-close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Inner detailed image and description card */}
            <div className="relative w-full max-w-4xl max-h-[85vh] flex flex-col items-center justify-center z-10" id="lightbox-slate">
              
              <div className="relative w-full flex items-center justify-center" id="lightbox-frame">
                
                {/* Previous image */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 p-2.5 rounded-full border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 bg-slate-950/80 transition-all z-20 cursor-pointer"
                  id="lightbox-prev"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                {/* Main animated image wrapper */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="max-h-[60vh] md:max-h-[70vh] rounded-xl overflow-hidden border border-slate-900 shadow-2xl"
                >
                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="max-h-[60vh] md:max-h-[70vh] object-contain rounded-xl"
                    referrerPolicy="no-referrer"
                    id="lightbox-img"
                  />
                </motion.div>

                {/* Next image */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 p-2.5 rounded-full border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 bg-slate-950/80 transition-all z-20 cursor-pointer"
                  id="lightbox-next"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>

              </div>

              {/* Bottom Metadata Block */}
              <motion.div
                key={`meta-${lightboxIndex}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mt-6 text-center max-w-xl px-4"
                id="lightbox-footer-metas"
              >
                <div className="inline-flex items-center space-x-1.5 text-cyan-400 font-mono text-[9px] uppercase tracking-widest mb-2">
                  <Compass className="h-3 w-3" />
                  <span>{GALLERY_ITEMS[lightboxIndex].category} CHAMBER</span>
                </div>
                
                <h3 className="text-lg font-sans font-light text-white uppercase tracking-tight">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed mt-2 font-sans font-normal">
                  {GALLERY_ITEMS[lightboxIndex].description}
                </p>
                
                <span className="font-mono text-[9px] text-slate-600 block mt-3">
                  PORTAL {lightboxIndex + 1} OF {GALLERY_ITEMS.length}
                </span>
              </motion.div>

            </div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* Internal Masonry Card Component */
interface GalleryCardProps {
  key?: string | number;
  item: GalleryItem;
  onClick: () => void;
}

function GalleryCard({ item, onClick }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group relative rounded-2xl border border-slate-900 overflow-hidden bg-slate-900/30 cursor-pointer transition-all duration-500 hover:border-cyan-500/25"
      id={`gallery-portal-${item.id}`}
    >
      {/* Zoom Thumbnail container */}
      <div className="relative overflow-hidden w-full h-full">
        {/* Hover overlay panel */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 text-left">
          
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-[9px] uppercase tracking-widest mb-1.5">
            <Compass className="h-3 w-3" />
            <span>{item.category}</span>
          </div>

          <h3 className="text-md font-sans font-medium text-white tracking-tight uppercase">
            {item.title}
          </h3>

          <p className="text-slate-400 text-[11px] leading-relaxed mt-1 line-clamp-2 font-normal">
            {item.description}
          </p>

          <span className="inline-flex items-center space-x-1.5 mt-4 text-[9px] font-mono tracking-widest text-cyan-300 uppercase">
            <Eye className="h-3.5 w-3.5" />
            <span>EXAMINE DETAILS</span>
          </span>
        </div>

        {/* Scalable background photo */}
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
}
