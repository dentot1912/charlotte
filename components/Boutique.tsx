"use client";

import Image from "next/image";

export default function Boutique() {
  return (
    <section id="boutique" className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <Image src="/interior.png" alt="Boutique Experience" fill className="object-cover" />
      <div className="absolute inset-0 bg-primary-dark/70" />
      <div className="relative z-10 max-w-4xl text-center px-6 reveal">
        <span className="text-primary uppercase tracking-[0.5em] text-[10px] mb-12 block">The Experience</span>
        <h2 className="text-white text-4xl md:text-7xl mb-12 leading-tight italic font-serif">
          "Enter a sanctuary where every texture is a curated memory."
        </h2>
        <button className="btn-premium !text-white border-white/20 hover:border-primary">Visit the Atelier</button>
      </div>
    </section>
  );
}
