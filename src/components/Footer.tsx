import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Twitter, Instagram, Facebook, Compass, Mail, Anchor, ArrowUp, Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const socialLinks = [
    { icon: <Instagram className="h-4.5 w-4.5" />, label: "Instagram", url: "https://instagram.com" },
    { icon: <Facebook className="h-4.5 w-4.5" />, label: "Facebook", url: "https://facebook.com" },
    { icon: <Twitter className="h-4.5 w-4.5" />, label: "Twitter", url: "https://twitter.com" },
  ];

  return (
    <footer className="relative pt-24 pb-12 bg-slate-950 border-t border-slate-900 overflow-hidden font-sans">
      {/* Wave silhouette on container floor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(6,182,212,0.03)_0%,rgba(0,0,0,1)_80%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Upper Newsletter Subscription Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900 items-center" id="footer-upper">
          
          <div className="lg:col-span-6 text-left" id="footer-newsletter-text">
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">JOIN THE VOYAGE</span>
            <h3 className="text-2xl sm:text-3xl font-sans font-light text-white uppercase tracking-tight mt-1.5">
              Subscribe for <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">Tasting Dispatches</span>
            </h3>
            <p className="text-xs text-slate-500 mt-2 max-w-md leading-relaxed">
              Receive limited invitations to high-altitude cuvée release parties, cliffside moonlight tasting rituals, and priority reservations.
            </p>
          </div>

          <div className="lg:col-span-6" id="footer-newsletter-action">
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3 w-full"
                  id="newsletter-form"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your coordinate email..."
                    className="flex-grow px-4 py-3 border border-slate-800 bg-slate-950 rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 font-sans"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 font-mono text-xs text-slate-950 font-semibold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
                    id="newsletter-submit-btn"
                  >
                    <span>Enlist</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl border border-cyan-500/10 bg-slate-900/20 backdrop-blur-md text-left text-xs text-cyan-400 font-mono flex items-center space-x-3"
                  id="newsletter-success"
                >
                  <Compass className="h-5 w-5 animate-spin text-cyan-400" style={{ animationDuration: '6s' }} />
                  <div>
                    <span className="font-semibold block uppercase">ANCHOR COMMITTED</span>
                    <span className="text-slate-500 text-[11px] font-normal font-sans mt-1 block">Your email has successfully entered the ocean logs. We will broadcast shortly.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Middle Footer Navigation Links & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16 text-left" id="footer-middle">
          
          {/* Brand Info */}
          <div className="md:col-span-4 flex flex-col items-start" id="footer-logo-block">
            <div className="flex items-center space-x-2">
              <Anchor className="h-5 w-5 text-cyan-400" />
              <span className="text-lg font-light tracking-[0.25em] text-white">CAFE <span className="text-cyan-400 font-medium">OCEAN</span></span>
            </div>
            
            <p className="mt-4 text-xs text-slate-500 leading-relaxed max-w-sm">
              Suspended carefully over rocky waves, Cafe Ocean integrates micro-lot coffees with oceanic high-mineral culinary recipes inside an elite architectural sanctuary.
            </p>

            {/* Social Links Row */}
            <div className="flex items-center space-x-3 mt-6" id="footer-social-box">
              {socialLinks.map((social, i) => (
                <motion.a
                  whileHover={{ y: -3, scale: 1.05 }}
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900 bg-slate-950 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all cursor-pointer"
                  aria-label={social.label}
                  id={`footer-social-${i}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation link quick paths */}
          <div className="md:col-span-4" id="footer-links-quick">
            <h4 className="text-[11px] font-mono tracking-widest text-slate-200 uppercase mb-4">ANCHOR MARKS</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li>
                <button onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-cyan-400 transition-colors cursor-pointer text-left focus:outline-none">
                  Sailing Deck (Home)
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-cyan-400 transition-colors cursor-pointer text-left focus:outline-none">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-cyan-400 transition-colors cursor-pointer text-left focus:outline-none">
                  Tasting Menu
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-cyan-400 transition-colors cursor-pointer text-left focus:outline-none">
                  Seaside Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Location & Opening Hours details */}
          <div className="md:col-span-4" id="footer-links-specials">
            <h4 className="text-[11px] font-mono tracking-widest text-slate-200 uppercase mb-4">THE SHIP'S COORDINATES</h4>
            <ul className="space-y-4 text-xs text-slate-500">
              <li className="flex items-start space-x-2">
                <span className="text-cyan-400 mt-0.5">●</span>
                <div>
                  <span className="text-slate-200 block">Monaco Cliffside Channel</span>
                  <span className="text-slate-500 block">Suite 40, Bioluminescent Highway</span>
                </div>
              </li>
              
              <li className="flex items-start space-x-2">
                <span className="text-cyan-400 mt-0.5">●</span>
                <div>
                  <span className="text-slate-200 block">Daily Boarding hours</span>
                  <span className="text-slate-500 block">06:00 AM - 12:00 Midnight</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-600 text-center" id="footer-bottom">
          <span>© 2026 CAFE OCEAN CONCOURSE. ALL SAILING RIGHTS SECURED.</span>
          <div className="flex items-center space-x-4">
            <span>MONACO HARBOR, FRANCE</span>
            <span>|</span>
            <button 
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1 hover:text-cyan-400 duration-300 focus:outline-none cursor-pointer"
              id="footer-back-to-top"
            >
              <span>RETURN UPWARDS</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
