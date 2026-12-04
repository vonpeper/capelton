"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  Send,
  Radio,
  FileText,
  Search,
  Copy,
  Check,
  Globe,
  Sliders,
  Sparkles,
  Layers,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Users,
  MousePointerClick,
} from "lucide-react";
import { sendGTMEvent, trackWhatsAppClick, trackPhoneCallClick } from "@/lib/gtm";
import { GOOGLE_CONFIG } from "@/config/google";

interface DataLayerEvent {
  event?: string;
  [key: string]: any;
}

/**
 * Serializador seguro contra estructuras circulares y nodos del DOM inyectados por Google Tag Manager.
 */
function safeJsonStringify(obj: any, indent = 2): string {
  try {
    const seen = new WeakSet();
    return JSON.stringify(
      obj,
      (key, value) => {
        if (typeof value === "object" && value !== null) {
          if (
            (typeof Node !== "undefined" && value instanceof Node) ||
            (typeof window !== "undefined" && (window as any).Node && value instanceof (window as any).Node)
          ) {
            const el = value as HTMLElement;
            const tag = el.tagName ? `<${el.tagName.toLowerCase()}>` : "Node";
            const id = el.id ? `#${el.id}` : "";
            const cls =
              el.className && typeof el.className === "string"
                ? `.${el.className.trim().split(/\s+/)[0]}`
                : "";
            return `[DOM Element: ${tag}${id}${cls}]`;
          }
          if (seen.has(value)) {
            return "[Circular]";
          }
          seen.add(value);
        }
        if (typeof value === "function") {
          return `[Function: ${value.name || "anonymous"}]`;
        }
        return value;
      },
      indent
    );
  } catch {
    try {
      return String(obj);
    } catch {
      return "[Unserializable Event]";
    }
  }
}

export default function GoogleIntegrationSection() {
  const [dataLayerEvents, setDataLayerEvents] = useState<DataLayerEvent[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lastTestStatus, setLastTestStatus] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [filterQuery, setFilterQuery] = useState<string>("");
  const [waSessionConverted, setWaSessionConverted] = useState<boolean>(false);
  const [callSessionConverted, setCallSessionConverted] = useState<boolean>(false);

  const updateSessionStatus = () => {
    if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
      setWaSessionConverted(Boolean(sessionStorage.getItem("capelton_wa_unique_converted")));
      setCallSessionConverted(Boolean(sessionStorage.getItem("capelton_call_unique_converted")));
    }
  };

  // Inspect dataLayer on mount & update
  const refreshDataLayer = () => {
    setIsRefreshing(true);
    updateSessionStatus();
    if (typeof window !== "undefined") {
      try {
        const dl = (window as any).dataLayer;
        if (Array.isArray(dl)) {
          // Tomar los 50 eventos más recientes para garantizar rendimiento óptimo
          setDataLayerEvents(dl.slice(-50));
        } else {
          setDataLayerEvents([]);
        }
      } catch {
        setDataLayerEvents([]);
      }
    }
    setTimeout(() => setIsRefreshing(false), 300);
  };

  useEffect(() => {
    refreshDataLayer();
    const interval = setInterval(refreshDataLayer, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSendTestEvent = () => {
    const timestamp = new Date().toISOString();
    const testData = {
      test_origin: "admin_cms_panel",
      test_timestamp: timestamp,
      sample_lead_type: "whatsapp_ventas",
      sample_department: "ventas",
      sample_value: 1.0,
      sample_currency: "MXN",
      message: "Verificación de conexión exitosa desde el panel de administración",
    };

    sendGTMEvent("test_gtm_connection", testData);
    setLastTestStatus(`Evento "test_gtm_connection" despachado exitosamente a las ${new Date().toLocaleTimeString()}`);
    refreshDataLayer();
  };

  const handleSimulateWaClick = () => {
    trackWhatsAppClick("ventas", "admin_dedup_test");
    updateSessionStatus();
    refreshDataLayer();
    setLastTestStatus("Simulación de clic en WhatsApp ejecutada. Observa en el monitor si se registra como único o repetido.");
  };

  const handleResetSessionDeduplication = () => {
    if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem("capelton_wa_unique_converted");
      sessionStorage.removeItem("capelton_call_unique_converted");
    }
    updateSessionStatus();
    refreshDataLayer();
    setLastTestStatus("Sesión de prueba reiniciada. El próximo clic contará como usuario único nuevo.");
  };

  const copyToClipboard = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const siteDomain = process.env.NEXT_PUBLIC_SITE_DOMAIN || "capeltonmexico.com";
  const siteUrl = `https://${siteDomain}`;
  const gtmId = GOOGLE_CONFIG.gtmId;
  const isGtmActive = Boolean(gtmId);
  const hasDataLayer = dataLayerEvents.length > 0;

  const filteredEvents = dataLayerEvents.filter((item) => {
    if (!filterQuery) return true;
    try {
      const str = safeJsonStringify(item, 0).toLowerCase();
      return str.includes(filterQuery.toLowerCase());
    } catch {
      return false;
    }
  });

  return (
    <div className="space-y-8 animate-fade-in text-neutral-100">
      {/* Top Banner / Live Status */}
      <div className="bg-gradient-to-r from-[#12161f] via-[#161d2b] to-[#12161f] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-capelton-green/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Telemetría y Analítica en Vivo
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <Activity className="w-7 h-7 text-capelton-green" />
              Integración Google Suite & GTM
            </h2>
            <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Monitoreo operativo de Google Tag Manager, Google Search Console, Google Analytics 4 y conversiones de Google Ads sin degradar Core Web Vitals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleSendTestEvent}
              className="px-4 py-2.5 rounded-xl bg-capelton-green hover:bg-emerald-400 text-black font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              Probar Evento en dataLayer
            </button>
            <button
              onClick={refreshDataLayer}
              disabled={isRefreshing}
              className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center gap-2 transition-all cursor-pointer"
              title="Refrescar estado de la capa de datos"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-capelton-green" : ""}`} />
              Refrescar
            </button>
          </div>
        </div>

        {lastTestStatus && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{lastTestStatus}</span>
          </div>
        )}
      </div>

      {/* 4 Cards: Service Status Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: GTM */}
        <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 hover:border-emerald-500/30 transition-all shadow-lg flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Contenedor GTM</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Activo
              </span>
            </div>
            <div className="text-xl font-bold font-mono text-white tracking-tight flex items-center justify-between">
              <span>{gtmId || "No asignado"}</span>
              <button
                onClick={() => copyToClipboard(gtmId, "gtmId")}
                className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                title="Copiar ID de GTM"
              >
                {copiedKey === "gtmId" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Carga no bloqueante (deferred) vía <span className="text-neutral-300 font-mono">afterInteractive</span> con soporte <span className="text-neutral-300 font-mono">&lt;noscript&gt;</span>.
            </p>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
            <span className="text-neutral-400">Capa dataLayer:</span>
            <span className="text-emerald-400 font-mono font-semibold">
              {hasDataLayer ? `En línea (${dataLayerEvents.length} ev)` : "Esperando"}
            </span>
          </div>
        </div>

        {/* Card 2: Google Search Console */}
        <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 hover:border-blue-500/30 transition-all shadow-lg flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Search Console</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold border border-blue-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Indexable
              </span>
            </div>
            <div className="text-xl font-bold text-white tracking-tight truncate" title={siteDomain}>
              {siteDomain}
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Verificación directa vía contenedor GTM y meta-etiqueta. Sitemap y robots.txt sincronizados.
            </p>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
            <span className="text-neutral-400">Sitemap XML:</span>
            <a
              href={`${siteUrl}/sitemap.xml`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              /sitemap.xml
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Card 3: Google Analytics 4 */}
        <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 hover:border-amber-500/30 transition-all shadow-lg flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Google Analytics (GA4)</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Vía GTM
              </span>
            </div>
            <div className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <span>Flujo GTM</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Despacho centralizado desde GTM. Cero scripts directos de <span className="font-mono text-neutral-300">gtag.js</span> para evitar eventos duplicados.
            </p>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
            <span className="text-neutral-400">Eventos estándar:</span>
            <span className="text-amber-400 font-semibold">page_view, lead</span>
          </div>
        </div>

        {/* Card 4: Google Ads */}
        <div className="bg-[#15181f] rounded-2xl p-5 border border-white/5 hover:border-purple-500/30 transition-all shadow-lg flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Google Ads</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 text-[10px] font-bold border border-purple-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                Conversiones
              </span>
            </div>
            <div className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>Triggers Listos</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Triggers listos para activar etiquetas de conversión en WhatsApp Ventas/Rentas y llamadas PBX.
            </p>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
            <span className="text-neutral-400">Triggers activos:</span>
            <span className="text-purple-400 font-semibold font-mono">5 eventos</span>
          </div>
        </div>
      </div>

      {/* Módulo de Deduplicación y Conteo de Usuarios Únicos */}
      <div className="bg-[#12151c] rounded-3xl p-6 sm:p-7 border border-emerald-500/20 shadow-xl space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              Protección de Presupuesto Google Ads
            </div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <span>Deduplicación de Conversiones (1 Usuario Único = 1 Conversión)</span>
            </h3>
            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Evita estadísticas infladas y sobrecostos en tus campañas. Si un visitante toca múltiples botones de WhatsApp o llama varias veces durante su visita, el sistema solo reporta 1 conversión oficial a Google Ads y GA4.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleSimulateWaClick}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <MousePointerClick className="w-3.5 h-3.5" />
              Probar Clic WhatsApp
            </button>
            <button
              onClick={handleResetSessionDeduplication}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
              title="Reinicia la marca de sesión para probar como un usuario nuevo"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reiniciar Sesión de Prueba
            </button>
          </div>
        </div>

        {/* 3 Columnas: Estado de Sesión, Regla Google Ads, Reportes GA4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Columna 1: Estado del Navegador Actual */}
          <div className="p-4 rounded-2xl bg-[#171b24] border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400 font-medium">Estado en esta Sesión:</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                En vivo
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-white font-medium">Lead WhatsApp:</span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                  waSessionConverted ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-neutral-800 text-neutral-400"
                }`}>
                  {waSessionConverted ? "✓ Ya Registrado (Único)" : "○ Pendiente"}
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-black/30 border border-white/5">
                <span className="text-white font-medium">Lead Llamada:</span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                  callSessionConverted ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-neutral-800 text-neutral-400"
                }`}>
                  {callSessionConverted ? "✓ Ya Registrado (Único)" : "○ Pendiente"}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Los siguientes clics se envían como <code className="text-neutral-300">whatsapp_repeat_click</code> sin re-disparar la etiqueta de Google Ads.
            </p>
          </div>

          {/* Columna 2: Regla de Oro en Google Ads */}
          <div className="p-4 rounded-2xl bg-[#171b24] border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400 font-medium">Regla en Google Ads:</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                Recomendado
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-black/30 border border-white/5 space-y-1">
              <div className="text-neutral-300 font-semibold text-xs">Recuento: &ldquo;Una&rdquo; (One)</div>
              <p className="text-[11px] text-neutral-400">
                En Google Ads &gt; Conversiones &gt; WhatsApp: confirma que el recuento sea <strong>&ldquo;Una conversión&rdquo;</strong> (no &ldquo;Todas&rdquo;).
              </p>
            </div>
            <a
              href="https://ads.google.com/aw/conversions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold text-[11px] pt-1"
            >
              <span>Abrir Conversiones en Google Ads</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Columna 3: Conteo Global en GA4 */}
          <div className="p-4 rounded-2xl bg-[#171b24] border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400 font-medium">Usuarios Únicos Globales:</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                GA4 Realtime
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Google Analytics 4 calcula los <strong>Usuarios Únicos reales</strong> que visitan la web y generan leads con cookies anónimas de 2 años.
            </p>
            <a
              href="https://analytics.google.com/analytics/web/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-semibold transition-all text-xs"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Ver Usuarios Únicos en GA4 ↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Split: Live dataLayer Feed & Console Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live dataLayer Monitor */}
        <div className="lg:col-span-2 bg-[#15181f] rounded-3xl p-6 border border-white/5 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-capelton-green animate-pulse" />
                Monitor en Vivo de Capa de Datos (window.dataLayer)
              </h3>
              <p className="text-xs text-neutral-400">
                Inspección en tiempo real de los objetos y eventos registrados en la sesión actual del navegador.
              </p>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filtrar eventos..."
                className="bg-[#0f1115] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green w-44"
              />
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="p-8 text-center text-neutral-500 text-xs space-y-2 border border-dashed border-white/10 rounded-2xl">
              <AlertCircle className="w-6 h-6 text-neutral-600 mx-auto" />
              <p>No se encontraron eventos en dataLayer coincidentes.</p>
              <button
                onClick={handleSendTestEvent}
                className="text-capelton-green hover:underline cursor-pointer font-medium"
              >
                Disparar un evento de prueba ahora
              </button>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {filteredEvents.slice().reverse().map((item, idx) => {
                const eventName =
                  typeof item === "object" && item !== null && "event" in item && typeof (item as any).event === "string"
                    ? (item as any).event
                    : typeof item === "string"
                    ? item
                    : "datalayer.push (initial state)";
                const isTest = eventName === "test_gtm_connection";
                const isGtm = eventName === "gtm.js";
                const isConversion = eventName.includes("conversion") || eventName === "generate_lead";

                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#0e1015] border border-white/5 hover:border-white/15 transition-all text-xs space-y-2 font-mono"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isTest
                              ? "bg-cyan-400"
                              : isConversion
                              ? "bg-capelton-green animate-pulse"
                              : isGtm
                              ? "bg-blue-400"
                              : "bg-neutral-500"
                          }`}
                        />
                        <span className="font-bold text-white">{eventName}</span>
                        {isConversion && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-sans">
                            Conversión
                          </span>
                        )}
                        {isTest && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-400 font-sans">
                            Prueba CMS
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-neutral-500">#{dataLayerEvents.length - idx}</span>
                    </div>

                    <pre className="text-[11px] text-neutral-400 bg-black/40 p-2.5 rounded-lg overflow-x-auto whitespace-pre-wrap break-all">
                      {safeJsonStringify(item, 2)}
                    </pre>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-2 border-t border-white/5">
            <span>Total en dataLayer: {dataLayerEvents.length} entradas</span>
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  (window as any).dataLayer = [];
                  refreshDataLayer();
                }
              }}
              className="text-neutral-400 hover:text-rose-400 transition-colors cursor-pointer"
            >
              Limpiar vista local
            </button>
          </div>
        </div>

        {/* Right 1 Col: Quick Links & Triggers Matrix */}
        <div className="space-y-6">
          {/* Quick Access Consoles */}
          <div className="bg-[#15181f] rounded-3xl p-6 border border-white/5 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              Consolas Oficiales Google
            </h3>
            <div className="space-y-2">
              <a
                href={`https://tagassistant.google.com/?site=${encodeURIComponent(siteUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-xs text-white font-medium transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Google Tag Assistant (Debug)</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://tagmanager.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-xs text-white font-medium transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>Google Tag Manager</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://search.google.com/search-console"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-xs text-white font-medium transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Google Search Console</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://analytics.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-between text-xs text-white font-medium transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span>Google Analytics 4</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          {/* Critical SEO Verification Endpoints */}
          <div className="bg-[#15181f] rounded-3xl p-6 border border-white/5 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-capelton-green" />
              Verificación Técnica Search Console
            </h3>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-[#0f1115] border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-neutral-300 font-semibold">Archivo robots.txt</div>
                  <div className="text-[10px] text-neutral-500">Directivas de rastreo de Googlebot</div>
                </div>
                <a
                  href={`${siteUrl}/robots.txt`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-white text-[11px] font-medium transition-colors"
                >
                  Abrir ↗
                </a>
              </div>

              <div className="p-2.5 rounded-xl bg-[#0f1115] border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-neutral-300 font-semibold">Sitemap XML</div>
                  <div className="text-[10px] text-neutral-500">55 rutas canónicas indexables</div>
                </div>
                <a
                  href={`${siteUrl}/sitemap.xml`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-white text-[11px] font-medium transition-colors"
                >
                  Abrir ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trigger Names Matrix for GTM Setup */}
      <div className="bg-[#15181f] rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-capelton-green" />
            Matriz de Activadores (Custom Event Triggers para GTM)
          </h3>
          <p className="text-xs text-neutral-400">
            Nombres exactos de evento emitidos por la web a <span className="font-mono text-neutral-300">window.dataLayer</span>. Cópialos directamente para crear tus activadores en Google Tag Manager:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              event: "whatsapp_ventas_conversion",
              label: "WhatsApp - Venta Directa",
              desc: "Clic en cualquier botón de WhatsApp para cotización de venta",
            },
            {
              event: "whatsapp_rentas_conversion",
              label: "WhatsApp - Renta de Unidades",
              desc: "Clic en botones de cotización para arrendamiento modular",
            },
            {
              event: "call_ventas_conversion",
              label: "Llamada Telefónica (PBX)",
              desc: "Clic en enlaces telefónicos directos (tel:)",
            },
            {
              event: "ficha_tecnica_download",
              label: "Apertura Ficha Técnica PDF",
              desc: "Descarga o apertura en modal de PDF de modelo",
            },
            {
              event: "quote_submission",
              label: "Envío Formulario Cotización",
              desc: "Envío de formulario de prospecto calificado",
            },
            {
              event: "generate_lead",
              label: "Lead General (GA4)",
              desc: "Evento estándar GA4 disparado en todo contacto comercial",
            },
          ].map((item) => (
            <div
              key={item.event}
              className="p-4 rounded-2xl bg-[#0f1115] border border-white/5 hover:border-capelton-green/30 transition-all space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="text-xs font-semibold text-white">{item.label}</div>
                <div className="text-[11px] text-neutral-400 leading-tight">{item.desc}</div>
              </div>

              <div className="pt-2 flex items-center justify-between bg-black/40 px-2.5 py-1.5 rounded-lg border border-white/5">
                <code className="text-[11px] text-capelton-green font-mono font-bold truncate">
                  {item.event}
                </code>
                <button
                  onClick={() => copyToClipboard(item.event, item.event)}
                  className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white transition-colors shrink-0"
                  title="Copiar nombre del evento"
                >
                  {copiedKey === item.event ? (
                    <Check className="w-3.5 h-3.5 text-capelton-green" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
