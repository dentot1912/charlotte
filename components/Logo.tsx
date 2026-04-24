"use client";

import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  color?: string; // Optional override, otherwise uses gold gradient
}

const Logo: React.FC<LogoProps> = ({ className, showText = true, color }) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg
        viewBox="0 0 400 160"
        className="w-28 md:w-32 lg:w-36 h-auto transition-all duration-700"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BF953F" />
            <stop offset="25%" stopColor="#FCF6BA" />
            <stop offset="50%" stopColor="#B38728" />
            <stop offset="75%" stopColor="#FBF5B7" />
            <stop offset="100%" stopColor="#AA771C" />
          </linearGradient>
        </defs>

        {/* Emblem */}
        <g transform="translate(150, 0)">
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke={color || "url(#gold-gradient)"}
            strokeWidth="2"
            fill="none"
          />
          <text
            x="50"
            y="68"
            textAnchor="middle"
            fill={color || "url(#gold-gradient)"}
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: '60px',
              fontWeight: '400'
            }}
          >
            C
          </text>
        </g>

        {/* Text */}
        {showText && (
          <text
            x="200"
            y="135"
            textAnchor="middle"
            fill={color || "url(#gold-gradient)"}
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: '38px',
              fontWeight: '400',
              letterSpacing: '0.25em',
              textTransform: 'uppercase'
            }}
          >
            CHARLOTTE
          </text>
        )}
      </svg>
    </div>
  );
};

export default Logo;
