#!/bin/bash

# Script de verificación pre-deployment
# Ejecutar antes de hacer deploy a Vercel

set -e

echo "🔍 Verificando proyecto antes de deployment..."
echo ""

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Función para verificar archivo
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅ $1 existe${NC}"
    else
        echo -e "${RED}❌ $1 no encontrado${NC}"
        ((ERRORS++))
    fi
}

# Función para verificar comando
check_command() {
    if command -v "$1" &> /dev/null; then
        echo -e "${GREEN}✅ $1 instalado${NC}"
    else
        echo -e "${YELLOW}⚠️  $1 no encontrado (puede ser opcional)${NC}"
        ((WARNINGS++))
    fi
}

echo "📦 Verificando archivos del proyecto..."
check_file "package.json"
check_file "next.config.js"
check_file "tsconfig.json"
check_file ".gitignore"
echo ""

echo "🔧 Verificando comandos necesarios..."
check_command "node"
check_command "npm"
echo ""

echo "📋 Verificando versión de Node.js..."
NODE_VERSION=$(node --version)
NODE_MAJOR=$(echo $NODE_VERSION | sed 's/v\([0-9]*\).*/\1/')
echo "Node.js: $NODE_VERSION"

if [ "$NODE_MAJOR" -lt 18 ]; then
    echo -e "${RED}❌ Necesitas Node.js 18 o superior${NC}"
    ((ERRORS++))
else
    echo -e "${GREEN}✅ Versión de Node.js compatible${NC}"
fi
echo ""

echo "📦 Verificando dependencias..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ node_modules instalado${NC}"
else
    echo -e "${YELLOW}⚠️  node_modules no encontrado - Ejecuta: npm install${NC}"
    ((WARNINGS++))
fi
echo ""

echo "🔨 Intentando build del proyecto..."
if npm run build > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Build exitoso${NC}"
else
    echo -e "${RED}❌ Build falló - Revisa los errores arriba${NC}"
    echo "Ejecuta 'npm run build' manualmente para ver los errores"
    ((ERRORS++))
fi
echo ""

echo "🔍 Verificando archivos críticos..."
check_file "app/layout.tsx"
check_file "app/page.tsx"
check_file "lib/supabase-server.ts"
check_file "lib/stripe.ts"
echo ""

echo "⚠️  Verificando páginas de debug..."
DEBUG_PAGES=(
    "app/book/debug/page.tsx"
    "app/book/test/page.tsx"
    "app/test-db/page.tsx"
    "app/test-flow/page.tsx"
)

for page in "${DEBUG_PAGES[@]}"; do
    if [ -f "$page" ]; then
        echo -e "${YELLOW}⚠️  $page existe - Considera protegerlo o eliminarlo en producción${NC}"
        ((WARNINGS++))
    fi
done
echo ""

echo "📝 Verificando variables de entorno..."
if [ -f ".env.example" ]; then
    echo -e "${GREEN}✅ .env.example existe${NC}"
    echo ""
    echo "Variables requeridas en Vercel:"
    echo "  - NEXT_PUBLIC_SUPABASE_URL"
    echo "  - NEXT_PUBLIC_SUPABASE_ANON_KEY"
    echo "  - STRIPE_SECRET_KEY"
    echo "  - STRIPE_WEBHOOK_SECRET"
    echo "  - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"
    echo "  - RESEND_API_KEY"
    echo "  - RESEND_FROM_EMAIL"
    echo "  - NEXT_PUBLIC_SITE_URL (https://inkterrier.app)"
else
    echo -e "${YELLOW}⚠️  .env.example no encontrado${NC}"
    ((WARNINGS++))
fi
echo ""

# Resumen
echo "═════════════════════════════════════════"
echo "📊 RESUMEN"
echo "═════════════════════════════════════════"
echo -e "${GREEN}✅ Verificaciones exitosas${NC}"
echo -e "${YELLOW}⚠️  Advertencias: $WARNINGS${NC}"
echo -e "${RED}❌ Errores: $ERRORS${NC}"
echo ""

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ Proyecto listo para deployment!${NC}"
    echo ""
    echo "Próximos pasos:"
    echo "1. Sube el código a GitHub"
    echo "2. Crea un proyecto en Vercel"
    echo "3. Configura las variables de entorno"
    echo "4. Agrega el dominio inkterrier.app"
    echo "5. Haz el deployment"
    exit 0
else
    echo -e "${RED}❌ Hay errores que deben corregirse antes del deployment${NC}"
    exit 1
fi

