'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import Button from '../ui/Button';
import { contact } from '@/lib/data';

interface FormData {
  name: string;
  email: string;
  phone: string;
  plan: string;
  message: string;
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-kumara-black via-kumara-black to-kumara-green/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-kumara-green/20 text-kumara-green px-4 py-2 rounded-full text-sm font-semibold mb-6">
            CONTACTO
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            ¡COMIENZA HOY
            <span className="block text-kumara-green">TU TRANSFORMACIÓN!</span>
          </h2>
          
          <p className="text-kumara-gray-light text-lg max-w-2xl mx-auto">
            Contáctanos y únete a la familia K'umara. Tu primera clase es gratis
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-kumara-gray-light mb-2 font-medium">
                  Nombre Completo *
                </label>
                <input
                  {...register('name', { required: 'El nombre es requerido' })}
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg text-white focus:outline-none focus:border-kumara-green transition-colors"
                  placeholder="Juan Pérez"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-kumara-gray-light mb-2 font-medium">
                  Correo Electrónico *
                </label>
                <input
                  {...register('email', { 
                    required: 'El email es requerido',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Email inválido'
                    }
                  })}
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg text-white focus:outline-none focus:border-kumara-green transition-colors"
                  placeholder="juan@ejemplo.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-kumara-gray-light mb-2 font-medium">
                  Teléfono / WhatsApp *
                </label>
                <input
                  {...register('phone', { required: 'El teléfono es requerido' })}
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg text-white focus:outline-none focus:border-kumara-green transition-colors"
                  placeholder="+591 75254640"
                />
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Plan */}
              <div>
                <label htmlFor="plan" className="block text-kumara-gray-light mb-2 font-medium">
                  Plan de Interés
                </label>
                <select
                  {...register('plan')}
                  id="plan"
                  className="w-full px-4 py-3 bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg text-white focus:outline-none focus:border-kumara-green transition-colors"
                >
                  <option value="">Selecciona un plan</option>
                  <option value="basico">Básico</option>
                  <option value="premium">Premium</option>
                  <option value="vip">VIP</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-kumara-gray-light mb-2 font-medium">
                  Mensaje
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg text-white focus:outline-none focus:border-kumara-green transition-colors resize-none"
                  placeholder="Cuéntanos tus objetivos..."
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
              </Button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <p className="text-kumara-green text-center">
                  ¡Mensaje enviado! Te contactaremos pronto.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-400 text-center">
                  Error al enviar. Por favor intenta de nuevo.
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-4">
              <div className="bg-kumara-gray/10 backdrop-blur-sm border border-kumara-gray/30 rounded-lg p-6 hover:border-kumara-green/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-kumara-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-kumara-green" />
                  </div>
                  <div>
                    <p className="text-kumara-gray-light text-sm">Teléfono</p>
                    <a href={`tel:${contact.phone}`} className="text-white font-semibold hover:text-kumara-green transition-colors">
                      {contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-kumara-gray/10 backdrop-blur-sm border border-kumara-gray/30 rounded-lg p-6 hover:border-kumara-green/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-kumara-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-kumara-green" />
                  </div>
                  <div>
                    <p className="text-kumara-gray-light text-sm">Email</p>
                    <a href={`mailto:${contact.email}`} className="text-white font-semibold hover:text-kumara-green transition-colors">
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-kumara-gray/10 backdrop-blur-sm border border-kumara-gray/30 rounded-lg p-6 hover:border-kumara-green/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-kumara-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-kumara-green" />
                  </div>
                  <div>
                    <p className="text-kumara-gray-light text-sm">Dirección</p>
                    <p className="text-white font-semibold">
                      {contact.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-kumara-gray/10 border border-kumara-gray/30 rounded-lg overflow-hidden h-64">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.3729647798984!2d${contact.coordinates.lng}!3d${contact.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMwJzAwLjAiUyA2OMKwMDknMDAuMCJX!5e0!3m2!1ses!2sbo!4v1234567890123!5m2!1ses!2sbo`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-display text-xl font-bold mb-4">Síguenos</h3>
              <div className="flex space-x-4">
                <a
                  href={contact.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-kumara-gray/10 border border-kumara-gray/30 rounded-full flex items-center justify-center hover:bg-kumara-green hover:border-kumara-green transition-colors"
                >
                  <FaFacebook className="text-xl" />
                </a>
                <a
                  href={contact.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-kumara-gray/10 border border-kumara-gray/30 rounded-full flex items-center justify-center hover:bg-kumara-green hover:border-kumara-green transition-colors"
                >
                  <FaInstagram className="text-xl" />
                </a>
                <a
                  href={contact.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-kumara-gray/10 border border-kumara-gray/30 rounded-full flex items-center justify-center hover:bg-kumara-green hover:border-kumara-green transition-colors"
                >
                  <FaTiktok className="text-xl" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <motion.a
        href={`https://wa.me/${contact.whatsapp.replace(/\s/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-kumara-green rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
      >
        <FaWhatsapp className="text-white text-3xl" />
      </motion.a>
    </section>
  );
}
