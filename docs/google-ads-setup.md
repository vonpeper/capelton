# Google Ads KPIs (CMS) — Guía de configuración

Sección del CMS: **/cms?tab=gads** ("Google Ads KPIs"). Muestra KPIs de **una** cuenta de
Google Ads (sitio de México, MXN). Es **solo lectura**: el código únicamente ejecuta consultas
GAQL `SELECT` vía `googleAds:searchStream` (REST API **v26**); no existe ninguna mutación.

> **Requisito de despliegue:** los endpoints `/api/google-ads/*` son Route Handlers de Next.js.
> Solo existen cuando el sitio corre como servidor Node (`output: "standalone"` / Docker).
> En el export estático (`STATIC_EXPORT=true`) no existen y la sección muestra
> «No disponible en este despliegue».

---

## 0. Cambio importante de Google (sep-2026): ya no hay developer token

Desde el **9-sep-2026** Google retiró los *developer tokens* de la Google Ads API. El nivel de
acceso ahora lo determina **el proyecto de Google Cloud dueño del OAuth client**:

| Nivel | Cómo se obtiene | Uso |
|---|---|---|
| Test | Al habilitar la API | Solo cuentas de prueba |
| **Explorer** | Solicitud en Cloud Console (aprobación automática) | **2,880 operaciones/día en cuentas reales — suficiente aquí** |
| Basic / Standard | Requiere verificación de marca | No es necesario |

Ya **no se requiere cuenta MCC** para obtener acceso. La variable `GOOGLE_ADS_DEVELOPER_TOKEN`
se conserva solo por compatibilidad: si está definida se envía el encabezado (Google lo ignora
y una versión futura lo rechazará). **Recomendado: dejarla vacía.**

---

## 1. Proyecto de Google Cloud (con facturación)

1. Entra a <https://console.cloud.google.com/> con una cuenta de Google de la empresa.
2. Crea un proyecto, p. ej. `capelton-ads-kpis`.
3. **Vincula una cuenta de facturación** (Billing). Google rechaza la solicitud de acceso a
   proyectos en *free trial* o sin facturación. La API no tiene costo; solo se exige la vinculación.

## 2. Habilitar la Google Ads API y pedir Explorer access

1. *APIs & Services › Library* → busca **Google Ads API** → **Enable**.
2. Ve a <https://console.cloud.google.com/google/ads-apis/overview> (Google Ads API › Overview).
3. Solicita **Explorer access**. Normalmente se aprueba de forma automática.
   - Sin este paso la API responde `CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION` y la sección
     muestra el error «solo tiene acceso de prueba».

## 3. Pantalla de consentimiento OAuth

1. *APIs & Services › OAuth consent screen* (o *Google Auth Platform › Branding/Audience*).
2. Tipo de usuario:
   - **Internal** si la empresa usa Google Workspace y quien autoriza pertenece al dominio; o
   - **External** y después **Publish app → In production**.
3. **Importante:** si la app queda en estado **Testing**, el refresh token **caduca a los 7 días**
   y la sección mostrará «El acceso a Google Ads expiró».
4. En *Data access / Scopes* agrega `https://www.googleapis.com/auth/adwords`.

## 4. OAuth client

1. *APIs & Services › Credentials › Create credentials › OAuth client ID*.
2. Tipo: **Web application**.
3. *Authorized redirect URIs*: `https://developers.google.com/oauthplayground`
4. Guarda el **Client ID** y el **Client secret** → `GOOGLE_ADS_CLIENT_ID` y `GOOGLE_ADS_CLIENT_SECRET`.

## 5. Refresh token (OAuth Playground)

1. Abre <https://developers.google.com/oauthplayground>.
2. Engrane (⚙️, arriba a la derecha) → marca **Use your own OAuth credentials** → pega Client ID
   y Client secret.
3. En *Step 1*, en el cuadro «Input your own scopes», escribe
   `https://www.googleapis.com/auth/adwords` → **Authorize APIs**.
4. Inicia sesión con un usuario que **tenga acceso a la cuenta de Google Ads** (basta con acceso
   de solo lectura) y acepta.
5. En *Step 2* → **Exchange authorization code for tokens**. Copia el **Refresh token**
   → `GOOGLE_ADS_REFRESH_TOKEN`.
6. (Opcional) En Google Ads › Admin › Acceso, verifica que ese usuario tenga al menos rol de
   *Solo lectura*.

El refresh token deja de funcionar si: el usuario revoca el acceso, cambia su contraseña (en
algunos casos), la app está en *Testing* (7 días), o pasan 6 meses sin uso. Para renovarlo,
repite este paso.

## 6. IDs de cuenta

- `GOOGLE_ADS_CUSTOMER_ID`: el ID de la cuenta de Google Ads de México, **10 dígitos sin guiones**
  (`123-456-7890` → `1234567890`). Se ve arriba a la derecha en ads.google.com.
- `GOOGLE_ADS_LOGIN_CUSTOMER_ID`: **solo** si el usuario del paso 5 accede a la cuenta a través
  de un administrador (MCC). Pon el ID del MCC, sin guiones. Si el acceso es directo, déjala vacía.
- La cuenta debe estar en **MXN**. Si no, la sección muestra un error de moneda (no convierte).

## 7. Leads (opcional): `GOOGLE_ADS_LEAD_ACTION_IDS`

Un lead se cuenta como la conversión de una acción cuya categoría sea
`SUBMIT_LEAD_FORM`, `PHONE_CALL_LEAD` o `MESSAGE_LEAD`, **más** las acciones cuyos IDs pongas aquí
(unión). En la API v26 **no existe** la categoría genérica `LEAD`; `QUALIFIED_LEAD` y
`CONVERTED_LEAD` se excluyen a propósito para no contar dos veces el mismo lead, e
`IMPORTED_LEAD` también.

Para obtener el ID de una acción: Google Ads › Objetivos › Conversiones › Resumen → abre la
acción; el ID es el parámetro `ctId=` de la URL. Varias se separan con comas: `111,222`.

Si no hay ninguna acción de lead, Leads/CPL/Tasa de lead se muestran como «Sin dato» con un aviso.

## 8. Variables de entorno (servidor)

```bash
# Obligatorias
CMS_ADMIN_SECRET=...                 # también exigida por /api/google-ads/* (sin ella: 401 siempre)
GOOGLE_ADS_CLIENT_ID=...
GOOGLE_ADS_CLIENT_SECRET=...
GOOGLE_ADS_REFRESH_TOKEN=...
GOOGLE_ADS_CUSTOMER_ID=1234567890
# Opcionales
GOOGLE_ADS_LOGIN_CUSTOMER_ID=        # solo MCC
GOOGLE_ADS_LEAD_ACTION_IDS=          # p. ej. 111,222
GOOGLE_ADS_DEVELOPER_TOKEN=          # obsoleto; dejar vacío
```

No tienen valores de respaldo en el código. Nunca se exponen al navegador (sin prefijo
`NEXT_PUBLIC_`). Reinicia el servidor tras cambiarlas.

**Autenticación:** los endpoints exigen la sesión del CMS (`isCmsAuthorized`) **y** que el token
enviado sea exactamente `CMS_ADMIN_SECRET`. Para iniciar sesión en el CMS con el token del
servidor, el login debe hacerse contra `/api/cms/auth/login` en el mismo despliegue standalone.

## 9. Verificación rápida

```bash
curl -s -H "Authorization: Bearer $CMS_ADMIN_SECRET" \
  "https://<host>/api/google-ads/campaigns" | head -c 400
curl -s -H "Authorization: Bearer $CMS_ADMIN_SECRET" \
  "https://<host>/api/google-ads/kpis?start=2026-11-16&end=2026-11-22&groupBy=total&compare=true" | head -c 600
```

---

## 10. Despliegue en producción (Opción B: Nginx + Contenedor API dedicado)

En la Opción B, Nginx sigue sirviendo el sitio estático oficial `out/` y Traefik sigue apuntando únicamente a Nginx. Se agrega un contenedor interno (`capelton-api`) en la misma red `prosuite` para atender las rutas que requieren Node.js:

1. **Configurar variables en el VPS (`/opt/stacks/capelton/api.env`):**
   Copia la plantilla `deploy/capelton-api.env.example` hacia `/opt/stacks/capelton/api.env` en el servidor con permisos `600` (root:root):
   - Credenciales del CMS (`CMS_ADMIN_SECRET`, `CMS_ADMIN_EMAIL`, `CMS_ADMIN_PASSWORD_HASH` o `CMS_ADMIN_PASSWORD`, `CLOUDFLARE_TURNSTILE_SECRET_KEY`).
   - Credenciales de Google Ads (`GOOGLE_ADS_CLIENT_ID`, `GOOGLE_ADS_CLIENT_SECRET`, `GOOGLE_ADS_REFRESH_TOKEN`, `GOOGLE_ADS_CUSTOMER_ID`).

2. **Instalar el Quadlet de API (`deploy/capelton-api.container`):**
   ```bash
   sudo cp deploy/capelton-api.container /etc/containers/systemd/
   sudo systemctl daemon-reload
   sudo systemctl start capelton-api
   sudo systemctl status capelton-api
   ```

3. **Actualizar la configuración de Nginx en el servidor:**
   Copia el archivo `deploy/nginx-default.conf` a `/opt/stacks/capelton/nginx/default.conf` y recarga Nginx:
   ```bash
   # Dentro del VPS:
   podman exec -it capelton nginx -s reload
   ```
   *(Gracias al uso de `resolver 10.89.0.1` con variables dinámicas, Nginx arranca y recarga de forma segura incluso si el contenedor `capelton-api` tarda en iniciar).*

4. **Sincronizar el frontend estático:**
   Ejecuta `./scripts/deploy-production.sh` normalmente para publicar la nueva UI del CMS con la pestaña Google Ads KPIs.

---

## Notas técnicas

### API
- `GET /api/google-ads/kpis?start&end&kpis&groupBy=total|campaign|day&compare&refresh&campaignIds`
- `GET /api/google-ads/campaigns` → `{ campanas: [{ id, nombre, estado, canal }] }`
- Fechas `YYYY-MM-DD`, `start ≤ end`, sin fechas futuras (según la zona horaria de la cuenta,
  respaldo `America/Mexico_City`), rango máximo 400 días.
- Errores en español con `codigo`: `NO_AUTORIZADO`, `PARAMETROS`, `CONFIGURACION`,
  `TOKEN_EXPIRADO`, `SIN_PERMISOS`, `NIVEL_ACCESO`, `CUOTA`, `MONEDA`, `CONSULTA`, `RED`, `DESCONOCIDO`.

### Caché
- En memoria (`Map` en `globalThis`), TTL **10 min**. Clave: cuenta + periodo + filtros de
  campaña. Los datos crudos se piden una sola vez por periodo (campaña × día) y la agrupación se
  calcula en memoria, así que tarjetas, tabla y tendencia del mismo periodo cuestan una consulta.
- Datos de la cuenta y acciones de lead: TTL 1 h.
- `refresh=true` fuerza la consulta como máximo **1 vez por minuto** por clave; si se excede,
  se devuelven los datos en caché con un aviso.
- Solo funciona en un proceso Node de larga vida (standalone). En serverless o export estático
  no hay caché compartida.

### Cálculos
- Los KPIs derivados (CTR, CPC, CPM, CPA, tasas, ROAS, CPL) se calculan **siempre** a partir de
  los totales del grupo, nunca promediando tasas.
- Sin dato → `null` («Sin dato»), nunca 0. CPL es `null` si leads = 0.
- **Cuota de impresiones** (no sumable): para cada fila campaña×día con cuota reportada,
  impresiones elegibles = impresiones / cuota. Cuota del grupo = Σ impresiones / Σ elegibles.
  Las cuotas perdidas (presupuesto/ranking) se ponderan por esas mismas impresiones elegibles.
  Solo campañas de búsqueda reportan estas métricas.
- Conversiones = `metrics.conversions` (acciones primarias, las que optimiza Google Ads).
- Los últimos 2–3 días pueden cambiar por atribución retrasada (la UI lo advierte).
