import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function GradientBackground() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  return (
    <>
      {/* Animated Gradient Background */}
      <motion.div
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        style={{ y: backgroundY }}
      >
        {/* Main gradient layers with animation */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          style={{ backgroundSize: "200% 200%" }}
        />
        
        {/* Flowing aurora effect */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(139, 127, 214, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(168, 230, 207, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 80%, rgba(255, 181, 194, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(139, 127, 214, 0.3) 0%, transparent 50%)",
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${300 + i * 100}px`,
              height: `${300 + i * 100}px`,
              background: [
                "radial-gradient(circle, rgba(139, 127, 214, 0.2) 0%, transparent 70%)",
                "radial-gradient(circle, rgba(168, 230, 207, 0.2) 0%, transparent 70%)",
                "radial-gradient(circle, rgba(168, 216, 234, 0.2) 0%, transparent 70%)"
              ][i],
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2
            }}
          />
        ))}
      </motion.div>

      {/* Animated grid pattern */}
      <motion.div 
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.02] dark:opacity-[0.05]"
        style={{ y: backgroundY }}
      >
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 127, 214, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 127, 214, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </motion.div>
    </>
  );
}