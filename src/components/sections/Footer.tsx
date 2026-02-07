'use client';

import { FaFacebook, FaInstagram, FaTiktok, FaHeart } from 'react-icons/fa';
import { contact } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-kumara-black border-t border-kumara-gray/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-kumara-green rounded-full flex items-center justify-center font-display font-bold text-2xl">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold text-kumara-green">K'UMARA</span>
                <span className="text-xs text-kumara-gray-light tracking-wider">FITNESS GYM</span>
              </div>
            </div>
            <p className="text-kumara-gray-light text-sm max-w-md">
              Transformando vidas desde 2012. Más que un gimnasio, somos tu comunidad de apoyo 
              para alcanzar tus metas de salud y bienestar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-kumara-gray-light hover:text-kumara-green transition-colors text-sm">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#facilities" className="text-kumara-gray-light hover:text-kumara-green transition-colors text-sm">
                  Instalaciones
                </a>
              </li>
              <li>
                <a href="#plans" className="text-kumara-gray-light hover:text-kumara-green transition-colors text-sm">
                  Planes
                </a>
              </li>
              <li>
                <a href="#schedule" className="text-kumara-gray-light hover:text-kumara-green transition-colors text-sm">
                  Horarios
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-bold mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-kumara-gray-light">
              <li>{contact.phone}</li>
              <li>{contact.email}</li>
              <li className="text-xs">{contact.address}</li>
              <li className="text-xs pt-2">{contact.hours}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-kumara-gray/30 mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-kumara-gray-light text-sm mb-4 md:mb-0">
            © {currentYear} K'umara Fitness Gym. Hecho con <FaHeart className="inline text-kumara-green mx-1" /> en La Paz, Bolivia
          </p>
          
          {/* Social Links */}
          <div className="flex space-x-4">
            <a
              href={contact.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumara-gray-light hover:text-kumara-green transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href={contact.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumara-gray-light hover:text-kumara-green transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href={contact.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumara-gray-light hover:text-kumara-green transition-colors"
              aria-label="TikTok"
            >
              <FaTiktok size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
