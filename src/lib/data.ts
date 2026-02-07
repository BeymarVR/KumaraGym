export const plans = [
  {
    id: 1,
    name: 'BÁSICO',
    price: 150,
    currency: 'Bs',
    period: 'mes',
    description: 'Perfecto para comenzar tu transformación',
    features: [
      'Acceso a área de pesas',
      'Horarios: 6am - 12pm y 6pm - 10pm',
      '1 clase grupal por semana',
      'Casillero personal',
      'Acceso a vestuarios',
    ],
    popular: false,
    color: 'blue',
  },
  {
    id: 2,
    name: 'PREMIUM',
    price: 250,
    currency: 'Bs',
    period: 'mes',
    description: 'La opción más popular entre nuestros miembros',
    features: [
      'Acceso ilimitado 7 días a la semana',
      'Todas las clases grupales incluidas',
      'Asesoría nutricional mensual',
      '2 sesiones de entrenamiento personalizado',
      'Descuento 10% en productos',
      'Acceso a zona de CrossFit',
    ],
    popular: true,
    color: 'green',
  },
  {
    id: 3,
    name: 'VIP',
    price: 400,
    currency: 'Bs',
    period: 'mes',
    description: 'Experiencia premium sin límites',
    features: [
      'Todo lo incluido en Premium',
      '8 sesiones de entrenamiento personal',
      'Acceso 24/7 (con tarjeta digital)',
      'Plan nutricional personalizado',
      'Evaluación corporal mensual',
      '1 invitado gratis por semana',
      'Descuento 20% en productos',
      'Prioridad en reserva de clases',
    ],
    popular: false,
    color: 'gray',
  },
];

export const schedule = [
  {
    day: 'Lunes a Viernes',
    hours: '6:00 AM - 11:00 PM',
    classes: [
      { name: 'Spinning', time: '7:00 AM, 6:00 PM' },
      { name: 'CrossFit', time: '8:00 AM, 7:00 PM' },
      { name: 'Yoga', time: '9:00 AM, 6:30 PM' },
      { name: 'Zumba', time: '7:30 PM' },
    ],
  },
  {
    day: 'Sábados',
    hours: '8:00 AM - 8:00 PM',
    classes: [
      { name: 'Spinning', time: '9:00 AM' },
      { name: 'CrossFit', time: '10:00 AM' },
      { name: 'Yoga', time: '11:00 AM' },
    ],
  },
  {
    day: 'Domingos',
    hours: '9:00 AM - 2:00 PM',
    classes: [
      { name: 'Clase Funcional', time: '10:00 AM' },
      { name: 'Stretching', time: '11:30 AM' },
    ],
  },
];

export const facilities = [
  {
    id: 1,
    name: 'Área de Pesas',
    description: 'Equipamiento completo de última generación',
    image: 'weights',
  },
  {
    id: 2,
    name: 'Zona Cardio',
    description: 'Caminadoras, bicicletas y elípticas modernas',
    image: 'cardio',
  },
  {
    id: 3,
    name: 'Sala de CrossFit',
    description: 'Espacio amplio con todo el equipo necesario',
    image: 'crossfit',
  },
  {
    id: 4,
    name: 'Sala de Spinning',
    description: 'Bicicletas profesionales y ambiente motivador',
    image: 'spinning',
  },
  {
    id: 5,
    name: 'Zona Funcional',
    description: 'Área para entrenamientos funcionales y dinámicos',
    image: 'functional',
  },
  {
    id: 6,
    name: 'Vestuarios',
    description: 'Amplios y equipados con duchas y casilleros',
    image: 'locker',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'María González',
    role: 'Miembro Premium',
    text: 'K\'umara cambió mi vida. En 6 meses perdí 15 kilos y gané confianza. Los entrenadores son increíbles y siempre están motivándote.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Carlos Mamani',
    role: 'Miembro VIP',
    text: 'El mejor gimnasio de La Paz sin duda. Las instalaciones son de primer nivel y el ambiente es muy profesional. Vale cada boliviano.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Andrea Flores',
    role: 'Miembro Básico',
    text: 'Excelente relación calidad-precio. Empecé con el plan básico y ya estoy viendo resultados. ¡100% recomendado!',
    rating: 5,
  },
];

export const stats = [
  { value: '800+', label: 'Miembros Activos' },
  { value: '12', label: 'Años de Experiencia' },
  { value: '15+', label: 'Entrenadores Certificados' },
  { value: '30+', label: 'Clases Semanales' },
];

export const contact = {
  phone: '+591 75254640',
  whatsapp: '+591 75254640',
  email: 'info@kumarafitness.com',
  address: 'Av. Arce #2050, Zona Central, La Paz',
  hours: 'Lun-Vie: 6am-11pm | Sáb: 8am-8pm | Dom: 9am-2pm',
  social: {
    facebook: 'https://facebook.com/kumarafitness',
    instagram: 'https://instagram.com/kumarafitness',
    tiktok: 'https://tiktok.com/@kumarafitness',
  },
  coordinates: {
    lat: -16.5000,
    lng: -68.1500,
  },
};
