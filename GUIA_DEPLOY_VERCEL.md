# 🚀 Guía de Deployment en Vercel - InkTerrier

**Dominio:** inkterrier.app  
**Plataforma:** Vercel  
**Framework:** Next.js 14

---

## 📋 Pre-requisitos

- [ ] Cuenta en [Vercel](https://vercel.com)
- [ ] Cuenta en [GitHub](https://github.com) (recomendado) o GitLab/Bitbucket
- [ ] Repositorio Git del proyecto
- [ ] Todas las variables de entorno listas

---

## 🔧 Paso 1: Preparar el Proyecto

### 1.1 Verificar que el proyecto compile

```bash
# Instalar dependencias
npm install

# Verificar que compile sin errores
npm run build

# Si hay errores, corregirlos antes de continuar
```

### 1.2 Verificar archivos importantes

Asegúrate de que estos archivos existan y estén configurados:

- ✅ `package.json` con scripts correctos
- ✅ `next.config.js` configurado
- ✅ `.gitignore` incluye `.env*.local` y `node_modules`
- ✅ No hay páginas de debug en producción (o están protegidas)

### 1.3 Crear archivo `.env.example` (si no existe)

```bash
# Este archivo ya debería existir, pero verifica que tenga todas las variables
cat .env.example
```

---

## 📦 Paso 2: Subir el Código a Git

### 2.1 Inicializar repositorio (si no existe)

```bash
# Si aún no tienes un repositorio Git
git init
git add .
git commit -m "Initial commit - Ready for Vercel deployment"
```

### 2.2 Crear repositorio en GitHub

1. Ve a [GitHub](https://github.com/new)
2. Crea un nuevo repositorio llamado `web-inkterrier` (o el nombre que prefieras)
3. **NO** inicialices con README, .gitignore o licencia

### 2.3 Conectar y subir código

```bash
# Agregar el repositorio remoto (reemplaza USERNAME con tu usuario)
git remote add origin https://github.com/USERNAME/web-inkterrier.git

# Cambiar a rama main (si estás en otra rama)
git branch -M main

# Subir código
git push -u origin main
```

---

## 🌐 Paso 3: Configurar Vercel

### 3.1 Crear cuenta y proyecto en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en **"Sign Up"** o **"Log In"**
3. Conecta tu cuenta de GitHub (recomendado)
4. Haz clic en **"Add New Project"**
5. Selecciona el repositorio `web-inkterrier`

### 3.2 Configurar el proyecto

En la pantalla de configuración:

**Framework Preset:**
- ✅ Debería detectar automáticamente "Next.js"
- Si no, selecciona manualmente "Next.js"

**Root Directory:**
- ✅ Dejar vacío (si el proyecto está en la raíz)
- O especificar la carpeta si está en un subdirectorio

**Build Command:**
- ✅ `npm run build` (debería estar por defecto)

**Output Directory:**
- ✅ `.next` (debería estar por defecto)

**Install Command:**
- ✅ `npm install` (debería estar por defecto)

**Development Command:**
- ✅ `npm run dev` (opcional, para preview)

---

## 🔐 Paso 4: Configurar Variables de Entorno

### 4.1 Variables requeridas

En la sección **"Environment Variables"** de Vercel, agrega estas variables:

#### Variables Públicas (NEXT_PUBLIC_*)

```
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_tu_clave_publica_de_stripe
NEXT_PUBLIC_SITE_URL=https://inkterrier.app
```

#### Variables Privadas (Secretas)

```
STRIPE_SECRET_KEY=sk_live_tu_clave_secreta_de_stripe
STRIPE_WEBHOOK_SECRET=whsec_tu_webhook_secret_de_stripe
RESEND_API_KEY=re_tu_clave_de_resend
RESEND_FROM_EMAIL=noreply@inkterrier.app
NODE_ENV=production
```

### 4.2 Configurar por ambiente

Vercel permite configurar variables por ambiente:

- **Production:** Todas las variables
- **Preview:** Puedes usar las mismas o diferentes (para testing)
- **Development:** Opcional (para desarrollo local)

**Recomendación:** Configura todas las variables para **Production** y **Preview**.

### 4.3 Importante: Usar claves de PRODUCCIÓN

⚠️ **CRÍTICO:** Asegúrate de usar:
- Claves de Stripe **LIVE** (no test)
- URL de Supabase de **producción**
- API Key de Resend de **producción**

---

## 🌍 Paso 5: Configurar Dominio Personalizado

### 5.1 Agregar dominio en Vercel

1. En el dashboard de tu proyecto en Vercel
2. Ve a **Settings** → **Domains**
3. Haz clic en **"Add Domain"**
4. Ingresa: `inkterrier.app`
5. Haz clic en **"Add"**

### 5.2 Configurar DNS

Vercel te mostrará las instrucciones de DNS. Necesitarás configurar:

#### Opción A: Dominio en Vercel (Recomendado)

Si compraste el dominio en Vercel o lo transfieres:
- Vercel configurará automáticamente los registros DNS

#### Opción B: Dominio externo (GoDaddy, Namecheap, etc.)

Necesitarás agregar estos registros DNS en tu proveedor:

**Registro A:**
```
Tipo: A
Nombre: @
Valor: 76.76.21.21
TTL: Auto
```

**Registro CNAME (para www):**
```
Tipo: CNAME
Nombre: www
Valor: cname.vercel-dns.com
TTL: Auto
```

**Registro CNAME (para Vercel):**
```
Tipo: CNAME
Nombre: cname.vercel-dns.com
Valor: (Vercel te dará el valor específico)
TTL: Auto
```

### 5.3 Verificar dominio

1. Vercel verificará automáticamente el dominio
2. Puede tardar unos minutos hasta 24 horas
3. Verás un estado "Valid Configuration" cuando esté listo

---

## 🚀 Paso 6: Desplegar

### 6.1 Primer deployment

1. Una vez configuradas las variables de entorno
2. Haz clic en **"Deploy"**
3. Vercel comenzará a construir y desplegar tu aplicación
4. Puedes ver el progreso en tiempo real

### 6.2 Verificar deployment

Después del deployment:

1. Verifica que el build fue exitoso (debería mostrar "Ready")
2. Haz clic en el dominio generado por Vercel (ej: `web-inkterrier.vercel.app`)
3. Verifica que la aplicación carga correctamente

---

## ✅ Paso 7: Verificaciones Post-Deployment

### 7.1 Verificar que la aplicación funciona

```bash
# Visita tu dominio
https://inkterrier.app

# Verifica:
- ✅ La página principal carga
- ✅ El logo se muestra correctamente
- ✅ Los estilos están aplicados
- ✅ No hay errores en la consola del navegador
```

### 7.2 Verificar variables de entorno

1. Ve a **Settings** → **Environment Variables**
2. Verifica que todas las variables estén configuradas
3. Asegúrate de que `NEXT_PUBLIC_SITE_URL` sea `https://inkterrier.app`

### 7.3 Verificar conexiones externas

#### Supabase
- ✅ Verifica que las políticas RLS permitan acceso público donde sea necesario
- ✅ Prueba crear una reserva de prueba

#### Stripe
- ✅ Configura el webhook en Stripe Dashboard:
  - URL: `https://inkterrier.app/api/stripe/webhook`
  - Eventos: `checkout.session.completed`
- ✅ Usa el webhook secret que Vercel te proporciona

#### Resend (Email)
- ✅ Verifica que el dominio `inkterrier.app` esté verificado en Resend
- ✅ O usa un dominio verificado para enviar emails

### 7.4 Verificar Health Check

```bash
curl https://inkterrier.app/api/health
```

Debería responder con:
```json
{
  "status": "ok",
  "timestamp": "...",
  "environment": "production",
  "checks": {
    "supabase": "ok"
  }
}
```

---

## 🔄 Paso 8: Configurar Deployments Automáticos

### 8.1 Deployments automáticos

Por defecto, Vercel despliega automáticamente cuando:
- Haces push a la rama `main` → **Production**
- Haces push a otras ramas → **Preview**

### 8.2 Configurar rama de producción

1. Ve a **Settings** → **Git**
2. Configura **Production Branch** como `main`
3. Opcional: Configura **Ignored Build Step** si necesitas saltar ciertos deployments

---

## 🛠️ Paso 9: Configuraciones Adicionales

### 9.1 Configurar Analytics (Opcional)

1. Ve a **Settings** → **Analytics**
2. Habilita Vercel Analytics si lo deseas
3. O integra Google Analytics

### 9.2 Configurar Logs

1. Ve a la pestaña **"Logs"** en tu proyecto
2. Puedes ver logs en tiempo real
3. Útil para debugging

### 9.3 Configurar Notificaciones

1. Ve a **Settings** → **Notifications**
2. Configura alertas por email para:
   - Deployments exitosos
   - Deployments fallidos
   - Errores en producción

---

## 🐛 Troubleshooting

### Problema: Build falla

**Solución:**
```bash
# Verifica los logs en Vercel
# Revisa errores comunes:
- Variables de entorno faltantes
- Errores de TypeScript
- Dependencias no instaladas
```

### Problema: Dominio no funciona

**Solución:**
1. Verifica los registros DNS (puede tardar hasta 24h)
2. Usa herramientas como `dig` o `nslookup`:
   ```bash
   dig inkterrier.app
   ```
3. Verifica que el dominio esté verificado en Vercel

### Problema: Variables de entorno no funcionan

**Solución:**
1. Verifica que las variables estén en **Production**
2. Asegúrate de que no tengan espacios extra
3. Haz un nuevo deployment después de agregar variables

### Problema: Errores de Supabase RLS

**Solución:**
1. Verifica las políticas RLS en Supabase
2. Asegúrate de que las políticas permitan acceso público donde sea necesario
3. Revisa los logs en Vercel para ver el error específico

### Problema: Webhook de Stripe no funciona

**Solución:**
1. Verifica que la URL del webhook sea correcta: `https://inkterrier.app/api/stripe/webhook`
2. Verifica que `STRIPE_WEBHOOK_SECRET` esté configurado correctamente
3. Prueba el webhook desde Stripe Dashboard

---

## 📝 Checklist Final

Antes de considerar el deployment completo:

- [ ] Código subido a GitHub
- [ ] Proyecto creado en Vercel
- [ ] Variables de entorno configuradas
- [ ] Dominio agregado y verificado
- [ ] Primer deployment exitoso
- [ ] Aplicación carga en `https://inkterrier.app`
- [ ] Health check funciona
- [ ] Conexión a Supabase funciona
- [ ] Webhook de Stripe configurado
- [ ] Emails de Resend funcionan
- [ ] No hay errores en la consola
- [ ] Logos se muestran correctamente
- [ ] Páginas de debug protegidas o eliminadas

---

## 🔗 Enlaces Útiles

- [Documentación de Vercel](https://vercel.com/docs)
- [Guía de Next.js en Vercel](https://vercel.com/docs/frameworks/nextjs)
- [Configuración de Dominios](https://vercel.com/docs/concepts/projects/domains)
- [Variables de Entorno](https://vercel.com/docs/concepts/projects/environment-variables)

---

## 📞 Soporte

Si tienes problemas:

1. Revisa los logs en Vercel Dashboard
2. Verifica la documentación de Vercel
3. Revisa los issues en GitHub (si aplica)
4. Contacta soporte de Vercel si es necesario

---

**¡Feliz deployment! 🎉**

