import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { Star, Waves, Sparkles } from "lucide-react";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: "all", label: "All Relishes" },
    { id: "brews", label: "Artisanal Brews" },
    { id: "oceanic", label: "Tidal Platters" },
    { id: "caviar-confections", label: "Caviar & Confections" },
    { id: "elixirs", label: "Botanical Elixirs" },
  ];

  const filteredItems = selectedCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section 
      id="menu" 
      className="relative py-24 md:py-32 bg-slate-950 px-6 md:px-12 border-t border-slate-900"
    >
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.03)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-16" id="menu-header-group">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-4">
            <Waves className="h-4 w-4 animate-pulse text-cyan-400" />
            <span>EXQUISITE MATERIA MEDICA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight text-white uppercase">
            The Culinary <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">Tide Menu</span>
          </h2>
          <div className="h-[2px] w-20 bg-cyan-500 mx-auto mt-4 mb-6" />
          <p className="text-sm text-slate-400 leading-relaxed">
            Savour single-origin cold brews extracted over lava stones, delicate blinis crowned with hand-harvested Ossetra caviar, and shimmering sea-buckthorn pastries.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div 
          className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mb-16 px-4 py-2 border border-slate-900 rounded-2xl bg-slate-950/60 backdrop-blur-md"
          id="menu-category-tabs"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs font-mono tracking-wider uppercase cursor-pointer transition-all duration-300 focus:outline-none ${
                  isActive 
                    ? "text-slate-950 font-semibold" 
                    : "text-slate-400 hover:text-white hover:bg-slate-900/30"
                }`}
                id={`menu-cat-btn-${cat.id}`}
              >
                <span className="relative z-10">{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-xl"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Cards Grid with Framer Motion Layout animations */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full"
          id="menu-grid-container"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8 }}
                key={item.id}
                className="group relative flex flex-col rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-cyan-500/20 hover:shadow-[0_20px_45px_rgba(0,0,0,0.8)]"
                id={`menu-card-${item.id}`}
              >
                {/* Background soft blue glow on hover */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Card Thumbnail / Zoom Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950" id={`menu-image-container-${item.id}`}>
                  {/* Rating / Featured badge */}
                  {item.isFeatured && (
                    <span className="absolute top-4 left-4 z-10 inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-cyan-400 text-slate-950 font-mono text-[9px] font-bold tracking-widest uppercase">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Signature</span>
                    </span>
                  )}
                  
                  {/* Rating Badge */}
                  <span className="absolute top-4 right-4 z-10 inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-amber-400 font-mono text-[9px]">
                    <Star className="h-2.5 w-2.5 fill-amber-400 stroke-amber-400" />
                    <span>{item.rating.toFixed(1)}</span>
                  </span>

                  {/* Progressive Zoom Image */}
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    id={`menu-img-${item.id}`}
                  />
                </div>

                {/* Product Copy Details */}
                <div className="p-6 flex flex-col flex-grow text-left relative z-10" id={`menu-details-${item.id}`}>
                  {/* Categories mini key */}
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase">
                    {item.category.replace("-", " ")}
                  </span>
                  
                  <h3 className="mt-2 text-md font-sans font-medium text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  {/* Tag capsules */}
                  <div className="mt-4 flex flex-wrap gap-1">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="text-[9px] font-mono text-slate-500 bg-slate-950/45 px-2 py-0.5 rounded-md border border-slate-900">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price & Action row */}
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-950">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Per Taste</span>
                      <span className="text-md font-medium text-white font-mono">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-950 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 text-cyan-400 text-[10px] font-mono tracking-widest uppercase transition-all duration-300 focus:outline-none"
                    >
                      <span>Tasting Detail</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Specialty Quick View Tasting Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal outer tap-out backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              id="menu-modal-backdrop"
            />

            {/* Modal Glass Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-2xl rounded-2xl border border-cyan-500/20 bg-slate-950 p-6 md:p-8 overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto font-sans text-left"
              id="menu-modal"
            >
              {/* Absolutes and close icon */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-lg border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 transition-colors bg-slate-900/50 cursor-pointer"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
                <div className="aspect-square w-full rounded-xl overflow-hidden border border-slate-800">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
                    {selectedItem.category.replace("-", " ")} COLLECTION
                  </span>
                  
                  <h3 className="mt-2 text-2xl font-sans font-light text-white uppercase tracking-tight">
                    {selectedItem.name}
                  </h3>

                  <div className="h-[2px] w-12 bg-cyan-400 mt-3 mb-4" />

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between border-b border-slate-900 pb-2">
                      <span className="text-xs text-slate-500 font-mono">RATING</span>
                      <span className="text-xs text-white font-mono flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        {selectedItem.rating.toFixed(1)} / 5.0
                      </span>
                    </div>

                    <div className="flex justify-between border-b border-slate-900 pb-2">
                      <span className="text-xs text-slate-500 font-mono">SERVED WITH</span>
                      <span className="text-xs text-slate-300">Fresh Coastal Breeze</span>
                     </div>

                    <div className="flex justify-between items-center pt-2">
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono block">EXCLUSIVE PRICE</span>
                        <span className="text-xl font-mono text-white">${selectedItem.price.toFixed(2)}</span>
                      </div>
                      
                      <button 
                        onClick={() => setSelectedItem(null)}
                        className="px-6 py-2.5 rounded-lg bg-cyan-400 hover:bg-transparent border border-cyan-400 text-slate-950 hover:text-cyan-400 font-mono text-xs tracking-widest uppercase font-semibold transition-all duration-300 cursor-pointer"
                      >
                        Accept Experience
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
