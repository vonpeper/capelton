#!/usr/bin/env bash
# scripts/deploy-production.sh — Despliegue oficial a capeltonmexico.com
set -euo pipefail

echo "=========================================================="
echo "  🚀 INICIANDO DESPLIEGUE A PRODUCCIÓN: capeltonmexico.com"
echo "  Directivas: prelaunchMode=false, noIndex=false"
echo "=========================================================="

# 1. Limpieza de caché previa para forzar nuevos hashes de chunks
echo "-> 1. Limpiando caché anterior (.next, out)..."
rm -rf .next out

# 2. Compilación estática Next.js para producción oficial (indexable por Google, dominio canónico capeltonmexico.com)
echo "-> 2. Compilando aplicación Next.js para producción oficial..."
NEXT_PUBLIC_PRELAUNCH_MODE=false \
NEXT_PUBLIC_NO_INDEX=false \
NEXT_PUBLIC_SITE_DOMAIN=capeltonmexico.com \
STATIC_EXPORT=true \
npm run build

# 3. Sincronización a servidor remoto (propodvps1) en /opt/stacks/capelton/site/
REMOTE_HOST="propodvps1"
REMOTE_DEST="/opt/stacks/capelton/site/"

echo "-> 3. Sincronizando archivos estáticos hacia producción ${REMOTE_HOST}:${REMOTE_DEST}..."
rsync -avz --delete --exclude=prev --exclude='*.tar.gz' out/ "${REMOTE_HOST}:${REMOTE_DEST}"

# 4. Desmantelamiento de prev.capeltonmexico.com (se retira todo el contenido para que no tenga nada)
echo "-> 4. Vaciando entorno previo prev.capeltonmexico.com..."
ssh "${REMOTE_HOST}" "rm -rf /opt/stacks/capelton/site/prev/* /opt/stacks/capelton/site/prev/.* 2>/dev/null || true; mkdir -p /opt/stacks/capelton/site/prev; echo '<!DOCTYPE html><html><body></body></html>' > /opt/stacks/capelton/site/prev/index.html"

echo "=========================================================="
echo "  ✅ SITIO OFICIAL PUBLICADO EXITOSAMENTE EN capeltonmexico.com"
echo "  ✅ prev.capeltonmexico.com ha sido desmantelado y vaciado"
echo "=========================================================="
