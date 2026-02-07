'use client';

import { motion } from 'framer-motion';
import { FaCheckCircle, FaHeart, FaMedal, FaShieldAlt } from 'react-icons/fa';

const values = [
  {
    icon: FaMedal,
    title: 'Excelencia',
    description: 'Equipos de última generación y entrenadores certificados',
  },
  {
    icon: FaHeart,
    title: 'Pasión',
    description: 'Amamos lo que hacemos y te ayudamos a amar el fitness',
  },
  {
    icon: FaShieldAlt,
    title: 'Seguridad',
    description: 'Protocolos de higiene y seguridad de primer nivel',
  },
  {
    icon: FaCheckCircle,
    title: 'Resultados',
    description: 'Metodología comprobada que garantiza tu transformación',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-kumara-green/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-kumara-blue/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-kumara-green/20 text-kumara-green px-4 py-2 rounded-full text-sm font-semibold mb-6">
              SOBRE NOSOTROS
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              MÁS QUE UN GYM,
              <span className="block text-kumara-green">TU SEGUNDA CASA</span>
            </h2>
            
            <p className="text-kumara-gray-light text-lg mb-6 leading-relaxed">
              Desde 2012, K'umara Fitness Gym ha sido el lugar donde miles de personas han transformado 
              sus vidas. No solo ofrecemos equipos y espacio, creamos una comunidad comprometida con la 
              salud y el bienestar.
            </p>
            
            <p className="text-kumara-gray-light text-lg mb-8 leading-relaxed">
              Con instalaciones de primer nivel, entrenadores altamente capacitados y una variedad de 
              programas personalizados, te garantizamos una experiencia fitness única en La Paz.
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-kumara-green">
                <FaCheckCircle />
                <span>Equipos Certificados</span>
              </div>
              <div className="flex items-center space-x-2 text-kumara-green">
                <FaCheckCircle />
                <span>Ambiente Motivador</span>
              </div>
              <div className="flex items-center space-x-2 text-kumara-green">
                <FaCheckCircle />
                <span>Resultados Garantizados</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-kumara-gray/10 backdrop-blur-sm border border-kumara-gray/30 rounded-lg p-6 hover:border-kumara-green/50 transition-all group"
              >
                <div className="w-14 h-14 bg-kumara-green/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-kumara-green/30 transition-colors">
                  <value.icon className="text-kumara-green text-2xl" />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">
                  {value.title}
                </h3>
                <p className="text-kumara-gray-light text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
