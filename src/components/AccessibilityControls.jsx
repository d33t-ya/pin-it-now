import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AccessibilityControls() {
  const [animationsPaused, setAnimationsPaused] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAnimationsPaused(true);
      document.documentElement.style.setProperty('--animation-play-state', 'paused');
    }
  }, []);

  const toggleAnimations = () => {
    setAnimationsPaused(!animationsPaused);
    if (!animationsPaused) {
      document.documentElement.style.setProperty('--animation-play-state', 'paused');
    } else {
      document.documentElement.style.setProperty('--animation-play-state', 'running');
    }
  };

  return (
    <motion.div
      className="fixed bottom-24 md:bottom-8 right-4 z-50"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2 }}>

      <Button
        onClick={toggleAnimations}
        size="icon" className="bg-zinc-950 text-white text-sm font-medium rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-primary/90 clay-button w-12 h-12 shadow-lg"

        title={animationsPaused ? "Resume animations" : "Pause animations"}>

        <AnimatePresence mode="wait">
          {animationsPaused ?
          <motion.div
            key="play"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}>

              <Play className="w-5 h-5" />
            </motion.div> :

          <motion.div
            key="pause"
            initial={{ opacity: 0, rotate: 90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: -90 }}>

              <Pause className="w-5 h-5" />
            </motion.div>
          }
        </AnimatePresence>
      </Button>
    </motion.div>);

}