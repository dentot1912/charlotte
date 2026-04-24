"use client";

import Image from "next/image";

export default function Journal() {
  return (
    <section id="journal" className="py-32 md:py-60 px-6 md:px-24 border-y border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="reveal order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full gold-glow-subtle overflow-hidden">
            <Image src="/signature-dessert.png" alt="Craft" fill className="object-cover hover:scale-105 transition-transform duration-1000" />
          </div>
        </div>
        <div className="reveal order-1 lg:order-2">
          <span className="text-primary uppercase tracking-[0.5em] text-[10px] mb-8 block">The Philosophy</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl text-white mb-10 leading-tight italic font-serif">Beyond the<br/>Sweetness.</h2>
          <p className="text-primary/60 text-sm md:text-lg leading-relaxed mb-12">
            Every creation at Charlotte is an architectural dialogue. We explore the boundaries of texture and taste to deliver an ephemeral experience that lingers in the soul long after the last bite.
          </p>
          <div className="grid grid-cols-2 gap-12 border-t border-white/10 pt-12">
            <div>
              <h4 className="text-primary text-xl mb-4 font-serif italic">Artisan Focus</h4>
              <p className="text-white/40 text-xs uppercase tracking-widest leading-loose">Small batches. Handcrafted daily. World-class origins.</p>
            </div>
            <div>
              <h4 className="text-primary text-xl mb-4 font-serif italic">French Spirit</h4>
              <p className="text-white/40 text-xs uppercase tracking-widest leading-loose">Traditional techniques. Modern innovation. Paris born.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
