import React from 'react';

interface FruitEmblemProps {
  className?: string;
}

/**
 * Original SVG emblem featuring a sliced watermelon & citrus wedge crossed by a bright blade arc.
 */
export const FruitEmblem: React.FC<FruitEmblemProps> = ({ className = 'w-20 h-20' }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="emblemGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bladeGrad" x1="12" y1="98" x2="108" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="56" fill="url(#emblemGlow)" />

      {/* Upper sliced watermelon half */}
      <g transform="translate(-3, -4) rotate(-22 60 60)">
        <path d="M 22 58 A 38 38 0 0 1 98 58 Z" fill="#15803d" stroke="#052e16" strokeWidth="2.5" />
        <path d="M 27 58 A 33 33 0 0 1 93 58 Z" fill="#d9f99d" />
        <path d="M 31 58 A 29 29 0 0 1 89 58 Z" fill="#ef233c" />
        <ellipse cx="47" cy="45" rx="2.2" ry="3.8" transform="rotate(-15 47 45)" fill="#1c1917" />
        <ellipse cx="60" cy="39" rx="2.2" ry="3.8" fill="#1c1917" />
        <ellipse cx="73" cy="45" rx="2.2" ry="3.8" transform="rotate(15 73 45)" fill="#1c1917" />
      </g>

      {/* Lower sliced orange half */}
      <g transform="translate(5, 6) rotate(-22 60 60)">
        <path d="M 26 66 A 34 34 0 0 0 94 66 Z" fill="#ea580c" stroke="#7c2d12" strokeWidth="2.5" />
        <path d="M 31 66 A 29 29 0 0 0 89 66 Z" fill="#fffbeb" />
        <path d="M 35 66 A 25 25 0 0 0 85 66 Z" fill="#fb923c" />
        <line x1="60" y1="66" x2="42" y2="83" stroke="#fffbeb" strokeWidth="2" />
        <line x1="60" y1="66" x2="60" y2="91" stroke="#fffbeb" strokeWidth="2" />
        <line x1="60" y1="66" x2="78" y2="83" stroke="#fffbeb" strokeWidth="2" />
      </g>

      {/* Katana slash ribbon */}
      <path
        d="M 12 94 Q 58 58 108 20 Q 65 62 18 99 Z"
        fill="url(#bladeGrad)"
      />

      {/* Juice droplets */}
      <circle cx="95" cy="42" r="3.5" fill="#ff3b5c" />
      <circle cx="103" cy="52" r="2.2" fill="#ff8c1a" />
      <circle cx="24" cy="48" r="2.8" fill="#fde047" />
    </svg>
  );
};
