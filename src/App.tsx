import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");

  // Track the current scrolled section to highlight the index link in navigation
  useEffect(() => {
    if (isLoading) return;

    const sections = ["hero", "about", "menu", "gallery", "testimonials", "reservation"];
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleObserver, {
      threshold: 0.15,
      rootMargin: "-100px 0px -40% 0px", // balances floating header offset
    });

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isLoading]);

  const handleScrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // approximate height of header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen relative font-sans select-none overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loader">
            <Loader onComplete={() => setIsLoading(false)} />
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="flex flex-col w-full relative"
          >
            {/* Elite navigation */}
            <Navbar activeSection={activeSection} />

            {/* Immersive sections */}
            <Hero 
              onExploreMenu={() => handleScrollToId("menu")}
              onBookTable={() => handleScrollToId("reservation")}
            />

            <About />

            <Menu />

            <Gallery />

            <Testimonials />

            <Reservation />

            {/* Interactive footer links subscribe */}
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
