"use client";

import { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const entryTimer = setTimeout(() => setIsAnimating(true), 100);

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 3800);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }, 5000);

    return () => {
      clearTimeout(entryTimer);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[999] bg-[#0A0A0A] flex flex-col items-center justify-center transition-all duration-[1200ms] ease-[cubic-bezier(0.85,0,0.15,1)] transform-gpu ${isFadingOut ? "opacity-0 scale-110" : "opacity-100"}`}>
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,193,126,0.03)_0%,transparent_70%)]" />
      
      <div className="relative flex flex-col items-center">
        {/* Animated Architectural Logo */}
        <div className={`relative mb-16 transition-all duration-[2000ms] transform-gpu ${isAnimating ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
          <svg width="300" height="150" viewBox="0 0 400 200" className="w-64 md:w-80 h-auto overflow-visible transform-gpu">
            <defs>
              <linearGradient id="gold-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E5C17E">
                  <animate attributeName="offset" values="-1; 2" dur="3s" repeatCount="indefinite" />
                </stop>
                <stop offset="50%" stopColor="#FFF">
                  <animate attributeName="offset" values="-0.5; 2.5" dur="3s" repeatCount="indefinite" />
                </stop>
                <stop offset="100%" stopColor="#E5C17E">
                  <animate attributeName="offset" values="0; 3" dur="3s" repeatCount="indefinite" />
                </stop>
              </linearGradient>
              
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Architectural Blueprint Lines */}
            <g className={`transition-all duration-[2500ms] ease-out ${isAnimating ? 'opacity-20 scale-100' : 'opacity-0 scale-75'}`}>
              <line x1="200" y1="0" x2="200" y2="200" stroke="#E5C17E" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="100" y1="100" x2="300" y2="100" stroke="#E5C17E" strokeWidth="0.5" strokeDasharray="4 4" />
              <circle cx="200" cy="100" r="95" stroke="#E5C17E" strokeWidth="0.2" fill="none" />
            </g>

            {/* Main Logo Emblem */}
            <g filter="url(#glow)">
              <circle
                cx="200"
                cy="70"
                r="65"
                fill="none"
                stroke="url(#gold-shimmer)"
                strokeWidth="1"
                strokeDasharray="410"
                strokeDashoffset={isAnimating ? "0" : "410"}
                className="transition-all duration-[3000ms] cubic-bezier(0.22, 1, 0.36, 1)"
              />
              <text
                x="200"
                y="95"
                textAnchor="middle"
                fill="url(#gold-shimmer)"
                className={`font-serif italic text-8xl transition-all duration-[2000ms] delay-700 ${isAnimating ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 blur-lg"}`}
              >
                C
              </text>
            </g>

            {/* Staggered Brand Name */}
            <g className="font-serif">
              {"CHARLOTTE".split("").map((letter, i) => (
                <text
                  key={i}
                  x={200 + (i - 4) * 28}
                  y="170"
                  textAnchor="middle"
                  fill="#E5C17E"
                  style={{
                    fontSize: "28px",
                    fontWeight: "300",
                    letterSpacing: "0.4em",
                    transition: `all 1500ms cubic-bezier(0.22, 1, 0.36, 1) ${1200 + (i * 100)}ms`
                  }}
                  className={`${isAnimating ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-md"}`}
                >
                  {letter}
                </text>
              ))}
            </g>
          </svg>

          {/* Golden Dust Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {mounted && [...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-[2px] bg-primary rounded-full animate-float-dust"
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  top: `${10 + Math.random() * 80}%`,
                  animationDelay: `${i * 0.3}s`,
                  opacity: 0.2 + Math.random() * 0.3
                }}
              />
            ))}
          </div>
        </div>

        {/* Cinematic Subtitle */}
        <div className={`overflow-hidden transition-all duration-[2000ms] delay-[2500ms] ${isAnimating ? "opacity-40 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <p className="text-primary uppercase tracking-[0.8em] text-[9px] font-light">Gelato, Dessert, & Pastry</p>
        </div>
      </div>

      {mounted && (
        <style jsx global>{`
          @keyframes float-dust {
            0% { transform: translate(0, 0) scale(1); opacity: 0; }
            20% { opacity: 0.5; }
            100% { transform: translate(${Math.random() * 100 - 50}px, -150px) scale(0); opacity: 0; }
          }
          .animate-float-dust {
            animation: float-dust 6s infinite linear;
          }
        `}</style>
      )}
    </div>
  );
}
