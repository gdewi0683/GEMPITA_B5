import React from 'react';

export const BOY_SVG = (
  <svg viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M20 40 Q20 5 50 5 Q80 5 80 40" fill="#4b2c20" />
    <path d="M20 40 Q25 25 35 30 Q45 20 55 30 Q65 25 80 40" fill="#2d1b14" />
    <circle cx="22" cy="55" r="5" fill="#ffdbac" />
    <circle cx="78" cy="55" r="5" fill="#ffdbac" />
    <path d="M25 40 Q25 85 50 85 Q75 85 75 40 Z" fill="#ffdbac" />
    <circle cx="40" cy="50" r="4" fill="#000" />
    <circle cx="60" cy="50" r="4" fill="#000" />
    <path d="M42 68 Q50 75 58 68" stroke="#000" strokeWidth="2.5" fill="none" />
    
    {/* Hands */}
    <g className="animate-[waveLeft_3s_infinite_ease-in-out] origin-[30%_70%]">
      <rect x="15" y="90" width="10" height="25" rx="5" fill="#ffdbac" />
    </g>
    <g className="animate-[waveRight_3s_infinite_ease-in-out] origin-[70%_70%]">
      <rect x="75" y="90" width="10" height="25" rx="5" fill="#ffdbac" />
    </g>

    <rect x="30" y="85" width="40" height="35" rx="4" fill="#ffffff" />
    <rect x="30" y="115" width="40" height="25" fill="#dc2626" />
    <rect x="30" y="150" width="18" height="10" rx="5" fill="#1e293b" />
    <rect x="52" y="150" width="18" height="10" rx="5" fill="#1e293b" />
  </svg>
);

export const GIRL_SVG = (
  <svg viewBox="0 0 100 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M15 45 Q15 5 50 5 Q85 5 85 45 Q85 80 50 80 Q15 80 15 45" fill="#1e293b" />
    <path d="M25 40 Q25 85 50 85 Q75 85 75 40 Z" fill="#ffdbac" />
    <circle cx="40" cy="50" r="4" fill="#000" />
    <circle cx="60" cy="50" r="4" fill="#000" />
    <path d="M42 68 Q50 75 58 68" stroke="#000" strokeWidth="2.5" fill="none" />
    
    {/* Hands */}
    <g className="animate-[waveLeft_3s_infinite_ease-in-out] origin-[30%_70%]">
      <rect x="18" y="95" width="10" height="25" rx="5" fill="#ffdbac" />
    </g>
    <g className="animate-[waveRight_3s_infinite_ease-in-out] origin-[70%_70%]">
      <rect x="72" y="95" width="10" height="25" rx="5" fill="#ffdbac" />
    </g>

    <rect x="30" y="85" width="40" height="25" rx="5" fill="#ffffff" />
    <path d="M30 110 L20 140 L80 140 L70 110 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="1" />
    <rect x="30" y="145" width="18" height="12" rx="6" fill="#1e293b" />
    <rect x="52" y="145" width="18" height="12" rx="6" fill="#1e293b" />
  </svg>
);

export const REWARDS = ["🍎", "⭐", "🍦", "🎈", "🍭", "🚗", "🧸", "🎨", "🚀", "👑"];
