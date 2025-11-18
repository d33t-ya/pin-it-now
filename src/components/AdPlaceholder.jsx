import React from "react";
import { motion } from "framer-motion";

export default function AdPlaceholder({ variant = "card", className = "" }) {
  const variants = {
    card: "h-[280px]",
    banner: "h-[120px]",
    sidebar: "h-[250px]",
    horizontal: "h-[90px]"
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        ${variants[variant]}
        ${className}
        clay-card
        rounded-3xl
        border-2 border-dashed border-purple-300 dark:border-purple-700
        flex flex-col items-center justify-center
        bg-gradient-to-br from-purple-50/50 to-pink-50/50
        dark:from-purple-900/20 dark:to-pink-900/20
        backdrop-blur-sm
      `}
    >
      <div className="text-center px-4">
        <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 opacity-30 flex items-center justify-center">
          <span className="text-2xl">📢</span>
        </div>
        <p className="text-sm font-medium text-purple-600 dark:text-purple-400 italic">
          Sponsored Content
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Ad Space
        </p>
      </div>
    </motion.div>
  );
}