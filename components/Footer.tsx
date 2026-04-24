"use client";

import Logo from "./Logo";

export default function Footer() {
  return (
    <footer id="footer" className="bg-background-dark py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-24 items-start">
        <div className="w-full lg:w-1/3">
          <Logo className="!items-start mb-12" color="#E5C17E" />
          <p className="text-primary/40 text-sm leading-relaxed mb-12 max-w-xs">
            A global standard in luxury artisan desserts. Architecture you can taste.
          </p>
          <div className="flex gap-12 text-[10px] uppercase tracking-widest font-black text-primary">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Vimeo</a>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 w-full lg:w-auto">
          <div>
            <h4 className="text-primary uppercase tracking-[0.4em] text-[9px] mb-10 font-black">Locations</h4>
            <ul className="space-y-4 text-xs text-white/40 uppercase tracking-widest">
              <li>Jl.Purus 1 no.1f, Padang</li>
              <li>Jl.Sutan Usman Kota Payakumbuh</li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary uppercase tracking-[0.4em] text-[9px] mb-10 font-black">Legal</h4>
            <ul className="space-y-4 text-xs text-white/40 uppercase tracking-widest">
              <li><a href="#reservation" className="hover:text-primary transition-colors">Book a Table</a></li>
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>
          <div>
            <h4 className="text-primary uppercase tracking-[0.4em] text-[9px] mb-10 font-black">Private Circle</h4>
            <div className="flex border-b border-primary/20 pb-2">
              <input type="email" placeholder="Email" className="bg-transparent text-xs w-full outline-none text-white uppercase tracking-widest" />
              <button className="text-primary text-[10px] font-black uppercase">Join</button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-32 pt-12 border-t border-white/5 text-center">
        <span className="text-[8px] text-white/20 uppercase tracking-[0.5em]">© 2024 Charlotte Artisan Boutique • All Rights Reserved.</span>
      </div>
    </footer>
  );
}
