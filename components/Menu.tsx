"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const menuItems = [
  { id: '01', name: 'Madagascar Vanilla', price: 'IDR 85K', image: '/madagascar-vanilla.png' },
  { id: '02', name: 'Signature Mille-Feuille', price: 'IDR 125K', image: '/mille-feuille.png' },
  { id: '03', name: 'The Golden Truffle', price: 'IDR 185K', image: '/golden-truffle.png' },
  { id: '04', name: 'Piedmont Hazelnut', price: 'IDR 95K', image: '/piedmont-hazelnut.png' }
];

export default function Menu() {
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [displayItem, setDisplayItem] = useState<any>(null);
  const [revealed, setRevealed] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (selectedItem) {
      setDisplayItem(selectedItem);
    } else {
      const timer = setTimeout(() => setDisplayItem(null), 700);
      return () => clearTimeout(timer);
    }
  }, [selectedItem]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-reveal-id');
          if (id) setRevealed(prev => ({ ...prev, [id]: true }));
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('[data-reveal-id^="menu-"]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isFullMenuOpen || selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isFullMenuOpen, selectedItem]);

  const categories = [
    {
      title: "Gelato & Sorbet",
      image: "/hero-gelato.png",
      items: [
        { name: "Madagascar Vanilla", price: "85K", image: "/madagascar-vanilla.png", desc: "Sourced from the Sava region, our vanilla pods are aged for 6 months to achieve a deep, floral profile.", notes: "Contains: Organic Dairy, Grade-A Vanilla Bean" },
        { name: "Piedmont Hazelnut", price: "95K", image: "/piedmont-hazelnut.png", desc: "Tonda Gentile Trilobata hazelnuts roasted to a precise golden hue, blended into a velvet paste.", notes: "Contains: Roasted Hazelnuts, Sea Salt" },
        { name: "Sicilian Pistachio", price: "115K", image: "/pistachio.png", desc: "Emerald green pistachios from the volcanic soil of Bronte, offering an intense, savory sweetness.", notes: "Contains: Bronte Pistachios, Alpine Milk" },
        { name: "Valrhona Dark Chocolate", price: "95K", image: "/dark-chocolate.png", desc: "70% Single Origin Guanaja chocolate with notes of toasted nuts and a lingering bitter finish.", notes: "Contains: 70% Cocoa, Zero Lecithin" }
      ]
    },
    {
      title: "Artisan Pastry",
      image: "/mille-feuille.png",
      items: [
        { name: "Signature Mille-Feuille", price: "125K", image: "/mille-feuille.png", desc: "1,458 layers of caramelized puff pastry with Tahitian vanilla diplomat cream.", notes: "Artisan Note: Fragile architecture, best enjoyed immediately." },
        { name: "Pain au Chocolat", price: "65K", image: "/mille-feuille.png", desc: "Double-fermented dough with three batons of Valrhona dark chocolate.", notes: "AOC Butter from Charentes-Poitou." },
        { name: "Persian Rose Croissant", price: "75K", image: "/rose-croissant.png", desc: "Infused with organic rose water and topped with crystallized Ispahan petals.", notes: "Floral, light, and airy." },
        { name: "Almond Frangipane", price: "70K", image: "/mille-feuille.png", desc: "Classic croissant filled with house-made Valencia almond cream and toasted flakes.", notes: "Crunchy exterior, soft heart." }
      ]
    },
    {
      title: "Fine Desserts",
      image: "/golden-truffle.png",
      items: [
        { name: "The Golden Truffle", price: "185K", image: "/golden-truffle.png", desc: "A sphere of 24k gold-leafed dark chocolate, hiding a core of black truffle honey.", notes: "The ultimate expression of Charlotte Boutique." },
        { name: "Lemon Tart", price: "145K", image: "/golden-truffle.png", desc: "Deconstructed Meyer lemon curd with sable crumble and toasted meringue peaks.", notes: "Sharp, bright, and structural." },
        { name: "Midnight Espresso Mousse", price: "135K", image: "/espresso-mousse.png", desc: "Ethiopian Yirgacheffe coffee mousse with a liquid salted caramel center.", notes: "Intense and sophisticated." }
      ]
    }
  ];

  const signatureItems = [
    { id: '01', name: 'Madagascar Vanilla', price: 'IDR 85K', image: '/madagascar-vanilla.png', desc: "Sourced from the Sava region, our vanilla pods are aged for 6 months to achieve a deep, floral profile.", notes: "Contains: Organic Dairy, Grade-A Vanilla Bean" },
    { id: '02', name: 'Signature Mille-Feuille', price: 'IDR 125K', image: '/mille-feuille.png', desc: "1,458 layers of caramelized puff pastry with Tahitian vanilla diplomat cream.", notes: "Artisan Note: Fragile architecture, best enjoyed immediately." },
    { id: '03', name: 'The Golden Truffle', price: 'IDR 185K', image: '/golden-truffle.png', desc: "A sphere of 24k gold-leafed dark chocolate, hiding a core of black truffle honey.", notes: "The ultimate expression of Charlotte Boutique." },
    { id: '04', name: 'Piedmont Hazelnut', price: 'IDR 95K', image: '/piedmont-hazelnut.png', desc: "Tonda Gentile Trilobata hazelnuts roasted to a precise golden hue, blended into a velvet paste.", notes: "Contains: Roasted Hazelnuts, Sea Salt" }
  ];

  return (
    <section id="menu" className="py-32 md:py-60 px-6 md:px-24 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div 
          data-reveal-id="menu-header"
          className={`flex flex-col md:flex-row justify-between items-end mb-24 md:mb-40 gap-12 reveal ${revealed['menu-header'] ? 'active' : ''}`}
        >
          <div className="max-w-2xl">
            <span className="text-primary uppercase tracking-[0.5em] text-[10px] mb-8 block">The Collection</span>
            <h2 className="text-4xl md:text-7xl lg:text-8xl text-white mb-0 font-serif italic">Signatures</h2>
          </div>
          <button 
            onClick={() => setIsFullMenuOpen(true)}
            className="btn-premium"
          >
            View Full Menu
          </button>
        </div>

        {/* Item Detail Modal */}
        <div className={`fixed inset-0 z-[200] transition-all duration-700 flex items-center justify-center p-4 sm:p-6 ${selectedItem ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSelectedItem(null)} />
          <div className={`relative bg-[#0A0A0A] w-full max-w-5xl border border-white/10 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden max-h-[90vh] md:max-h-none transition-all duration-700 ${selectedItem ? "scale-100 translate-y-0" : "scale-95 translate-y-10"}`}>
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute md:fixed lg:absolute top-4 right-4 md:top-6 md:right-6 text-primary/40 hover:text-primary transition-colors z-[30] bg-black/40 backdrop-blur-md md:bg-transparent md:backdrop-blur-none rounded-full p-1"
            >
              <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="w-full md:w-1/2 relative h-[35vh] sm:h-[45vh] md:h-auto shrink-0 will-change-transform">
              <Image 
                src={displayItem?.image || "/hero-gelato.png"} 
                alt={displayItem?.name || ""} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="w-full md:w-1/2 p-8 sm:p-10 md:p-16 flex flex-col justify-center">
              <span className="text-primary uppercase tracking-[0.6em] text-[10px] mb-6 block">Artisan Creation</span>
              <h3 className="text-3xl md:text-5xl text-white font-serif italic mb-4">{displayItem?.name}</h3>
              <p className="text-primary text-xl font-serif italic mb-8">IDR {displayItem?.price?.replace('IDR ', '')}</p>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-white/40 uppercase tracking-[0.3em] text-[8px] mb-4">The Story</h4>
                  <p className="text-white/70 text-sm leading-relaxed italic">{displayItem?.desc}</p>
                </div>
                
                <div>
                  <h4 className="text-white/40 uppercase tracking-[0.3em] text-[8px] mb-4">Architectural Notes</h4>
                  <p className="text-primary/60 text-[10px] uppercase tracking-widest leading-relaxed">
                    {displayItem?.notes}
                  </p>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="w-full py-4 border border-primary/30 text-primary text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-primary hover:text-black transition-all duration-500"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlay Menu Catalog */}
        <div className={`fixed inset-0 z-[120] bg-[#0A0A0A] transition-all duration-1000 ease-in-out overflow-y-auto ${isFullMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
          <div className="min-h-screen px-6 md:px-24 py-24 flex flex-col items-center">
            <button 
              onClick={() => setIsFullMenuOpen(false)}
              className="fixed top-8 right-8 md:top-12 md:right-12 text-primary hover:text-white transition-colors duration-500 z-[130]"
            >
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="w-full max-w-7xl">
              <span className="text-primary uppercase tracking-[0.6em] text-[10px] mb-4 block text-center">Artisan Catalog</span>
              <h2 className="text-5xl md:text-8xl text-white text-center mb-32 italic font-serif">The Collection</h2>

              <div className="flex flex-col gap-40">
                {categories.map((cat, catIdx) => (
                  <div 
                    key={cat.title} 
                    className={`transition-all duration-1000 delay-[${catIdx * 200}ms] ${isFullMenuOpen ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
                  >
                    <h3 className="text-primary uppercase tracking-[0.4em] text-xs mb-16 border-b border-primary/20 pb-4 w-fit">{cat.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                      {cat.items.map((item) => (
                        <div 
                          key={item.name} 
                          className="group flex flex-col gap-6 cursor-pointer"
                          onClick={() => setSelectedItem(item)}
                        >
                          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#111] transform-gpu will-change-transform">
                            <Image 
                              src={item.image} 
                              alt={item.name} 
                              fill 
                              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700" />
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-start gap-4">
                              <h4 className="text-white text-lg md:text-xl font-serif italic group-hover:text-primary transition-colors duration-500 leading-tight">{item.name}</h4>
                              <span className="text-primary font-serif italic text-sm mt-1">{item.price}</span>
                            </div>
                            <div className="w-12 h-[1px] bg-primary/30 group-hover:w-full transition-all duration-700" />
                            <p className="text-primary/40 text-[9px] uppercase tracking-widest italic">View Details</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-40 pt-12 border-t border-white/5 flex flex-col items-center gap-8">
                <p className="text-primary/40 uppercase tracking-[0.4em] text-[9px]">Gelato, Dessert, & Pastry</p>
                <button 
                  onClick={() => setIsFullMenuOpen(false)}
                  className="btn-premium px-16"
                >
                  Close Catalog
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {signatureItems.map((item, idx) => (
            <div 
              key={item.id} 
              data-reveal-id={`menu-item-${idx}`}
              onClick={() => setSelectedItem(item)}
              className={`menu-card reveal group cursor-pointer ${revealed[`menu-item-${idx}`] ? 'active' : ''}`} 
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden transform-gpu will-change-transform">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover menu-image" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent group-hover:from-primary/20 transition-all duration-500" />
                <div className="absolute bottom-8 left-8 right-8 transition-transform duration-500 group-hover:-translate-y-2">
                  <span className="text-primary text-[10px] uppercase tracking-widest block mb-2">{item.price}</span>
                  <h3 className="text-white text-xl md:text-2xl font-serif italic">{item.name}</h3>
                  <div className="h-[1px] w-0 bg-primary group-hover:w-full transition-all duration-700 mt-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
