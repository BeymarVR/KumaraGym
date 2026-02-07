# 📚 Guía de Desarrollo - K'umara Fitness Gym

## 🎯 Resumen Ejecutivo

Esta landing page fue desarrollada siguiendo las mejores prácticas de desarrollo web moderno, utilizando Next.js 14 con App Router, TypeScript para seguridad de tipos, y Tailwind CSS para estilos eficientes.

## 🏗️ Arquitectura del Proyecto

### Decisiones Técnicas

1. **Next.js 14 con App Router**
   - Mejor performance con Server Components
   - Enrutamiento basado en archivos
   - API Routes integradas
   - Optimización automática de imágenes

2. **TypeScript**
   - Type safety en todo el código
   - Mejor experiencia de desarrollo con IntelliSense
   - Detección temprana de errores

3. **Tailwind CSS**
   - Desarrollo rápido con utility classes
   - Bundle size optimizado
   - Diseño responsive fácil de implementar

4. **Framer Motion**
   - Animaciones fluidas y profesionales
   - Scroll-triggered animations
   - Performance optimizado

## 📂 Estructura Detallada

### Components

#### UI Components (`src/components/ui/`)

**Button.tsx**
- Props: variant, size, onClick, href, className
- Variantes: primary, secondary, outline
- Incluye animaciones de hover y click
- Soporta tanto enlaces como botones

**Card.tsx**
- Container reutilizable con animaciones
- Efecto hover configurable
- Viewport detection para animaciones de entrada

**Navbar.tsx**
- Navegación sticky con efecto al scroll
- Menu responsive con hamburger en móvil
- Smooth scroll a secciones
- Logo animado

#### Section Components (`src/components/sections/`)

**Hero.tsx**
- Primera impresión impactante
- Estadísticas destacadas
- CTAs principales
- Animaciones escalonadas
- Background con patrones decorativos

**About.tsx**
- Historia del gimnasio
- Valores corporativos
- Grid de características
- Layout de dos columnas responsive

**Facilities.tsx**
- Grid de instalaciones
- Iconografía temática
- Descripciones concisas
- CTA para agendar tour

**Plans.tsx**
- Cards de pricing
- Destacado del plan popular
- Lista de features con iconos
- Comparación visual clara

**Schedule.tsx**
- Horarios por día
- Clases grupales
- Información de acceso especial
- Layout organizado y legible

**Contact.tsx**
- Formulario con validación
- Información de contacto
- Mapa integrado de Google Maps
- Redes sociales
- WhatsApp float button

**Footer.tsx**
- Links rápidos
- Información corporativa
- Redes sociales
- Copyright

### Data Layer (`src/lib/data.ts`)

Toda la información del sitio está centralizada en este archivo para facilitar actualizaciones:

- `plans`: Array de objetos con planes de membresía
- `schedule`: Horarios organizados por día
- `facilities`: Lista de instalaciones
- `testimonials`: Reviews de clientes
- `stats`: Estadísticas del gimnasio
- `contact`: Información de contacto

**Ventaja**: Actualizar contenido sin tocar componentes.

### API Routes (`src/app/api/`)

**contact/route.ts**
- Endpoint POST para formulario de contacto
- Validación de datos
- Integración preparada para servicios de email
- Manejo de errores

## 🎨 Sistema de Diseño

### Colores

```css
--kumara-black: #040504    /* Fondo principal */
--kumara-gray-light: #d8dcdd /* Texto secundario */
--kumara-green: #11ae2e      /* Color acento principal */
--kumara-gray: #5f5f64       /* Texto terciario */
--kumara-blue: #47738e       /* Color acento secundario */
```

### Tipografía

- **Display (Headings)**: Oswald - Fuente bold, impactante
- **Body (Text)**: Inter - Fuente legible, moderna

### Spacing

Seguimos la escala de Tailwind (4px base):
- xs: 0.5rem (8px)
- sm: 0.75rem (12px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)

### Breakpoints

```javascript
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Laptop
xl: 1280px  // Desktop
```

## 🔧 Funcionalidades Clave

### 1. Smooth Scroll Navigation

Implementado en `Navbar.tsx`:

```typescript
const handleNavClick = (e: React.MouseEvent, href: string) => {
  e.preventDefault();
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
```

### 2. Scroll-Triggered Animations

Usando Framer Motion con viewport detection:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
```

### 3. Formulario con Validación

React Hook Form proporciona:
- Validación en tiempo real
- Mensajes de error personalizados
- Submit handling
- Reset después de envío exitoso

### 4. Responsive Design

Mobile-first approach:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

## 🚀 Performance

### Optimizaciones Implementadas

1. **Next.js Image Component**
   - Lazy loading automático
   - Optimización de tamaño
   - WebP conversion

2. **Code Splitting**
   - Automático por Next.js
   - Dynamic imports cuando sea necesario

3. **CSS Optimization**
   - Tailwind purge en producción
   - Minificación automática

4. **Font Optimization**
   - Google Fonts optimizado por Next.js
   - Font display swap

## 🔐 Seguridad

- Validación de inputs en cliente y servidor
- Sanitización de datos del formulario
- Variables de entorno para secrets
- CORS configurado en API routes

## 📈 SEO

### Meta Tags

Implementados en `layout.tsx`:
- Title
- Description
- Keywords
- Open Graph tags
- Robots instructions

### Estructura Semántica

- Uso correcto de tags HTML5
- Headings jerárquicos (h1, h2, h3)
- Alt text en imágenes
- ARIA labels donde corresponde

### Schema Markup (Recomendado agregar)

```json
{
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "name": "K'umara Fitness Gym",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Arce #2050",
    "addressLocality": "La Paz",
    "addressCountry": "BO"
  }
}
```

## 🧪 Testing (Recomendaciones)

### Testing Manual

- [ ] Responsive en múltiples dispositivos
- [ ] Navegación en todos los browsers
- [ ] Formulario de contacto
- [ ] Links externos
- [ ] Performance con Lighthouse

### Testing Automatizado (Futuro)

```bash
# Instalar dependencias
npm install -D @testing-library/react @testing-library/jest-dom jest

# Agregar tests para componentes
```

## 🔄 Workflow de Desarrollo

1. **Desarrollo Local**
   ```bash
   npm run dev
   ```

2. **Build de Producción**
   ```bash
   npm run build
   npm start
   ```

3. **Lint**
   ```bash
   npm run lint
   ```

## 📝 Mantenimiento

### Actualización de Contenido

**Precios y Planes**
Editar `src/lib/data.ts` - objeto `plans`

**Horarios**
Editar `src/lib/data.ts` - objeto `schedule`

**Información de Contacto**
Editar `src/lib/data.ts` - objeto `contact`

### Actualización de Dependencias

```bash
# Ver dependencias desactualizadas
npm outdated

# Actualizar todas (cuidado)
npm update

# Actualizar Next.js
npm install next@latest react@latest react-dom@latest
```

## 🐛 Debugging

### Next.js Dev Tools

- React Developer Tools (Chrome Extension)
- Next.js tiene source maps habilitados en dev

### Common Issues

**1. Hydration Errors**
- Verificar que el HTML del servidor coincida con el cliente
- No usar `window` o `localStorage` en el render inicial

**2. Build Errors**
- Revisar tipos de TypeScript
- Verificar imports

**3. Style Issues**
- Limpiar caché de Tailwind
- Verificar configuración de purge

## 🎓 Recursos Adicionales

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com/)

## 📞 Contacto del Desarrollador

Para consultas sobre el código o nuevas funcionalidades, contactar al desarrollador freelancer.

---

**Última actualización**: Febrero 2026
