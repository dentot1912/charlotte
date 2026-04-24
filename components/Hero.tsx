"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center pt-32 md:pt-40 overflow-hidden bg-primary-dark">
      <div className="absolute inset-0 opacity-40">
        <Image src="/interior.png" alt="Charlotte Interior" fill className="object-cover" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-transparent to-primary-dark" />
      
      <div className="relative z-10 text-center px-6">
        <div className="reveal" style={{ transitionDelay: '0.1s' }}>
          <h4 className="text-primary uppercase tracking-[0.6em] text-[10px] md:text-xs mb-8">Est. 2026 — Artisan Boutique</h4>
        </div>
        <div className="reveal" style={{ transitionDelay: '0.3s' }}>
          <h1 className="text-white text-5xl md:text-8xl lg:text-9xl mb-12 leading-tight">Architecture<br/>You Can Taste</h1>
        </div>
        <div className="reveal" style={{ transitionDelay: '0.5s' }}>
          <p className="text-primary/50 max-w-sm md:max-w-md mx-auto text-sm md:text-base leading-relaxed mb-12">
            A dialogue between French tradition and modern innovation. Every grain is a meticulously constructed memory.
          </p>
        </div>
        <div className="reveal" style={{ transitionDelay: '0.7s' }}>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="#menu" className="btn-premium px-12 py-5">Explore the Collection</a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-primary/30">
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      </div>
    </section>
  );
}
