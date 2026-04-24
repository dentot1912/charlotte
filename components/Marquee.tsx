"use client";

export default function Marquee() {
  return (
    <div className="marquee reveal">
      <div className="marquee-content gap-24 text-[10px] uppercase tracking-[0.4em] text-primary/60 font-bold">
        <span>Artisan Craftsmanship</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>Slow Churned Gelato</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>French Pastry Shop</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>Signature Fine Desserts</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        {/* Duplicate */}
        <span>Artisan Craftsmanship</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>Slow Churned Gelato</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>French Pastry Shop</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
        <span>Signature Fine Desserts</span>
        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
      </div>
    </div>
  );
}
