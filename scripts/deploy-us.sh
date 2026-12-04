#!/usr/bin/env bash
# scripts/deploy-us.sh — Build y verificación para capelton.us
set -euo pipefail

echo "=========================================================="
echo "  🚀 COMPILANDO Y VERIFICANDO CAPELTON US (capelton.us)"
echo "  Directivas: Native English, Imperial Units, B2B RFQ"
echo "=========================================================="

echo "-> 1. Limpiando caché anterior..."
rm -rf .next out

echo "-> 2. Compilando aplicación estática para capelton.us..."
NEXT_PUBLIC_PRELAUNCH_MODE=false \
NEXT_PUBLIC_NO_INDEX=false \
NEXT_PUBLIC_SITE_DOMAIN=capelton.us \
STATIC_EXPORT=true \
npm run build

echo "-> 3. Verificando artefactos estáticos generados en out/..."
if [ -f "out/us.html" ] && [ -f "out/us/index.html" ]; then
  echo "  ✓ out/us.html generado con éxito."
  echo "  ✓ out/us/index.html disponible para compatibilidad de trailing slash."
else
  echo "  ✗ Error: out/us.html no fue generado."
  exit 1
fi

echo "=========================================================="
echo "  ✅ BUILD DE CAPELTON US EXITOSO Y LISTO PARA NGINX"
echo "=========================================================="
