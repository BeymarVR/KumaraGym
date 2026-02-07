'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaDumbbell, FaTrophy, FaFire, FaBolt } from 'react-icons/fa';
import Button from '../ui/Button';
import { stats } from '@/lib/data';
import { gsap } from 'gsap';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    // GSAP animations for floating shapes
    const shapes = document.querySelectorAll('.floating-shape');
    shapes.forEach((shape, index) => {
      gsap.to(shape, {
        y: "random(-30, 30)",
        x: "random(-20, 20)",
        rotation: "random(-15, 15)",
        duration: "random(3, 6)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.2
      });
    });
  }, []);

  useEffect(() => {
  gsap.to(".hero-content", {
    y: 120,
    scrollTrigger: {
      trigger: ".hero-content",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
}, []);


  return (
    <section 
    ref={heroRef}
    id="hero" 
    className="relative min-h-screen flex items-center justify-center overflow-hidden "
    style={{
  backgroundImage:
    "url(https://images.unsplash.com/photo-1599058917212-d750089bc07e)",
  backgroundSize: "cover",
  backgroundPosition: "center",
}}
>
   <div className="absolute bg-black/20 "></div>
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10 ">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(17, 174, 46, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(17, 174, 46, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-kumara-black via-kumara-black/40 to-kumara-green/10"></div>

      {/* Floating Shapes */}
      <motion.div
        className="floating-shape absolute top-20 left-10 w-32 h-32 bg-kumara-green/10 rounded-full blur-3xl "
        style={{ y, opacity }}
      />
      <motion.div
        className="floating-shape absolute top-40 right-20 w-40 h-40 bg-kumara-blue/10 rounded-full blur-3xl"
        style={{ y, opacity }}
      />
      <motion.div
        className="floating-shape absolute bottom-20 left-1/4 w-48 h-48 bg-kumara-green/5 rounded-full blur-3xl"
        style={{ y, opacity }}
      />

      {/* Content */}
      <motion.div 
        className="container mx-auto px-4 relative z-10 "
        style={{ y, opacity }}
      >
        <div className="text-center max-w-5xl mx-auto ">
          {/* Badge with icon */}
           <motion.div
            // initial={{ opacity: 0, y: 20 }}
            // animate={{ opacity: 1, y: 0 }}
            // transition={{ duration: 0.6 }}
            className="mb-20"
            // data-aos="fade-down"
          >
            {/* <FaTrophy className="text-kumara-green text-xl" />
            <span className="text-kumara-green font-semibold text-lg ">El Mejor Gimnasio de La Paz</span>
           */}
          </motion.div>

          {/* Main Heading with gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            TRANSFORMA TU
            <span className="block gradient-text text-glow mt-2">
              CUERPO Y MENTE
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-kumara-gray-light mb-12 max-w-3xl mx-auto leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Entrena con los <span className="text-kumara-green font-semibold">mejores equipos</span>, instructores certificados y una comunidad que te impulsa a alcanzar tus metas
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <Button variant="primary" size="lg" href="#plans" className="group">
              <FaFire className="inline mr-2 group-hover:animate-bounce" />
              Ver Planes
            </Button>
            <Button variant="outline" size="lg" href="#contact" className="group">
              <FaBolt className="inline mr-2 group-hover:animate-pulse" />
              Contáctanos
            </Button>
          </motion.div>

          {/* Stats Grid with enhanced design */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
                data-aos="zoom-in"
                data-aos-delay={100 + index * 100}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-kumara-green/20 to-kumara-blue/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Card */}
                <div className="relative glass-effect rounded-xl p-6 border border-kumara-gray/30 group-hover:border-kumara-green/50 transition-all duration-300">
                  <div className="font-display text-4xl md:text-5xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-kumara-gray-light font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-kumara-green text-xs uppercase tracking-wider font-semibold">Scroll</span>
          <div className="w-6 h-10 border-2 border-kumara-green rounded-full flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-2.5 bg-kumara-green rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-10 w-2 h-2 bg-kumara-green rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 left-10 w-3 h-3 bg-kumara-blue rounded-full animate-pulse delay-75"></div>
      <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-kumara-green rounded-full animate-pulse delay-150"></div>
    </section>
  );
}