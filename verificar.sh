#!/bin/bash

# Script de verificación para InkTerrier
# Ejecutar con: bash verificar.sh

echo "🔍 Verificando configuración de InkTerrier..."
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Contador de errores
ERRORS=0
WARNINGS=0

# Función para verificar archivos
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ $1 - FALTA${NC}"
        ((ERRORS++))
    fi
}

# Función para verificar directorios
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✅ $1/${NC}"
    else
        echo -e "${RED}❌ $1/ - FALTA${NC}"
        ((ERRORS++))
    fi
}

echo "📁 Verificando archivos de configuración..."
check_file "package.json"
check_file "tsconfig.json"
check_file "next.config.js"
check_file "tailwind.config.js"
check_file "postcss.config.js"
check_file ".eslintrc.json"
check_file ".gitignore"
check_file ".env.local"
check_file "middleware.ts"
echo ""

echo "📂 Verificando estructura de carpetas..."
check_dir "app"
check_dir "app/actions"
check_dir "app/dashboard"
check_dir "app/dashboard/profile"
check_dir "app/login"
check_dir "app/crm"
check_dir "components"
check_dir "lib"
echo ""

echo "📄 Verificando archivos de aplicación..."
check_file "app/layout.tsx"
check_file "app/globals.css"
check_file "app/page.tsx"
check_file "app/login/page.tsx"
check_file "app/dashboard/page.tsx"
check_file "app/dashboard/profile/page.tsx"
check_file "app/crm/page.tsx"
check_file "app/actions/profile-actions.ts"
echo ""

echo "🔧 Verificando componentes..."
check_file "components/AuthForm.tsx"
check_file "components/ArtistProfileForm.tsx"
echo ""

echo "📚 Verificando utilidades..."
check_file "lib/supabase-browser.ts"
check_file "lib/supabase-server.ts"
echo ""

echo "📖 Verificando documentación..."
check_file "README.md"
check_file "INSTRUCCIONES.md"
check_file "RESUMEN-PROBLEMAS.md"
check_file "CHECKLIST-INICIO.md"
check_file "supabase-setup.sql"
echo ""

echo "🔑 Verificando variables de entorno..."
if [ -f ".env.local" ]; then
    if grep -q "NEXT_PUBLIC_SUPABASE_URL" .env.local; then
        if grep -q "tu_url_de_supabase" .env.local; then
            echo -e "${YELLOW}⚠️  .env.local contiene valores de ejemplo${NC}"
            echo -e "${YELLOW}   Debes reemplazar con tus credenciales reales de Supabase${NC}"
            ((WARNINGS++))
        else
            echo -e "${GREEN}✅ NEXT_PUBLIC_SUPABASE_URL está configurado${NC}"
        fi
    else
        echo -e "${RED}❌ Falta NEXT_PUBLIC_SUPABASE_URL en .env.local${NC}"
        ((ERRORS++))
    fi
    
    if grep -q "NEXT_PUBLIC_SUPABASE_ANON_KEY" .env.local; then
        if grep -q "tu_clave_anonima" .env.local; then
            echo -e "${YELLOW}⚠️  .env.local contiene valores de ejemplo${NC}"
            echo -e "${YELLOW}   Debes reemplazar con tus credenciales reales de Supabase${NC}"
            ((WARNINGS++))
        else
            echo -e "${GREEN}✅ NEXT_PUBLIC_SUPABASE_ANON_KEY está configurado${NC}"
        fi
    else
        echo -e "${RED}❌ Falta NEXT_PUBLIC_SUPABASE_ANON_KEY en .env.local${NC}"
        ((ERRORS++))
    fi
fi
echo ""

echo "📦 Verificando node_modules..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ node_modules instalado${NC}"
else
    echo -e "${YELLOW}⚠️  node_modules no encontrado - Ejecuta: npm install${NC}"
    ((WARNINGS++))
fi
echo ""

echo "🔍 Verificando versión de Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
    
    # Extraer número de versión mayor
    NODE_MAJOR=$(echo $NODE_VERSION | sed 's/v\([0-9]*\).*/\1/')
    if [ "$NODE_MAJOR" -lt 18 ]; then
        echo -e "${RED}❌ Necesitas Node.js 18 o superior${NC}"
        ((ERRORS++))
    fi
else
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    ((ERRORS++))
fi
echo ""

# Resumen
echo "═════════════════════════════════════════"
echo ""
if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo -e "${GREEN}✅ ¡TODO ESTÁ PERFECTO!${NC}"
    echo ""
    echo "Próximos pasos:"
    echo "1. Si no has instalado dependencias: npm install"
    echo "2. Configura la base de datos en Supabase (ver supabase-setup.sql)"
    echo "3. Ejecuta: npm run dev"
    echo "4. Abre: http://localhost:3000"
elif [ $ERRORS -eq 0 ]; then
    echo -e "${YELLOW}⚠️  HAY $WARNINGS ADVERTENCIAS${NC}"
    echo ""
    echo "El proyecto debería funcionar, pero revisa las advertencias arriba."
else
    echo -e "${RED}❌ HAY $ERRORS ERRORES${NC}"
    if [ $WARNINGS -gt 0 ]; then
        echo -e "${YELLOW}⚠️  Y $WARNINGS ADVERTENCIAS${NC}"
    fi
    echo ""
    echo "Revisa los errores arriba antes de continuar."
    echo "Consulta INSTRUCCIONES.md para más ayuda."
fi
echo ""
echo "═════════════════════════════════════════"
echo ""
echo "📚 Documentación disponible:"
echo "  - INSTRUCCIONES.md (Guía completa en español)"
echo "  - CHECKLIST-INICIO.md (Lista de verificación paso a paso)"
echo "  - RESUMEN-PROBLEMAS.md (Todos los problemas corregidos)"
echo "  - README.md (Documentación técnica)"
