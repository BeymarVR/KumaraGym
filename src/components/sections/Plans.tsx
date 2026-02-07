'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaStar, FaCrown, FaRocket } from 'react-icons/fa';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { plans } from '@/lib/data';

const planIcons = {
  1: FaRocket,
  2: FaStar,
  3: FaCrown,
};

export default function Plans() {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  return (
    <section id="plans" className="py-20 md:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-kumara-green/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <div className="inline-block glass-effect text-kumara-green px-6 py-3 rounded-full text-sm font-semibold mb-6 border border-kumara-green/30">
            💰 PLANES Y PRECIOS
          </div>
          
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            ELIGE TU PLAN
            <span className="block gradient-text mt-2">PERFECTO</span>
          </h2>
          
          <p className="text-kumara-gray-light text-lg md:text-xl max-w-2xl mx-auto">
            Encuentra el plan que se adapte a tus objetivos y presupuesto. Todos incluyen acceso a instalaciones de primer nivel
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = planIcons[plan.id as keyof typeof planIcons];
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onHoverStart={() => setHoveredPlan(plan.id)}
                onHoverEnd={() => setHoveredPlan(null)}
                className="relative"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Popular Badge */}
                <AnimatePresence>
                  {plan.popular && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    >
                      <div className="bg-gradient-to-r from-kumara-green to-kumara-blue text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg">
                        <FaStar className="animate-spin" style={{ animationDuration: '3s' }} />
                        <span>MÁS POPULAR</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Card Container */}
                <div
                  className={`relative h-full rounded-2xl overflow-hidden transition-all duration-500 ${
                    plan.popular 
                      ? 'border-2 border-kumara-green shadow-2xl shadow-kumara-green/20' 
                      : 'border border-kumara-gray/30'
                  } ${
                    hoveredPlan === plan.id ? 'scale-105' : ''
                  }`}
                >
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-kumara-green/5 to-kumara-blue/5 transition-opacity duration-500 ${
                    hoveredPlan === plan.id ? 'opacity-100' : 'opacity-0'
                  }`}></div>

                  <div className="glass-effect p-8 h-full relative z-10">
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                      <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
                        plan.popular 
                          ? 'bg-gradient-to-br from-kumara-green to-kumara-blue' 
                          : 'bg-kumara-gray/20'
                      } transition-all duration-300`}>
                        <Icon className="text-3xl text-white" />
                      </div>
                    </div>

                    {/* Plan Name */}
                    <h3 className="font-display text-3xl font-bold mb-2 text-center">
                      {plan.name}
                    </h3>

                    {/* Plan Description */}
                    <p className="text-kumara-gray-light text-sm text-center mb-6">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="text-center mb-8">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-kumara-gray-light text-2xl font-semibold">
                          {plan.currency}
                        </span>
                        <motion.span 
                          className="font-display text-6xl font-bold gradient-text"
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {plan.price}
                        </motion.span>
                        <span className="text-kumara-gray-light ml-2">
                          /{plan.period}
                        </span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-kumara-green/50 to-transparent mb-6"></div>

                    {/* Features List */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className="flex items-start gap-3 group"
                        >
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-kumara-green/20 flex items-center justify-center mt-0.5 group-hover:bg-kumara-green/40 transition-colors">
                            <FaCheck className="text-kumara-green text-xs" />
                          </div>
                          <span className="text-kumara-gray-light text-sm leading-relaxed group-hover:text-white transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Button
                      variant={plan.popular ? 'primary' : 'outline'}
                      size="lg"
                      href="#contact"
                      className="w-full group relative overflow-hidden"
                    >
                      <span className="relative z-10">Elegir Plan</span>
                      {plan.popular && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                      )}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div className="glass-effect inline-block px-8 py-4 rounded-full border border-kumara-green/30">
            <p className="text-kumara-gray-light flex items-center gap-3 flex-wrap justify-center">
              <span className="flex items-center gap-2">
                💳 Todas las formas de pago
              </span>
              <span className="text-kumara-green">•</span>
              <span className="flex items-center gap-2">
                🎁 Primera clase gratis
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}