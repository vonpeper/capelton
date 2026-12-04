# Capelton México - Plataforma Web & CMS

Sitio oficial y panel de administración CMS de Capelton México, desarrollado con **Next.js 15**, **React 19**, **Tailwind CSS** y autenticación blindada con **Cloudflare Turnstile**.

---

## 🛡️ Seguridad y Autenticación del CMS

El sistema de autenticación del CMS implementa una arquitectura segura de validación exclusiva en backend:

1. **Sin credenciales en el cliente**: Ningún correo, contraseña, sal o hash de administración está presente en el código ni en el bundle JavaScript enviado al navegador.
2. **Validación exclusiva en Backend (`/api/cms/auth/login`)**:
   - Validación criptográfica del token de Cloudflare Turnstile con el endpoint oficial `https://challenges.cloudflare.com/turnstile/v0/siteverify`.
   - Comparación de credenciales en el servidor utilizando tiempo constante (`timingSafeEqual`).
   - Mitigación activa de fuerza bruta (bloqueo por 15 minutos tras 5 intentos fallidos consecutivos).
3. **Formulario de Login Limpio**:
   - Estados iniciales limpios (`value=""`).
   - Atributos estándar de autocompletado (`autoComplete="username"` y `autoComplete="current-password"`).
   - Botón de envío deshabilitado de forma reactiva hasta completar exitosamente la comprobación de Cloudflare Turnstile y los campos requeridos.

---

## 🌐 Configuración de Cloudflare Turnstile

### 1. Validación de Dominios Autorizados
Para que el widget de Cloudflare Turnstile funcione correctamente sin mostrar un contenedor vacío o error `Domain not authorized`, los dominios donde se ejecute la aplicación deben estar explícitamente autorizados en el panel de Cloudflare:

1. Ingresa a [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Turnstile**.
2. Selecciona tu widget o haz clic en **Add Widget**.
3. En la sección **Domains / Dominios**, añade:
   - `localhost` (para desarrollo local)
   - `127.0.0.1` (para pruebas locales por IP)
   - `prev.capeltonmexico.com` (para entorno de staging / preview)
   - `capeltonmexico.com` (para producción)
   - `www.capeltonmexico.com`
4. Selecciona el modo de widget deseado (recomendado: **Managed**).
5. Copia la **Site Key** pública y la **Secret Key** privada en tus variables de entorno.

### 2. Claves Oficiales de Prueba de Cloudflare (Desarrollo y Testing)
Cloudflare proporciona claves dummy de prueba para desarrollo local y pipelines de integración continua:

| Tipo de Prueba | Site Key (Pública) | Secret Key (Privada) | Comportamiento |
| :--- | :--- | :--- | :--- |
| **Pase Exitoso (Recomendada en Dev)** | `1x00000000000000000000AA` | `1x0000000000000000000000000000000AA` | Pasa siempre la verificación automáticamente con checkbox visible. |
| **Bloqueo / Fallo Permanente** | `2x00000000000000000000AB` | `2x0000000000000000000000000000000AB` | Falla siempre con error de cliente. |
| **Desafío Interactivo Forzado** | `3x00000000000000000000FF` | `3x0000000000000000000000000000000FF` | Presenta siempre un desafío interactivo para el usuario. |

> **Nota**: Si `NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY` no se define en el entorno local, la aplicación utiliza automáticamente la clave de prueba `1x00000000000000000000AA` como valor seguro por defecto.

---

## ⚙️ Variables de Entorno (`.env.local`)

Copia el archivo de ejemplo para configurar tus variables locales:
```bash
cp .env.example .env.local
```

Variables principales:
```env
# Cloudflare Turnstile
NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY=1x00000000000000000000AA
CLOUDFLARE_TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA

# Autenticación CMS Backend
CMS_ADMIN_EMAIL=admin@capeltonmexico.com
CMS_ADMIN_SECRET=Capelton2026!Admin
```

---

## 🚀 Comandos del Proyecto

- **Modo Desarrollo**:
  ```bash
  npm run dev
  ```
- **Compilación Standalone (Producción con API Routes)**:
  ```bash
  npm run build
  npm start
  ```
- **Compilación Estática para Nginx**:
  ```bash
  STATIC_EXPORT=true npm run build
  ```
- **Despliegue a Producción**:
  ```bash
  npm run deploy:production
  ```
