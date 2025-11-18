import React from "react";
import { motion } from "framer-motion";
import { MapPin, Sparkles, Star, Heart } from "lucide-react";

const icons = [MapPin, Sparkles, Star, Heart];

export default function FloatingPins({ count = 12 }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => {
        const Icon = icons[i % icons.length];
        const size = Math.random() * 16 + 12;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut"
            }}
          >
            <Icon 
              className="text-purple-400/40 dark:text-purple-600/30" 
              style={{ width: size, height: size }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}