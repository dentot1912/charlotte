"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Menu from "@/components/Menu";
import Journal from "@/components/Journal";
import Boutique from "@/components/Boutique";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    
    // Wait for LoadingScreen to finish (4.7s) before starting reveal animations
    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-down");
      
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Once revealed, we can stop observing this element
            observer?.unobserve(entry.target);
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: "0px" 
      });

      revealElements.forEach((el) => observer?.observe(el));
    }, 3500);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-primary selection:text-primary-dark overflow-x-hidden bg-background-dark">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <Marquee />
      <Menu />
      <Journal />
      <Boutique />
      <Reservation />
      <Footer />
    </div>
  );
}
