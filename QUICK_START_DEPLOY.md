# ⚡ Quick Start - Deployment en Vercel

## 🚀 Pasos Rápidos (5 minutos)

### 1. Verificar proyecto localmente
```bash
npm run verify
# O manualmente:
npm run build
```

### 2. Subir a GitHub
```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

### 3. Crear proyecto en Vercel
1. Ve a [vercel.com](https://vercel.com) → **Add New Project**
2. Conecta tu repositorio de GitHub
3. Selecciona el proyecto `web-inkterrier`
4. Framework: **Next.js** (auto-detectado)

### 4. Configurar Variables de Entorno

En Vercel → Settings → Environment Variables, agrega:

**Públicas:**
```
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
NEXT_PUBLIC_SITE_URL=https://inkterrier.app
```

**Privadas:**
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=noreply@inkterrier.app
NODE_ENV=production
```

### 5. Agregar Dominio
1. Vercel → Settings → Domains
2. Agrega: `inkterrier.app`
3. Configura DNS según instrucciones de Vercel

### 6. Deploy
1. Haz clic en **Deploy**
2. Espera a que termine (2-5 minutos)
3. ¡Listo! 🎉

---

## 🔗 URLs Importantes

- **Producción:** https://inkterrier.app
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Health Check:** https://inkterrier.app/api/health

---

## ⚠️ Importante

- ✅ Usa claves **LIVE** de Stripe (no test)
- ✅ Configura webhook de Stripe: `https://inkterrier.app/api/stripe/webhook`
- ✅ Verifica dominio en Resend para enviar emails
- ✅ DNS puede tardar hasta 24 horas en propagarse

---

Para más detalles, ver: `GUIA_DEPLOY_VERCEL.md`

