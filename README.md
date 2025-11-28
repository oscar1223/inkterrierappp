# InkTerrier - CRM para Estudios de Tatuajes

Plataforma CRM diseñada para estudios de tatuajes y tatuadores individuales.

## 🚀 Comenzar

### Prerequisitos

- Node.js 18.0 o superior
- npm, yarn o pnpm
- Una cuenta de [Supabase](https://supabase.com)

### Configuración

1. **Instalar dependencias**

```bash
npm install
# o
yarn install
# o
pnpm install
```

2. **Configurar variables de entorno**

Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Luego edita `.env.local` y añade tus credenciales de Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
```

3. **Configurar la base de datos en Supabase**

Ejecuta el siguiente SQL en el editor SQL de Supabase:

```sql
-- Crear tabla de tatuadores
CREATE TABLE tattoo_artists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  name TEXT NOT NULL,
  commission_percentage DECIMAL(5,2) NOT NULL CHECK (commission_percentage >= 0 AND commission_percentage <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE tattoo_artists ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad
-- Los usuarios pueden ver su propio perfil
CREATE POLICY "Los usuarios pueden ver su propio perfil"
  ON tattoo_artists FOR SELECT
  USING (auth.uid() = user_id);

-- Los usuarios pueden insertar su propio perfil
CREATE POLICY "Los usuarios pueden crear su propio perfil"
  ON tattoo_artists FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Los usuarios pueden actualizar su propio perfil
CREATE POLICY "Los usuarios pueden actualizar su propio perfil"
  ON tattoo_artists FOR UPDATE
  USING (auth.uid() = user_id);
```

4. **Ejecutar el servidor de desarrollo**

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
web-inkterrier/
├── app/
│   ├── actions/          # Server Actions
│   ├── crm/             # Página CRM
│   ├── dashboard/       # Dashboard principal
│   │   └── profile/     # Página de perfil
│   ├── login/           # Página de login
│   ├── globals.css      # Estilos globales
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página de inicio
├── components/          # Componentes reutilizables
│   ├── AuthForm.tsx
│   └── ArtistProfileForm.tsx
├── lib/                 # Utilidades
│   ├── supabase-browser.ts
│   └── supabase-server.ts
└── middleware.ts        # Middleware de autenticación
```

## 🔐 Características

- ✅ Autenticación con Supabase
- ✅ Middleware de protección de rutas
- ✅ Gestión de perfiles de tatuadores
- ✅ UI moderna con Tailwind CSS
- ✅ TypeScript
- ✅ Next.js 14 con App Router

## 🛠️ Tecnologías

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📝 Notas

Este proyecto usa:
- **App Router** de Next.js 14
- **Server Components** por defecto
- **Server Actions** para mutaciones de datos
- **Row Level Security (RLS)** en Supabase para seguridad de datos

## 🐛 Solución de Problemas

### El proyecto no inicia

1. Verifica que tienes Node.js 18+ instalado: `node --version`
2. Elimina `node_modules` y reinstala: `rm -rf node_modules && npm install`
3. Verifica que el archivo `.env.local` existe y tiene las credenciales correctas

### Errores de autenticación

1. Verifica que las credenciales de Supabase en `.env.local` son correctas
2. Verifica que las tablas están creadas en Supabase
3. Verifica que las políticas RLS están habilitadas

### Errores de base de datos

1. Verifica que ejecutaste el script SQL de configuración
2. Verifica que las políticas RLS están correctamente configuradas
3. Revisa los logs en el dashboard de Supabase

