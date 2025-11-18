import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, MapPin, Calendar, Users, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlowButton from "../components/GlowButton";
import AnimatedFigure from "../components/AnimatedFigure";
import GradientBackground from "../components/GradientBackground";
import FloatingPins from "../components/FloatingPins";
import AdPlaceholder from "../components/AdPlaceholder";
import AccessibilityControls from "../components/AccessibilityControls";

export default function Landing() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();

  // Parallax and scroll effects
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const figureY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      <style>{`
        :root {
          --animation-play-state: running;
        }
        * {
          animation-play-state: var(--animation-play-state) !important;
        }
      `}</style>

      {/* Gradient Background */}
      <GradientBackground />
      
      {/* Accessibility Controls */}
      <AccessibilityControls />

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Floating Pins Background */}
        <FloatingPins count={15} />

        {/* Animated Figures in Hero - with parallax */}
        <motion.div
          style={{ y: figureY }}
          className="absolute top-1/4 left-10 w-20 h-28 hidden lg:block">

          <AnimatedFigure type="wave" className="w-full h-full" />
        </motion.div>
        
        <motion.div
          style={{ y: figureY }}
          className="absolute top-1/3 right-16 w-28 h-36 hidden lg:block">

          <AnimatedFigure type="cheer" className="w-full h-full" />
        </motion.div>

        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 0.5], [0, 150]) }}
          className="absolute bottom-1/4 left-1/4 w-16 h-24 hidden xl:block">

          <AnimatedFigure type="dance" className="w-full h-full" />
        </motion.div>

        {/* Main Hero Content */}
        <motion.div
          className="text-center z-10 max-w-4xl relative"
          style={{
            y: titleY,
            opacity: titleOpacity,
            x: mousePosition.x
          }}>

          {/* Sparkle Icon */}
          <motion.div
            className="inline-block mb-6 relative"
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}>

            <motion.div
              className="absolute inset-0 blur-xl opacity-60"
              animate={{
                background: [
                "radial-gradient(circle, rgba(17, 119, 182, 0.6) 0%, transparent 70%)",
                "radial-gradient(circle, rgba(26, 65, 97, 0.6) 0%, transparent 70%)",
                "radial-gradient(circle, rgba(19, 71, 102, 0.6) 0%, transparent 70%)",
                "radial-gradient(circle, rgba(17, 119, 182, 0.6) 0%, transparent 70%)"]

              }}
              transition={{ duration: 4, repeat: Infinity }} />

            <Sparkles className="w-20 h-20 mx-auto text-[#1177b6] dark:text-[#fff3d2] relative z-10" />
          </motion.div>

          {/* Animated Title with Gradient */}
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}>

            <motion.span className="bg-clip-text text-transparent inline-block"

            animate={{
            backgroundImage: [
            "linear-gradient(135deg, #1177b6 0%, #134766 50%, #1a4161 100%)",
            "linear-gradient(135deg, #1a4161 0%, #1177b6 50%, #134766 100%)",
            "linear-gradient(135deg, #134766 0%, #1a4161 50%, #1177b6 100%)",
            "linear-gradient(135deg, #1177b6 0%, #134766 50%, #1a4161 100%)"]

            }}
            transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
            }}
            style={{
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            backgroundSize: "200% 200%"
            }}>PIN IT NOW


            </motion.span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-10 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}>

            See what's happening now — and around you.
          </motion.p>

          {/* CTA Buttons with Glow Effect */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}>

            <Link to={createPageUrl("Discover")}>
              <GlowButton className="bg-slate-100 text-[#1177b6] px-10 py-7 text-lg font-medium rounded-3xl clay-button glossy inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow hover:bg-primary/90 h-9 relative group">
                Start Discovering
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </GlowButton>
            </Link>
            <Link to={createPageUrl("PostEvent")}>
              <GlowButton
                variant="outline" className="bg-[#1177b6] text-slate-50 px-10 py-7 text-lg font-medium rounded-3xl clay-button glossy inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 relative border-2 border-[#fff3d2]/50 dark:border-[#fff3d2]/30 dark:bg-slate-900/50 backdrop-blur-sm hover:bg-[#1a4161]/10 dark:hover:bg-[#1a4161]/30">


                Post an Event
              </GlowButton>
            </Link>
          </motion.div>
        </motion.div>

        {/* Animated Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
          animate={{
            y: [0, 15, 0],
            opacity: [1, 0.5, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0])
          }}>

          <div className="w-8 h-12 rounded-full border-3 border-[#1177b6] dark:border-[#134766] flex items-start justify-center p-2 backdrop-blur-sm bg-white/20 dark:bg-slate-900/20">
          <motion.div
            className="w-2 h-2 rounded-full bg-[#1177b6]"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }} />

          </div>
        </motion.div>
      </section>

      {/* Ad Placeholder - Banner */}
      <motion.div
        className="max-w-6xl mx-auto px-4 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}>

        <AdPlaceholder variant="banner" />
      </motion.div>

      {/* Features Section with Parallax */}
      <section className="py-24 px-4 relative">
        {/* Dancing figure between sections */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0.2, 0.5], [-50, 50]) }}
          className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-24 h-32 hidden md:block pointer-events-none">

          <AnimatedFigure type="dance" className="w-full h-full" />
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-center mb-20 text-gray-800 dark:text-gray-200"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>

            <motion.span
              className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#1177b6] via-[#134766] to-[#1a4161]"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}>

              Discover Local Events in Real-Time
            </motion.span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
            {
              icon: MapPin,
              title: "Interactive Map",
              description: "See events clustered on a beautiful map. Find what's happening right around you.",
              color: "from-purple-400 to-pink-400",
              delay: 0
            },
            {
              icon: Calendar,
              title: "Real-Time Updates",
              description: "Events appear instantly. Never miss out on last-minute pop-ups and gatherings.",
              color: "from-blue-400 to-purple-400",
              delay: 0.2
            },
            {
              icon: Users,
              title: "Community Driven",
              description: "Anyone can post events. From garage sales to concerts, it's all here.",
              color: "from-pink-400 to-blue-400",
              delay: 0.4
            }].
            map((feature, index) =>
            <motion.div
              key={index}
              className="clay-card rounded-3xl p-8 text-center group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay, duration: 0.6 }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}>

                <motion.div className="bg-[#1177b6] mb-6 mx-auto rounded-2xl w-20 h-20 from-purple-400 to-pink-400 flex items-center justify-center clay-button relative overflow-hidden"

              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}>

                  <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                  style={{ opacity: 0.3 }} />

                  <feature.icon className="w-10 h-10 text-white relative z-10" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Side Ad Placeholder */}
      <motion.div
        className="max-w-6xl mx-auto px-4 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}>

        <AdPlaceholder variant="sidebar" />
      </motion.div>

      {/* CTA Section */}
      <section className="py-24 px-4 relative mb-20">
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0.6, 1], [-30, 30]) }}
          className="absolute top-10 right-20 w-24 h-32 hidden xl:block pointer-events-none">

          <AnimatedFigure type="wave" className="w-full h-full" />
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto clay-card rounded-3xl p-16 text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}>

          {/* Animated background glow */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              background: [
              "radial-gradient(circle at 30% 50%, rgba(17, 119, 182, 0.4) 0%, transparent 70%)",
              "radial-gradient(circle at 70% 50%, rgba(26, 65, 97, 0.4) 0%, transparent 70%)",
              "radial-gradient(circle at 30% 50%, rgba(17, 119, 182, 0.4) 0%, transparent 70%)"]

            }}
            transition={{ duration: 8, repeat: Infinity }} />

          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 dark:text-gray-200 relative z-10">
            Ready to Explore?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 relative z-10">
            Join thousands discovering amazing local events every day.
          </p>
          <Link to={createPageUrl("Discover")}>
            <GlowButton className="bg-[#1177b6] text-slate-100 px-14 py-8 text-xl font-medium rounded-3xl clay-button glossy inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow hover:bg-primary/90 h-9 group relative z-10">
              Get Started
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-3 transition-transform" />
            </GlowButton>
          </Link>
        </motion.div>
      </section>

      {/* Footer Ad Banner */}
      <motion.div
        className="max-w-7xl mx-auto px-4 pb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}>

        <AdPlaceholder variant="banner" />
      </motion.div>
    </div>);

}