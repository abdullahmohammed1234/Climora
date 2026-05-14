import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import AIPredictions from "../components/landing/AIPredictions";
import ExtraShowcase from "../components/landing/ExtraShowcase";
import Footer from "../components/landing/Footer";
import { motion, useScroll, useSpring } from "motion/react";
import { Link } from "react-router-dom";

export default function Landing() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#05070A] selection:bg-[#00F0FF] selection:text-[#05070A] overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#00F0FF] origin-left z-[100]" 
        style={{ scaleX }} 
      />

      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 h-20 border-b border-white/5 bg-[#05070A]/80 backdrop-blur-xl z-50 px-6">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <Link to="/" className="text-xl md:text-2xl font-bold tracking-tighter text-white uppercase flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#00F0FF] flex items-center justify-center">
              <div className="w-4 h-4 bg-[#05070A] rotate-45" />
            </div>
            CLIMORA
          </Link>
          <nav className="hidden md:flex items-center gap-8">
             <a href="#features" className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-[#00F0FF] transition-colors">Capabilities</a>
             <a href="#ai" className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-[#00F0FF] transition-colors">AI Engine</a>
             <Link to="/dashboard" className="px-5 py-2 rounded border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-bold uppercase tracking-widest hover:bg-[#00F0FF]/10 transition-all">Launch Console</Link>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <div id="features" />
        <Features />
        <div id="ai" />
        <AIPredictions />
        <ExtraShowcase />
      </main>

      <Footer />
    </div>
  );
}
