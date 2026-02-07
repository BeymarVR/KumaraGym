'use client';

import { motion } from 'framer-motion';
import { FaClock, FaCalendarAlt } from 'react-icons/fa';
import Card from '../ui/Card';
import { schedule } from '@/lib/data';

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 md:py-32 bg-kumara-black">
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
            HORARIOS
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            ABIERTO CUANDO
            <span className="block text-kumara-green">TÚ NOS NECESITES</span>
          </h2>
          
          <p className="text-kumara-gray-light text-lg max-w-2xl mx-auto">
            Horarios flexibles que se adaptan a tu estilo de vida. Entrena cuando mejor te convenga
          </p>
        </motion.div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {schedule.map((day, index) => (
            <Card key={index} delay={index * 0.1}>
              <div className="p-8">
                {/* Day */}
                <div className="flex items-center justify-center mb-6">
                  <FaCalendarAlt className="text-kumara-green text-2xl mr-3" />
                  <h3 className="font-display text-2xl font-bold">
                    {day.day}
                  </h3>
                </div>

                {/* Hours */}
                <div className="bg-kumara-green/10 rounded-lg p-4 mb-6 text-center">
                  <div className="flex items-center justify-center text-kumara-green mb-2">
                    <FaClock className="mr-2" />
                    <span className="font-semibold">Horario General</span>
                  </div>
                  <p className="text-xl font-display font-bold">
                    {day.hours}
                  </p>
                </div>

                {/* Classes */}
                <div>
                  <h4 className="font-semibold text-kumara-gray-light mb-4 text-center">
                    Clases Grupales
                  </h4>
                  <div className="space-y-3">
                    {day.classes.map((classItem, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="flex justify-between items-center py-2 border-b border-kumara-gray/20"
                      >
                        <span className="text-kumara-gray-light font-medium">
                          {classItem.name}
                        </span>
                        <span className="text-kumara-green text-sm">
                          {classItem.time}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12 bg-kumara-gray/10 backdrop-blur-sm border border-kumara-gray/30 rounded-lg p-8 max-w-3xl mx-auto"
        >
          <h3 className="font-display text-2xl font-bold mb-4">
            ¿Necesitas un horario especial?
          </h3>
          <p className="text-kumara-gray-light mb-6">
            Los miembros VIP tienen acceso 24/7 con tarjeta digital. Consulta por entrenamientos personalizados en horarios exclusivos.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-kumara-green text-white px-8 py-3 rounded-lg font-display font-semibold uppercase tracking-wide hover:bg-[#0d8c24] transition-colors"
          >
            Contactar
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
