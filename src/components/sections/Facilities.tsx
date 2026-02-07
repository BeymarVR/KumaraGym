'use client';

import { motion } from 'framer-motion';
import { FaDumbbell, FaRunning, FaBiking, FaFire, FaUsers, FaLock } from 'react-icons/fa';
import Card from '../ui/Card';
import { facilities } from '@/lib/data';

const iconMap: { [key: string]: any } = {
  weights: FaDumbbell,
  cardio: FaRunning,
  crossfit: FaFire,
  spinning: FaBiking,
  functional: FaUsers,
  locker: FaLock,
};

export default function Facilities() {
  return (
    <section id="facilities" className="py-20 md:py-32 bg-kumara-black relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-kumara-green/20 text-kumara-green px-4 py-2 rounded-full text-sm font-semibold mb-6">
            INSTALACIONES
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            EQUIPAMIENTO DE
            <span className="block text-kumara-green">CLASE MUNDIAL</span>
          </h2>
          
          <p className="text-kumara-gray-light text-lg max-w-2xl mx-auto">
            Descubre nuestras áreas especializadas diseñadas para ofrecerte la mejor experiencia de entrenamiento
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => {
            const Icon = iconMap[facility.image];
            return (
              <Card key={facility.id} delay={index * 0.1}>
                <div className="p-8 text-center group">
                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-kumara-green to-kumara-blue rounded-full flex items-center justify-center"
                  >
                    <Icon className="text-white text-3xl" />
                  </motion.div>

                  {/* Facility Name */}
                  <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-kumara-green transition-colors">
                    {facility.name}
                  </h3>

                  {/* Description */}
                  <p className="text-kumara-gray-light">
                    {facility.description}
                  </p>

                  {/* Hover Effect Bar */}
                  <div className="mt-6 h-1 bg-kumara-gray/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-kumara-green"
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-kumara-gray-light mb-6 text-lg">
            ¿Quieres conocer nuestras instalaciones en persona?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-kumara-green text-white px-8 py-4 rounded-lg font-display font-semibold uppercase tracking-wide hover:bg-[#0d8c24] transition-colors"
          >
            Agenda tu Tour Gratis
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
