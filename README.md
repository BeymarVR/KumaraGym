# 🏋️ K'umara Fitness Gym - Landing Page

Landing page moderna y profesional para K'umara Fitness Gym, desarrollada con Next.js, React y Tailwind CSS.

## ✨ Características

- ✅ **Diseño Moderno**: Interfaz atractiva con animaciones suaves usando Framer Motion
- ✅ **Responsive**: Totalmente adaptable a todos los dispositivos
- ✅ **SEO Optimizado**: Meta tags y estructura optimizada para motores de búsqueda
- ✅ **Formulario de Contacto**: Sistema de contacto funcional con validación
- ✅ **Paleta de Colores Personalizada**: Basada en la identidad de K'umara
- ✅ **Secciones Completas**:
  - Hero con estadísticas
  - Sobre Nosotros
  - Instalaciones
  - Planes y Precios
  - Horarios
  - Contacto con mapa
  - Footer completo
- ✅ **WhatsApp Float Button**: Acceso directo a contacto
- ✅ **Smooth Scroll**: Navegación suave entre secciones

## 🎨 Paleta de Colores

```css
Negro Principal: #040504
Gris Claro: #d8dcdd
Verde (Acento): #11ae2e
Gris Medio: #5f5f64
Azul Grisáceo: #47738e
```

## 🚀 Tecnologías Utilizadas

- **Next.js 14** - Framework de React
- **React 18** - Librería de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Framer Motion** - Animaciones
- **React Hook Form** - Manejo de formularios
- **React Icons** - Iconografía

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar o descargar el proyecto**

```bash
cd kumara-fitness-gym
```

2. **Instalar dependencias**

```bash
npm install
# o
yarn install
```

3. **Configurar variables de entorno (opcional)**

Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales si deseas habilitar el envío de emails.

4. **Ejecutar en modo desarrollo**

```bash
npm run dev
# o
yarn dev
```

5. **Abrir en el navegador**

Navega a [http://localhost:3000](http://localhost:3000)

## 🏗️ Estructura del Proyecto

```
kumara-fitness-gym/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts          # API endpoint para contacto
│   │   ├── layout.tsx                # Layout principal
│   │   ├── page.tsx                  # Página principal
│   │   └── globals.css               # Estilos globales
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx              # Sección Hero
│   │   │   ├── About.tsx             # Sección Nosotros
│   │   │   ├── Facilities.tsx        # Instalaciones
│   │   │   ├── Plans.tsx             # Planes y precios
│   │   │   ├── Schedule.tsx          # Horarios
│   │   │   ├── Contact.tsx           # Contacto
│   │   │   └── Footer.tsx            # Footer
│   │   └── ui/
│   │       ├── Button.tsx            # Componente botón
│   │       ├── Card.tsx              # Componente card
│   │       └── Navbar.tsx            # Barra de navegación
│   └── lib/
│       └── data.ts                   # Datos del sitio
├── public/                           # Archivos estáticos
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 📝 Personalización

### Actualizar Contenido

Edita el archivo `src/lib/data.ts` para modificar:

- **Planes y precios**
- **Horarios**
- **Instalaciones**
- **Información de contacto**
- **Estadísticas**
- **Testimonios**

### Cambiar Colores

Modifica `tailwind.config.js` en la sección `colors`:

```javascript
colors: {
  'kumara': {
    black: '#040504',
    'gray-light': '#d8dcdd',
    green: '#11ae2e',
    gray: '#5f5f64',
    blue: '#47738e',
  },
}
```

### Agregar Imágenes

1. Coloca tus imágenes en la carpeta `public/images/`
2. Actualiza las referencias en los componentes

## 📧 Configurar Email (Opcional)

Para habilitar el envío de emails desde el formulario de contacto:

### Opción 1: Resend (Recomendado)

1. Crea una cuenta en [Resend](https://resend.com)
2. Obtén tu API key
3. Instala la dependencia:

```bash
npm install resend
```

4. Actualiza `src/app/api/contact/route.ts` descomentando el código de Resend
5. Agrega tu API key en `.env.local`:

```
RESEND_API_KEY=re_xxxxxxxxxxxxx
```

### Opción 2: SendGrid

Similar a Resend, pero usando la librería `@sendgrid/mail`.

### Opción 3: Nodemailer con Gmail

Usa Nodemailer con tu cuenta de Gmail (requiere configuración de App Password).

## 🚀 Deployment

### Vercel (Recomendado)

1. Sube tu código a GitHub
2. Importa el proyecto en [Vercel](https://vercel.com)
3. Configura las variables de entorno
4. Deploy automático

### Netlify

Similar a Vercel, importa desde GitHub y despliega.

### Otros Proveedores

El proyecto puede desplegarse en cualquier plataforma que soporte Next.js:
- Railway
- Render
- DigitalOcean App Platform

## 📱 Características Adicionales Sugeridas

Para expandir la funcionalidad, considera agregar:

- [ ] Sistema de reserva de clases online
- [ ] Blog/Noticias
- [ ] Galería de fotos dinámica
- [ ] Testimonios con carrusel
- [ ] Sistema de membresías online
- [ ] Calculadora de IMC
- [ ] Videos de rutinas
- [ ] Dashboard para administradores

## 🐛 Troubleshooting

### Error: Cannot find module

```bash
rm -rf node_modules package-lock.json
npm install
```

### Errores de TypeScript

```bash
npm run build
```

Revisa los errores y corrige los tipos.

### Problemas con Tailwind

Verifica que `tailwind.config.js` tenga las rutas correctas en `content`.

## 🤝 Soporte

Para soporte o preguntas, contacta:
- Email: info@kumarafitness.com
- WhatsApp: +591 78945612

## 📄 Licencia

Este proyecto fue desarrollado específicamente para K'umara Fitness Gym.

---

**Desarrollado con ❤️ para K'umara Fitness Gym**

🏋️‍♂️ ¡Transforma tu vida hoy mismo!
