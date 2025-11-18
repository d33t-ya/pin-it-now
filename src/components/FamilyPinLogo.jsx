import React from "react";

export default function FamilyPinLogo({ className = "w-16 h-16" }) {
  return (
    <svg 
      viewBox="0 0 100 120" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pin Shape */}
      <path
        d="M50 5 C 28 5, 10 23, 10 45 C 10 60, 20 70, 50 110 C 80 70, 90 60, 90 45 C 90 23, 72 5, 50 5 Z"
        className="fill-[#1a4161] dark:fill-[#fff3d2]"
        stroke="#134766"
        strokeWidth="2"
      />
      
      {/* House Background */}
      <g>
        {/* Roof */}
        <path
          d="M 50 25 L 35 35 L 35 38 L 65 38 L 65 35 Z"
          className="fill-[#fff3d2] dark:fill-[#1a4161]"
        />
        
        {/* House body */}
        <rect
          x="37"
          y="38"
          width="26"
          height="18"
          className="fill-[#fff3d2] dark:fill-[#1a4161]"
        />
        
        {/* Door */}
        <rect
          x="47"
          y="48"
          width="6"
          height="8"
          className="fill-[#134766] dark:fill-[#fff3d2]"
        />
        
        {/* Window */}
        <rect
          x="40"
          y="42"
          width="4"
          height="4"
          className="fill-[#1177b6] dark:fill-[#134766]"
        />
        <rect
          x="56"
          y="42"
          width="4"
          height="4"
          className="fill-[#1177b6] dark:fill-[#134766]"
        />
      </g>
      
      {/* Family Silhouettes */}
      <g>
        {/* Parent 1 (left adult) */}
        <circle cx="40" cy="62" r="3" className="fill-[#fff3d2] dark:fill-[#1a4161]" />
        <path
          d="M 40 65 L 38 70 L 42 70 Z M 38 70 L 37 75 M 42 70 L 43 75"
          className="stroke-[#fff3d2] dark:stroke-[#1a4161]"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Parent 2 (right adult) */}
        <circle cx="60" cy="62" r="3" className="fill-[#fff3d2] dark:fill-[#1a4161]" />
        <path
          d="M 60 65 L 58 70 L 62 70 Z M 58 70 L 57 75 M 62 70 L 63 75"
          className="stroke-[#fff3d2] dark:stroke-[#1a4161]"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Child 1 (left kid) */}
        <circle cx="44" cy="68" r="2" className="fill-[#1177b6] dark:fill-[#134766]" />
        <path
          d="M 44 70 L 42 74 L 46 74 Z M 42 74 L 41 77 M 46 74 L 47 77"
          className="stroke-[#1177b6] dark:stroke-[#134766]"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Child 2 (right kid) */}
        <circle cx="56" cy="68" r="2" className="fill-[#1177b6] dark:fill-[#134766]" />
        <path
          d="M 56 70 L 54 74 L 58 74 Z M 54 74 L 53 77 M 58 74 L 59 77"
          className="stroke-[#1177b6] dark:stroke-[#134766]"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Baby (center) */}
        <circle cx="50" cy="72" r="1.5" className="fill-[#fff3d2] dark:fill-[#1a4161]" />
        <path
          d="M 50 73.5 L 48.5 76 L 51.5 76 Z"
          className="fill-[#fff3d2] dark:fill-[#1a4161]"
        />
      </g>
    </svg>
  );
}