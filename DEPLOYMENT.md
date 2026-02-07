# 🚀 Guía de Deployment - K'umara Fitness Gym

## Opciones de Hosting

### 1. Vercel (Recomendado) ⭐

**Ventajas:**
- ✅ Gratis para proyectos personales
- ✅ Deploy automático desde Git
- ✅ SSL/HTTPS incluido
- ✅ CDN global
- ✅ Optimizado específicamente para Next.js
- ✅ Preview deployments automáticos

#### Pasos para Deploy en Vercel:

1. **Crear cuenta en Vercel**
   - Visita [vercel.com](https://vercel.com)
   - Sign up con GitHub/GitLab/Bitbucket

2. **Subir código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <tu-repo-url>
   git push -u origin main
   ```

3. **Importar proyecto en Vercel**
   - Click en "Add New" → "Project"
   - Selecciona tu repositorio
   - Vercel detecta automáticamente Next.js

4. **Configurar variables de entorno**
   - En Vercel dashboard → Settings → Environment Variables
   - Agregar:
     ```
     RESEND_API_KEY=tu_api_key
     CONTACT_EMAIL=info@kumarafitness.com
     ```

5. **Deploy**
   - Click "Deploy"
   - Espera 2-3 minutos
   - ¡Listo! Tu sitio está en línea

6. **Configurar dominio personalizado (opcional)**
   - Settings → Domains
   - Agregar tu dominio (ej: kumarafitness.com)
   - Configurar DNS según instrucciones

#### Deploy Commands:
```bash
# Vercel CLI (opcional)
npm i -g vercel
vercel login
vercel
```

---

### 2. Netlify

**Ventajas:**
- ✅ Gratis para proyectos pequeños
- ✅ Deploy desde Git
- ✅ SSL incluido
- ✅ Formularios integrados

#### Pasos para Deploy en Netlify:

1. **Crear cuenta en Netlify**
   - Visita [netlify.com](https://netlify.com)

2. **Conectar repositorio**
   - "Add new site" → "Import from Git"
   - Selecciona tu repo

3. **Configuración de build**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **Variables de entorno**
   - Site settings → Environment variables
   - Agregar las mismas que en Vercel

5. **Deploy**
   - Automático al hacer push a main

---

### 3. Railway

**Ventajas:**
- ✅ $5 gratis de crédito mensual
- ✅ Fácil de usar
- ✅ Soporta bases de datos si las necesitas

#### Pasos:

1. Conectar con GitHub
2. Seleccionar repositorio
3. Railway detecta Next.js automáticamente
4. Deploy

---

### 4. DigitalOcean App Platform

**Precio:** ~$5/mes

#### Pasos:

1. Crear Droplet o App
2. Conectar repositorio
3. Configurar build settings
4. Deploy

---

## 📋 Checklist Pre-Deploy

Antes de hacer deploy, verifica:

- [ ] `npm run build` funciona sin errores
- [ ] Todas las variables de entorno están configuradas
- [ ] `.env.example` está actualizado (sin valores reales)
- [ ] `.gitignore` incluye `.env` y `node_modules`
- [ ] Meta tags y SEO están configurados
- [ ] Imágenes optimizadas
- [ ] Links externos funcionan
- [ ] Formulario de contacto probado
- [ ] Responsive en móvil/tablet/desktop
- [ ] Performance con Lighthouse (score >90)

---

## 🔧 Configuración Post-Deploy

### 1. Dominio Personalizado

#### En Vercel:
1. Settings → Domains
2. Add domain: `kumarafitness.com`
3. Configurar DNS en tu proveedor:
   ```
   A Record: 76.76.21.21
   CNAME www: cname.vercel-dns.com
   ```

#### En Netlify:
1. Domain settings → Add custom domain
2. Configurar DNS:
   ```
   A Record: 75.2.60.5
   CNAME www: <site-name>.netlify.app
   ```

### 2. Configurar Email

Para el formulario de contacto, configura Resend:

1. **Crear cuenta en Resend**
   - Visita [resend.com](https://resend.com)
   - Sign up gratis

2. **Verificar dominio**
   - Add domain → kumarafitness.com
   - Agregar registros DNS:
     ```
     TXT: v=DKIM1; k=rsa; p=...
     CNAME: resend._domainkey...
     ```

3. **Obtener API Key**
   - API Keys → Create
   - Copiar key

4. **Agregar en Vercel/Netlify**
   - Environment Variables
   - `RESEND_API_KEY=re_xxxxxxxxxxxx`

5. **Actualizar código**
   - Descomentar código de Resend en `api/contact/route.ts`
   - Hacer push

### 3. Google Analytics (Opcional)

1. Crear propiedad en Google Analytics
2. Obtener ID (G-XXXXXXXXXX)
3. Agregar en `layout.tsx`:

```tsx
<Script src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`} />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

### 4. Configurar Google Maps

La página ya tiene un iframe de Google Maps, pero puedes mejorarlo:

1. Obtener API Key de Google Maps
2. Crear mapa personalizado
3. Reemplazar iframe en `Contact.tsx`

---

## 🔄 Workflow de Actualizaciones

### Deploy Automático

Con Vercel/Netlify, cada push a `main` despliega automáticamente:

```bash
git add .
git commit -m "Actualización de precios"
git push origin main
# Deploy automático en 2-3 minutos
```

### Preview Deployments

Ramas feature crean preview URLs:

```bash
git checkout -b feature/nueva-seccion
git add .
git commit -m "Nueva sección de testimonios"
git push origin feature/nueva-seccion
# Vercel crea URL de preview
```

---

## 📊 Monitoreo

### Vercel Analytics

Activar en Vercel Dashboard:
- Analytics → Enable
- Ver métricas de performance
- Web Vitals automáticos

### Uptime Monitoring

Servicios gratuitos:
- [UptimeRobot](https://uptimerobot.com) - Gratis hasta 50 monitores
- [Pingdom](https://pingdom.com) - Plan gratuito disponible

---

## 🐛 Troubleshooting Deploy

### Error: Build Failed

```bash
# Verificar localmente
npm run build

# Si funciona local pero falla en deploy:
# - Verificar versión de Node.js
# - Verificar variables de entorno
# - Ver logs en el dashboard
```

### Error: 404 en rutas

Next.js maneja rutas automáticamente. Si tienes 404s:
- Verificar que los archivos estén en `src/app/`
- Verificar exports correctos

### Error: Variables de entorno no funcionan

- Verificar que estén definidas en el dashboard
- En Vercel/Netlify, se necesita redeploy después de agregar variables
- Variables deben empezar con `NEXT_PUBLIC_` si se usan en cliente

---

## 💰 Costos Estimados

### Opción 1: Totalmente Gratis
- **Hosting**: Vercel/Netlify (gratis)
- **Email**: Resend (gratis - 100 emails/día)
- **Dominio**: ~$10-15/año
- **Total Anual**: ~$10-15

### Opción 2: Profesional
- **Hosting**: Vercel Pro ($20/mes) o DigitalOcean ($5/mes)
- **Email**: Resend Pro ($20/mes)
- **Dominio**: $15/año
- **Total Anual**: $240-495

---

## 🎯 Métricas de Éxito

Después del deploy, monitorea:

- **Performance**: Lighthouse score >90
- **Uptime**: >99.9%
- **Tiempo de carga**: <3 segundos
- **Conversión**: % de contactos generados
- **Tráfico**: Usuarios únicos/mes

---

## 📞 Soporte Post-Deploy

Para problemas después del deploy:

1. **Vercel**: Vercel Discord o support
2. **Netlify**: Netlify Community Forum
3. **Problemas de código**: Contactar al desarrollador

---

## ✅ Checklist Final

- [ ] Sitio funcionando en producción
- [ ] Dominio configurado (si aplica)
- [ ] SSL/HTTPS activo (automático)
- [ ] Formulario de contacto funcional
- [ ] Email notifications funcionando
- [ ] Google Analytics configurado (opcional)
- [ ] Todas las secciones visibles
- [ ] Links externos funcionando
- [ ] Responsive en móviles
- [ ] Performance >90 en Lighthouse
- [ ] SEO optimizado
- [ ] Backup del código en Git

---

**¡Tu sitio está listo para recibir clientes!** 🎉

Para soporte adicional, contacta al desarrollador o consulta la documentación oficial de la plataforma elegida.
