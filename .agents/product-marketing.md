# Product Marketing Context — Capelton México

> **Alcance estricto:** Este documento aplica **únicamente** al sitio web de México (`https://capeltonmexico.com`).  
> **Aislamiento:** No mezclar con ni modificar configuraciones, datos o componentes de Estados Unidos (`capelton.us`, `src/app/us/`, `src/components/us/`, `src/data/us-models.ts`, `src/config/site-us.ts`).

---

## 1. Empresa y Propuesta de Valor
- **Marca / Razón Social:** Capelton México — Capelton de México S.A. de C.V.
- **Dominio:** `https://capeltonmexico.com`
- **Ubicación de planta y oficinas:** Metepec, Estado de México (cobertura y envíos a los 32 estados de México).
- **Qué hace:** Fabricación directa, venta y renta flexible de oficinas móviles, casetas de vigilancia, dormitorios móviles, sanitarios, comedores industriales, minibodegas, consultorios móviles y edificios modulares a la medida.
- **Diferenciadores técnicos constructivos (verificados en sitio):**
  - Estructura y chasis de acero de alta resistencia con pintura automotriz y torres de nivelación perimetrales.
  - Muros de panel sándwich de 3” (lámina pintro blanco brillante, ignífugo y termoacústico).
  - Techo continuo de aluminio de una pieza (sin traslapes intermedios).
  - Ventanas de aluminio con cristal de 6 mm y mosquiteros.
  - Piso laminado SPC (aleación mineral / PVC) de alto tránsito.
  - Instalación eléctrica bajo especificación NOM (127V), iluminación LED y preparación/equipo Minisplit.
  - Garantía directa de fábrica y atención técnica sin intermediarios no autorizados.

---

## 2. Público Objetivo (B2B México)
- **Sectores:** Construcción e infraestructura civil, energía (eléctrica e hidrocarburos), minería, logística y parques industriales, manufactura, automotriz/retail (patios de servicio) e instituciones públicas/gobierno.
- **Compradores / Decisores:**
  - Residentes de obra, gerentes de proyecto y directores de operaciones (buscan rapidez de despliegue, dimensiones exactas, resistencia en campo y clima/confort).
  - Áreas de compras, procura y finanzas (evalúan esquema **Venta Directa vs. Renta Flexible**, disponibilidad inmediata, tiempos de entrega, factura/garantía y respaldo formal).
  - Seguridad patrimonial y RH / Seguridad e Higiene (enfocados en casetas 24/7, dormitorios, comedores, sanitarios y consultorios ocupacionales).

---

## 3. Catálogo y Modelos Clave (México)
- **Total de configuraciones en catálogo:** 30 modelos en 8 líneas (`src/data/products.json` y `src/data/categories.json`):
  1. **Oficinas Móviles** (8 modelos: `CM-3M`, `CM-4M`, `CM-6M`, `CM-8M`, `CM-10M` [insignia], `CM-12M`, `CM-14M`, `CM-17M`)
  2. **Casetas** (2 modelos: `CMVC-3M2`, `CMCV-6M2`)
  3. **Dormitorios Móviles** (7 modelos)
  4. **Sanitarios Móviles** (3 modelos)
  5. **Comedores Móviles** (3 modelos)
  6. **Minibodegas** (3 modelos)
  7. **Consultorios Móviles** (4 modelos)
  8. **Edificios Modulares / Proyectos a la medida** (multi-módulo sobre plano)
- **Top 6 modelos destacados en Home (`ModelsCatalog.tsx`):** `CMCV-6M2`, `CM-6M`, `CM-8M`, `CMDBC-6M`, `CML-6X16`, `CM-10M`.
- **Fichas técnicas:** Los 30 modelos cuentan con ficha técnica PDF en `/fichas-tecnicas/`, visualizada mediante `ProtectedPdfModal` (modo consulta segura en pantalla).

---

## 4. Objetivos de Conversión y Canales Oficiales
El sitio de México opera sin pasarela e-commerce ni precios públicos fijos; todas las cotizaciones se cierran por atención consultiva directa:

- **Canal 1 — Venta Directa y Fabricación a la Medida:**
  - Teléfono / WhatsApp Ventas: `55 2964 0104` (`+52 55 2964 0104`)
  - Link WhatsApp: `https://wa.link/n81wvt`
  - Correo: `ventas@capeltonmexico.com`
- **Canal 2 — Renta Flexible por Proyecto:**
  - Teléfono / WhatsApp Rentas: `55 7948 3632` (`+52 55 7948 3632`)
  - Link WhatsApp: `https://wa.link/x5qgqf`
- **Telemetría / GTM (`src/lib/gtm.ts` y `src/lib/analytics.ts`):**
  - Conversión principal rastreada via `window.dataLayer` (GTM -> GA4 y Google Ads): `whatsapp_click`, `whatsapp_ventas_conversion`, `whatsapp_rentas_conversion`, `generate_lead`, `contact`, y clics telefónicos `tel:` con deduplicación por sesión (`sessionStorage`).

---

## 5. Prueba Social, Clientes y Distribución Autorizada
- **Clientes verificados (logos en sitio):** CFE, SEMAR, Tren Maya, Liverpool, Michelin, Bayer, Cemex, Bosch, ICA Fluor, Engie, Poder Judicial, Steren.
- **Casos entregados destacados:** Campamento CFE (Presa Peñitas, Chis.), SEMAR (Aeropuerto AIFA CM-17M), Michelin Car Center (Polanco, CDMX), Liverpool Car Center (Polanco, CDMX), entre otros proyectos concluidos y entregados.
- **Red de distribución autorizada:** VEXON (Distribución y Logística de Módulos) — Metepec / Valle de Toluca, Estado de México.
- **Redes sociales oficiales:**
  - Instagram: `https://www.instagram.com/capelton_co/` (`@capelton_co`)
  - Facebook: `https://www.facebook.com/capeltonmexico/`

---

## 6. Arquitectura de Páginas en México (para CRO)
- **Home (`/`):** `Hero` (headline + render `CM-10M` + CTA Cotizar / Explorar) → `AppleScrollytelling` (anatomía técnica) → `DuoSwitcher` (comparador interactivo de 2 modelos) → `CategoryGrid` (8 líneas) → `ModelsCatalog` (Top 6 + catálogo colapsable de 30 modelos) → `CustomProjectsBanner` → `ClientsAndDistributors` (logos, casos entregados, VEXON) → `VentaRentaSection` (Venta vs. Renta) → `InstagramCommsConsole` (3 reels).
- **Fichas de Modelo (`/modelos/[slug]`):** Barra secundaria fija + Galería + Métricas (Dimensiones, Peso Neto, Carga Máxima, Aforo) + CTAs Venta/Renta + Botón `Consultar Ficha Técnica Oficial` (`ProtectedPdfModal`) + Equipamiento + Relacionados.
- **Categorías (`/categorias/[slug]`)** y **Nosotros (`/nosotros`)**.
- **Navegación persistente:** `Navbar` (CTAs Llamar, Ventas, Rentas) + `WhatsAppBubble` flotante (selector Ventas / Rentas).
