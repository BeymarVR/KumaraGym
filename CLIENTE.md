# 📋 Instrucciones para el Cliente - K'umara Fitness Gym

## 🎉 ¡Bienvenido a tu nueva Landing Page!

Esta guía te ayudará a entender cómo usar y personalizar tu sitio web.

---

## 📝 ¿Qué incluye tu Landing Page?

Tu sitio web cuenta con las siguientes secciones:

1. **🏠 Hero (Inicio)**: Primera impresión con tu mensaje principal y estadísticas
2. **👋 Sobre Nosotros**: Historia y valores de K'umara
3. **🏋️ Instalaciones**: Muestra tus áreas de entrenamiento
4. **💰 Planes y Precios**: Tres niveles de membresía (Básico, Premium, VIP)
5. **📅 Horarios**: Horarios de apertura y clases
6. **📞 Contacto**: Formulario, mapa, y redes sociales
7. **🔗 Footer**: Links rápidos e información adicional

---

## 🔧 Cómo Actualizar Contenido

### Cambiar Precios y Planes

1. Abre el archivo: `src/lib/data.ts`
2. Busca la sección `export const plans = [`
3. Modifica:
   - `price`: El precio en bolivianos
   - `name`: Nombre del plan (BÁSICO, PREMIUM, VIP)
   - `features`: Lista de beneficios

**Ejemplo:**
```javascript
{
  id: 1,
  name: 'BÁSICO',
  price: 200,  // Cambiar precio aquí
  currency: 'Bs',
  period: 'mes',
  features: [
    'Acceso a área de pesas',  // Agregar/quitar beneficios
    'Horarios: 6am - 12pm',
  ],
}
```

### Cambiar Horarios

1. En el mismo archivo `src/lib/data.ts`
2. Busca `export const schedule = [`
3. Modifica horarios y clases:

```javascript
{
  day: 'Lunes a Viernes',
  hours: '6:00 AM - 11:00 PM',  // Cambiar horario
  classes: [
    { name: 'Spinning', time: '7:00 AM' },  // Modificar clases
  ],
}
```

### Actualizar Información de Contacto

En `src/lib/data.ts`, busca `export const contact = {`:

```javascript
phone: '+591 78945612',        // Tu teléfono
whatsapp: '+591 78945612',     // WhatsApp
email: 'info@kumarafitness.com', // Email
address: 'Tu dirección completa',
```

### Cambiar Redes Sociales

```javascript
social: {
  facebook: 'https://facebook.com/tupagina',
  instagram: 'https://instagram.com/tupagina',
  tiktok: 'https://tiktok.com/@tupagina',
}
```

---

## 🎨 Personalización Visual

### Cambiar Colores

Si quieres modificar los colores del sitio:

1. Abre: `tailwind.config.js`
2. Busca la sección `colors`
3. Cambia los valores hexadecimales:

```javascript
colors: {
  'kumara': {
    black: '#040504',      // Fondo oscuro
    green: '#11ae2e',      // Verde principal (cambiar aquí)
    blue: '#47738e',       // Azul secundario
  },
}
```

**Nota:** Después de cambiar colores, necesitas reiniciar el servidor de desarrollo.

### Agregar tu Logo

1. Coloca tu logo en: `public/images/logo.png`
2. El desarrollador puede ayudarte a integrarlo en el navbar

---

## 📸 Agregar Fotos

### Fotos de Instalaciones

1. Coloca fotos de alta calidad en: `public/images/facilities/`
2. Nombra los archivos: `gym-1.jpg`, `gym-2.jpg`, etc.
3. El desarrollador puede integrarlas

### Requisitos de las Fotos:
- Formato: JPG o PNG
- Tamaño máximo: 2MB por imagen
- Resolución recomendada: 1920x1080px
- Fotos profesionales y bien iluminadas

---

## 📧 Configurar Recepción de Emails

Para recibir los mensajes del formulario de contacto en tu email:

1. **Opción Fácil**: El desarrollador configurará Resend
2. **Tu parte**: Proporciona el email donde quieres recibir mensajes
3. Los mensajes llegarán automáticamente cuando alguien complete el formulario

---

## 🚀 Publicar tu Sitio

### Hosting Recomendado: Vercel (Gratis)

Tu desarrollador se encargará de:
1. ✅ Subir el código
2. ✅ Configurar el dominio (si tienes uno)
3. ✅ Activar HTTPS (seguridad)
4. ✅ Configurar emails

**Costo mensual:** $0 (el plan gratuito es suficiente)

### ¿Necesitas un Dominio?

Si quieres un dominio personalizado como `kumarafitness.com`:

- **Costo**: ~$10-15 al año
- **Dónde comprar**: GoDaddy, Namecheap, Google Domains
- Tu desarrollador te ayudará a configurarlo

---

## 📱 Funcionalidades Especiales

### Botón de WhatsApp Flotante

El botón verde de WhatsApp en la esquina inferior derecha está configurado con tu número.

**Para cambiar el número:**
- Edita `src/lib/data.ts`
- Busca `whatsapp: '+591 78945612'`
- Cambia por tu número (incluye código de país)

### Formulario de Contacto

Captura:
- Nombre
- Email
- Teléfono
- Plan de interés
- Mensaje

Los datos te llegan por email automáticamente.

### Mapa de Google

El mapa muestra la ubicación de tu gym.

**Para cambiar la ubicación:**
- Edita `src/lib/data.ts`
- Busca `coordinates: { lat: ..., lng: ... }`
- Encuentra tus coordenadas en Google Maps

---

## 📊 Estadísticas del Hero

Las estadísticas en la sección Hero son:

```javascript
{ value: '800+', label: 'Miembros Activos' }
{ value: '12', label: 'Años de Experiencia' }
{ value: '15+', label: 'Entrenadores Certificados' }
{ value: '30+', label: 'Clases Semanales' }
```

**Para actualizar:**
- Abre `src/lib/data.ts`
- Busca `export const stats = [`
- Modifica valores y etiquetas

---

## 🔄 Actualizaciones Futuras

Si necesitas cambios más grandes:

### Agregar Nueva Sección
- Contacta al desarrollador
- Describe qué contenido quieres mostrar
- Proporciona textos e imágenes

### Funcionalidades Adicionales
Posibles mejoras futuras:
- Sistema de reserva de clases online
- Blog con consejos de fitness
- Galería de fotos ampliada
- Testimonios con carrusel
- Videos de rutinas
- Calculadora de IMC

---

## 📞 Soporte

### Problemas Comunes

**El formulario no envía mensajes:**
- Verifica configuración de email con el desarrollador

**El sitio se ve diferente en móvil:**
- El sitio es responsive, esto es normal
- Si algo se ve mal, toma captura y envía al desarrollador

**Quiero cambiar algo del diseño:**
- Contacta al desarrollador con tu solicitud
- Envía ejemplos de lo que te gusta

### Contacto con el Desarrollador

Para cambios, dudas o problemas:
- 📧 Email del desarrollador: [Tu email]
- 📱 WhatsApp: [Tu WhatsApp]

---

## ✅ Checklist de Lanzamiento

Antes de compartir tu sitio con clientes, verifica:

- [ ] Precios actualizados y correctos
- [ ] Horarios correctos
- [ ] Información de contacto correcta
- [ ] Links de redes sociales funcionando
- [ ] WhatsApp button con número correcto
- [ ] Formulario de contacto probado
- [ ] Sitio se ve bien en celular
- [ ] Todas las secciones tienen contenido

---

## 💡 Tips para Máxima Efectividad

### Promociona tu Sitio

1. **En Redes Sociales**:
   - Comparte el link en tus redes
   - Crea posts con "Link en bio"

2. **WhatsApp Business**:
   - Actualiza el enlace en tu estado
   - Envía a clientes actuales

3. **Google My Business**:
   - Agrega el link del sitio
   - Ayuda con SEO local

4. **Publicidad**:
   - Facebook/Instagram Ads
   - Apunta tráfico a tu landing page

### Mantén Actualizado

- Revisa precios cada mes
- Actualiza horarios si cambian
- Agrega nuevas fotos periódicamente
- Mantén info de contacto correcta

---

## 🎯 Próximos Pasos

1. ✅ Revisa todo el contenido del sitio
2. ✅ Proporciona correcciones al desarrollador
3. ✅ Aprueba el diseño final
4. ✅ Sitio se publica
5. ✅ ¡Empieza a recibir clientes!

---

**¡Felicitaciones por tu nueva presencia online!** 🎉

Tu landing page profesional está lista para atraer nuevos miembros y hacer crecer K'umara Fitness Gym.

¿Preguntas? No dudes en contactar a tu desarrollador.

---

**Desarrollado con ❤️ para K'umara Fitness Gym**
