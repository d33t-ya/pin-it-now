import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function AnimatedFigure({ type = "wave", className = "" }) {
  const animations = {
    wave: {
      animate: {
        rotate: [0, 10, -10, 10, 0],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    dance: {
      animate: {
        y: [0, -10, 0],
        rotate: [0, 5, -5, 0],
      },
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    point: {
      animate: {
        x: [0, 5, 0],
        y: [0, -3, 0],
      },
      transition: {
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    cheer: {
      animate: {
        scale: [1, 1.05, 1],
        y: [0, -5, 0],
      },
      transition: {
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    mom: {
      animate: {
        y: [0, -8, 0],
        rotate: [0, 3, -3, 0],
      },
      transition: {
        duration: 2.2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    dad: {
      animate: {
        rotate: [0, 8, -8, 0],
        scale: [1, 1.03, 1],
      },
      transition: {
        duration: 2.4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    child: {
      animate: {
        y: [0, -15, 0],
        rotate: [0, 10, -10, 0],
      },
      transition: {
        duration: 1.2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const figures = {
    wave: (
      <svg viewBox="0 0 100 150" className="w-full h-full">
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B7FD6" />
            <stop offset="100%" stopColor="#A8E6CF" />
          </linearGradient>
        </defs>
        {/* Head */}
        <circle cx="50" cy="25" r="15" fill="url(#gradient1)" opacity="0.9" />
        {/* Body */}
        <rect x="40" y="40" width="20" height="40" rx="10" fill="url(#gradient1)" opacity="0.9" />
        {/* Legs */}
        <rect x="42" y="80" width="6" height="35" rx="3" fill="url(#gradient1)" opacity="0.9" />
        <rect x="52" y="80" width="6" height="35" rx="3" fill="url(#gradient1)" opacity="0.9" />
        {/* Arms */}
        <motion.rect
          x="30"
          y="45"
          width="6"
          height="25"
          rx="3"
          fill="url(#gradient1)"
          opacity="0.9"
          style={{ transformOrigin: "33px 47px" }}
          animate={{ rotate: [0, -30, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <rect x="64" y="45" width="6" height="25" rx="3" fill="url(#gradient1)" opacity="0.9" />
      </svg>
    ),
    dance: (
      <svg viewBox="0 0 100 150" className="w-full h-full">
        <defs>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A8D8EA" />
            <stop offset="100%" stopColor="#FFB5C2" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="25" r="15" fill="url(#gradient2)" opacity="0.9" />
        <rect x="40" y="40" width="20" height="40" rx="10" fill="url(#gradient2)" opacity="0.9" />
        <motion.rect
          x="42"
          y="80"
          width="6"
          height="35"
          rx="3"
          fill="url(#gradient2)"
          opacity="0.9"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ transformOrigin: "45px 82px" }}
        />
        <motion.rect
          x="52"
          y="80"
          width="6"
          height="35"
          rx="3"
          fill="url(#gradient2)"
          opacity="0.9"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ transformOrigin: "55px 82px" }}
        />
        <motion.rect
          x="30"
          y="45"
          width="6"
          height="25"
          rx="3"
          fill="url(#gradient2)"
          opacity="0.9"
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ transformOrigin: "33px 47px" }}
        />
        <motion.rect
          x="64"
          y="45"
          width="6"
          height="25"
          rx="3"
          fill="url(#gradient2)"
          opacity="0.9"
          animate={{ rotate: [0, -20, 20, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ transformOrigin: "67px 47px" }}
        />
      </svg>
    ),
    cheer: (
      <svg viewBox="0 0 120 150" className="w-full h-full">
        <defs>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD4B5" />
            <stop offset="100%" stopColor="#8B7FD6" />
          </linearGradient>
        </defs>
        {/* Two figures */}
        <g>
          <circle cx="40" cy="25" r="12" fill="url(#gradient3)" opacity="0.9" />
          <rect x="32" y="37" width="16" height="35" rx="8" fill="url(#gradient3)" opacity="0.9" />
          <rect x="34" y="72" width="5" height="30" rx="2.5" fill="url(#gradient3)" opacity="0.9" />
          <rect x="41" y="72" width="5" height="30" rx="2.5" fill="url(#gradient3)" opacity="0.9" />
          <motion.rect
            x="23"
            y="40"
            width="5"
            height="20"
            rx="2.5"
            fill="url(#gradient3)"
            opacity="0.9"
            animate={{ rotate: [0, -40, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ transformOrigin: "25.5px 42px" }}
          />
          <motion.rect
            x="52"
            y="40"
            width="5"
            height="20"
            rx="2.5"
            fill="url(#gradient3)"
            opacity="0.9"
            animate={{ rotate: [0, 40, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ transformOrigin: "54.5px 42px" }}
          />
        </g>
        <g transform="translate(35, 0)">
          <circle cx="40" cy="25" r="12" fill="url(#gradient3)" opacity="0.8" />
          <rect x="32" y="37" width="16" height="35" rx="8" fill="url(#gradient3)" opacity="0.8" />
          <rect x="34" y="72" width="5" height="30" rx="2.5" fill="url(#gradient3)" opacity="0.8" />
          <rect x="41" y="72" width="5" height="30" rx="2.5" fill="url(#gradient3)" opacity="0.8" />
          <motion.rect
            x="23"
            y="40"
            width="5"
            height="20"
            rx="2.5"
            fill="url(#gradient3)"
            opacity="0.8"
            animate={{ rotate: [0, 40, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
            style={{ transformOrigin: "25.5px 42px" }}
          />
          <motion.rect
            x="52"
            y="40"
            width="5"
            height="20"
            rx="2.5"
            fill="url(#gradient3)"
            opacity="0.8"
            animate={{ rotate: [0, -40, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
            style={{ transformOrigin: "54.5px 42px" }}
          />
        </g>
      </svg>
    ),
    mom: (
      <svg viewBox="0 0 100 160" className="w-full h-full">
        <defs>
          <linearGradient id="gradient-mom" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB5C2" />
            <stop offset="100%" stopColor="#A8D8EA" />
          </linearGradient>
        </defs>
        {/* Head with hair */}
        <ellipse cx="50" cy="22" rx="16" ry="18" fill="url(#gradient-mom)" opacity="0.9" />
        <path d="M 34 20 Q 34 10 50 8 Q 66 10 66 20" fill="url(#gradient-mom)" opacity="0.85" />
        {/* Body - dress shape */}
        <path d="M 38 40 L 32 80 L 68 80 L 62 40 Z" fill="url(#gradient-mom)" opacity="0.9" rx="5" />
        {/* Legs */}
        <rect x="40" y="80" width="7" height="35" rx="3.5" fill="url(#gradient-mom)" opacity="0.9" />
        <rect x="53" y="80" width="7" height="35" rx="3.5" fill="url(#gradient-mom)" opacity="0.9" />
        {/* Arms */}
        <motion.rect
          x="24"
          y="45"
          width="6"
          height="28"
          rx="3"
          fill="url(#gradient-mom)"
          opacity="0.9"
          animate={{ rotate: [0, -15, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: "27px 47px" }}
        />
        <rect x="70" y="45" width="6" height="28" rx="3" fill="url(#gradient-mom)" opacity="0.9" />
      </svg>
    ),
    dad: (
      <svg viewBox="0 0 100 160" className="w-full h-full">
        <defs>
          <linearGradient id="gradient-dad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C4DFF" />
            <stop offset="100%" stopColor="#46D4B7" />
          </linearGradient>
        </defs>
        {/* Head */}
        <circle cx="50" cy="24" r="17" fill="url(#gradient-dad)" opacity="0.9" />
        {/* Hair */}
        <rect x="42" y="10" width="16" height="8" rx="4" fill="url(#gradient-dad)" opacity="0.85" />
        {/* Body - broader shoulders */}
        <rect x="36" y="41" width="28" height="45" rx="12" fill="url(#gradient-dad)" opacity="0.9" />
        {/* Legs */}
        <rect x="40" y="86" width="8" height="38" rx="4" fill="url(#gradient-dad)" opacity="0.9" />
        <rect x="52" y="86" width="8" height="38" rx="4" fill="url(#gradient-dad)" opacity="0.9" />
        {/* Arms */}
        <motion.rect
          x="25"
          y="46"
          width="7"
          height="30"
          rx="3.5"
          fill="url(#gradient-dad)"
          opacity="0.9"
          animate={{ rotate: [0, 25, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          style={{ transformOrigin: "28.5px 48px" }}
        />
        <rect x="68" y="46" width="7" height="30" rx="3.5" fill="url(#gradient-dad)" opacity="0.9" />
      </svg>
    ),
    child: (
      <svg viewBox="0 0 80 130" className="w-full h-full">
        <defs>
          <linearGradient id="gradient-child" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD4B5" />
            <stop offset="100%" stopColor="#A8E6CF" />
          </linearGradient>
        </defs>
        {/* Head - larger proportionally */}
        <circle cx="40" cy="20" r="14" fill="url(#gradient-child)" opacity="0.9" />
        {/* Body - smaller */}
        <rect x="32" y="34" width="16" height="28" rx="8" fill="url(#gradient-child)" opacity="0.9" />
        {/* Legs - shorter */}
        <rect x="34" y="62" width="5" height="22" rx="2.5" fill="url(#gradient-child)" opacity="0.9" />
        <rect x="41" y="62" width="5" height="22" rx="2.5" fill="url(#gradient-child)" opacity="0.9" />
        {/* Arms - animated playfully */}
        <motion.rect
          x="24"
          y="38"
          width="4"
          height="18"
          rx="2"
          fill="url(#gradient-child)"
          opacity="0.9"
          animate={{ rotate: [0, -35, 35, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{ transformOrigin: "26px 40px" }}
        />
        <motion.rect
          x="52"
          y="38"
          width="4"
          height="18"
          rx="2"
          fill="url(#gradient-child)"
          opacity="0.9"
          animate={{ rotate: [0, 35, -35, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
          style={{ transformOrigin: "54px 40px" }}
        />
      </svg>
    )
  };

  return (
    <motion.div
      className={`${className} opacity-30 dark:opacity-20`}
      {...animations[type]}
    >
      {figures[type]}
    </motion.div>
  );
}