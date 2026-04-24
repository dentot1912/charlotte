"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Match the loading screen delay (3.5s)
    const timer = setTimeout(() => setIsRevealed(true), 3500);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const links = [
    { name: "The Collection", href: "#menu" },
    { name: "Our Philosophy", href: "#journal" },
    { name: "The Boutique", href: "#boutique" },
    { name: "Reservation", href: "#reservation" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] reveal-down ${isRevealed ? "active" : ""} transition-all duration-1000 px-6 md:px-16 py-4 md:py-7 flex justify-between items-center ${scrolled ? "bg-black/40 backdrop-blur-xl !py-3 md:!py-4" : ""}`}>
        <div className="flex items-center gap-8">
          <Logo showText={true} color="#E5C17E" className="scale-75 md:scale-[0.8] origin-left" />
        </div>

        <div className="flex items-center gap-12">
          {/* Subtle Desktop Links */}
          <div className="hidden xl:flex items-center gap-16 uppercase tracking-[0.6em] text-[9px] font-bold text-primary/40 hover:text-primary transition-all duration-700">
            <a href="#menu" className="hover:text-primary">Signatures</a>
            <a href="#reservation" className="hover:text-primary">Reservation</a>
          </div>

          {/* Luxury Menu Trigger */}
          <button 
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-4 group focus:outline-none"
          >
            <span className="hidden md:block uppercase tracking-[0.4em] text-[10px] font-black text-primary group-hover:text-white transition-colors duration-500">Menu</span>
            <div className="flex flex-col gap-1.5 w-8">
              <div className="h-[1px] w-full bg-primary group-hover:bg-white transition-all duration-500" />
              <div className="h-[1px] w-[60%] ml-auto bg-primary group-hover:bg-white transition-all duration-500" />
            </div>
          </button>
        </div>
      </nav>

      {/* Full-Screen Boutique Menu Overlay */}
      <div className={`fixed inset-0 z-[110] bg-[#0A0A0A] transition-all duration-700 ease-in-out flex overflow-hidden ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        {/* Left Side: Art Image (Desktop Only) */}
        <div className={`hidden lg:block relative w-1/2 h-full overflow-hidden transition-all duration-1000 ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"}`}>
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
          <img src="/interior.png" alt="Art" className="w-full h-full object-cover grayscale brightness-50" />
          <div className="absolute bottom-24 left-24 z-20">
            <Logo showText={true} color="#E5C17E" className="scale-125 mb-8" />
            <p className="text-primary/40 uppercase tracking-[0.5em] text-[10px]">Architecture You Can Taste</p>
          </div>
        </div>

        {/* Right Side: Links */}
        <div className={`relative w-full lg:w-1/2 h-full flex flex-col justify-center px-8 sm:px-16 md:px-24 py-20 overflow-y-auto transition-all duration-1000 ${isOpen ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}`}>
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-8 right-8 md:top-12 md:right-12 text-primary hover:text-white transition-colors duration-500 z-[120]"
          >
            <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col gap-6 md:gap-10">
            {links.map((link, idx) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: `${isOpen ? 300 + (idx * 100) : 0}ms` }}
                className={`group relative w-fit transition-all duration-1000 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
              >
                <span className="text-[9px] md:text-[11px] text-primary mb-2 md:mb-3 block uppercase tracking-[0.5em]">0{idx + 1}</span>
                <h2 className="text-3xl md:text-4xl font-serif italic text-white group-hover:text-primary transition-colors duration-700 leading-tight">{link.name}</h2>
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-1000" />
              </a>
            ))}
          </div>

          <div className="mt-12 md:mt-20 flex flex-col sm:flex-row gap-8 md:gap-12 items-start sm:items-center">
            <a 
              href="#reservation" 
              onClick={() => setIsOpen(false)}
              className="btn-premium px-8 md:px-16 py-4 md:py-6 text-xs md:text-sm inline-block"
            >
              Book a Private Table
            </a>
            <div className="flex gap-8 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-primary/40 font-bold">
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">Vimeo</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
