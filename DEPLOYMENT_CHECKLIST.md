# ✅ Checklist de Deployment - InkTerrier

## 📋 Pre-Deployment

### Código
- [ ] Código subido a GitHub/GitLab
- [ ] Última versión en la rama `main`
- [ ] Build exitoso localmente (`npm run build`)
- [ ] Sin errores de TypeScript (`npm run type-check`)
- [ ] Sin errores de linting (`npm run lint`)

### Archivos
- [ ] `package.json` actualizado
- [ ] `next.config.js` configurado
- [ ] `.gitignore` incluye archivos sensibles
- [ ] `vercel.json` creado (opcional)
- [ ] Logos en `/public/logo.svg` y `/public/icon.svg`

### Seguridad
- [ ] Páginas de debug protegidas o eliminadas
- [ ] Variables de entorno no están en el código
- [ ] `.env.local` está en `.gitignore`

---

## 🌐 Configuración en Vercel

### Proyecto
- [ ] Proyecto creado en Vercel
- [ ] Repositorio conectado
- [ ] Framework detectado como "Next.js"
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `.next` (automático)

### Variables de Entorno

#### Públicas (NEXT_PUBLIC_*)
- [ ] `NEXT_PUBLIC_SUPABASE_URL` = URL de producción de Supabase
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Clave anónima de Supabase
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = Clave pública LIVE de Stripe
- [ ] `NEXT_PUBLIC_SITE_URL` = `https://inkterrier.app`

#### Privadas (Secretas)
- [ ] `STRIPE_SECRET_KEY` = Clave secreta LIVE de Stripe
- [ ] `STRIPE_WEBHOOK_SECRET` = Secret del webhook de Stripe
- [ ] `RESEND_API_KEY` = API Key de Resend
- [ ] `RESEND_FROM_EMAIL` = Email verificado en Resend
- [ ] `NODE_ENV` = `production`

### Dominio
- [ ] Dominio `inkterrier.app` agregado en Vercel
- [ ] Registros DNS configurados correctamente
- [ ] Dominio verificado (puede tardar hasta 24h)
- [ ] SSL/HTTPS activado automáticamente

---

## 🔗 Servicios Externos

### Supabase
- [ ] Proyecto de producción configurado
- [ ] Políticas RLS configuradas correctamente
- [ ] Tablas necesarias creadas:
  - [ ] `tattoo_artists`
  - [ ] `clients`
  - [ ] `bookings`
  - [ ] `booking_flows`
  - [ ] `consents`
  - [ ] `payment_logs` (opcional)

### Stripe
- [ ] Cuenta de producción activa
- [ ] Claves LIVE configuradas (no test)
- [ ] Webhook configurado:
  - [ ] URL: `https://inkterrier.app/api/stripe/webhook`
  - [ ] Evento: `checkout.session.completed`
  - [ ] Secret guardado en Vercel
- [ ] Productos y precios configurados

### Resend (Email)
- [ ] Cuenta creada
- [ ] Dominio verificado (`inkterrier.app` o subdominio)
- [ ] API Key generada
- [ ] Email de origen configurado

---

## 🚀 Deployment

### Primer Deployment
- [ ] Deployment iniciado en Vercel
- [ ] Build completado sin errores
- [ ] Deployment marcado como "Ready"
- [ ] URL de Vercel funciona: `web-inkterrier.vercel.app`

### Verificaciones Post-Deployment
- [ ] Sitio carga en `https://inkterrier.app`
- [ ] Logo se muestra correctamente
- [ ] Estilos CSS aplicados
- [ ] No hay errores en consola del navegador
- [ ] Health check funciona: `https://inkterrier.app/api/health`

### Funcionalidades
- [ ] Página principal carga
- [ ] Login funciona
- [ ] Registro funciona
- [ ] Dashboard carga (requiere login)
- [ ] Flujo de reserva funciona (`/book`)
- [ ] Conexión a Supabase funciona
- [ ] Crear reserva funciona
- [ ] Webhook de Stripe funciona (probar con test)
- [ ] Emails se envían correctamente

---

## 🔄 Configuración Continua

### Automatización
- [ ] Deployments automáticos activados
- [ ] Rama `main` → Production
- [ ] Otras ramas → Preview
- [ ] Notificaciones configuradas

### Monitoreo
- [ ] Logs de Vercel accesibles
- [ ] Errores monitoreados (considerar Sentry)
- [ ] Analytics configurado (opcional)

---

## 📝 Documentación

### Post-Deployment
- [ ] Documentar URLs importantes:
  - [ ] Producción: `https://inkterrier.app`
  - [ ] Dashboard Vercel: `https://vercel.com/dashboard`
  - [ ] Supabase Dashboard
  - [ ] Stripe Dashboard
- [ ] Documentar credenciales (en lugar seguro)
- [ ] Compartir acceso con equipo (si aplica)

---

## 🐛 Troubleshooting

Si algo falla:

1. **Build falla:**
   - [ ] Revisar logs en Vercel
   - [ ] Verificar variables de entorno
   - [ ] Probar build localmente

2. **Dominio no funciona:**
   - [ ] Verificar DNS (puede tardar 24h)
   - [ ] Verificar configuración en Vercel
   - [ ] Usar `dig inkterrier.app` para verificar

3. **Errores en producción:**
   - [ ] Revisar logs de Vercel
   - [ ] Verificar variables de entorno
   - [ ] Revisar políticas RLS en Supabase

4. **Webhook no funciona:**
   - [ ] Verificar URL en Stripe
   - [ ] Verificar secret en Vercel
   - [ ] Probar desde Stripe Dashboard

---

## ✅ Finalización

- [ ] Todo funciona correctamente
- [ ] Equipo notificado del deployment
- [ ] Documentación actualizada
- [ ] Backup de configuración guardado

---

**Fecha de Deployment:** _______________  
**Desplegado por:** _______________  
**Versión:** _______________

