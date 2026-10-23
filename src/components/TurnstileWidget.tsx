"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { ShieldCheck, RefreshCw, AlertTriangle } from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "flexible";
          callback?: (token: string) => void;
          "error-callback"?: (error?: any) => void;
          "expired-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
    onloadTurnstileCallback?: () => void;
  }
}

interface TurnstileWidgetProps {
  onSuccess: (token: string) => void;
  onExpire?: () => void;
  onError?: (error?: any) => void;
  siteKey?: string;
  theme?: "light" | "dark" | "auto";
}

// Claves públicas oficiales de prueba de Cloudflare Turnstile:
// 1x00000000000000000000AA: Pasa siempre (Managed Challenge oficial de pruebas)
// 2x00000000000000000000AB: Bloquea siempre
// 3x00000000000000000000FF: Fuerza desafío interactivo
const DEFAULT_SITE_KEY = "1x00000000000000000000AA";

export default function TurnstileWidget({
  onSuccess,
  onExpire,
  onError,
  siteKey,
  theme = "dark",
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const isRenderedRef = useRef<boolean>(false);

  const [status, setStatus] = useState<"loading" | "ready" | "verified" | "error" | "expired">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeSiteKey =
    siteKey ||
    process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY ||
    DEFAULT_SITE_KEY;

  // Preservar callbacks en refs para evitar desmontajes del widget por re-renders del padre
  const onSuccessRef = useRef(onSuccess);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onSuccessRef.current = onSuccess;
  }, [onSuccess]);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const doRender = useCallback(() => {
    if (!containerRef.current || !window.turnstile) return;
    if (isRenderedRef.current && widgetIdRef.current) return;

    try {
      setStatus("ready");
      const id = window.turnstile.render(containerRef.current, {
        sitekey: activeSiteKey,
        theme,
        size: "normal",
        callback: (token: string) => {
          setStatus("verified");
          setErrorMessage(null);
          onSuccessRef.current?.(token);
        },
        "expired-callback": () => {
          setStatus("expired");
          onExpireRef.current?.();
        },
        "error-callback": (err: any) => {
          setStatus("error");
          setErrorMessage("No se pudo completar la verificación de Cloudflare. Haz clic en reintentar.");
          onErrorRef.current?.(err);
        },
      });
      widgetIdRef.current = id;
      isRenderedRef.current = true;
    } catch (e) {
      console.error("Error al renderizar Turnstile:", e);
      setStatus("error");
      setErrorMessage("Error al inicializar Cloudflare Turnstile.");
      onErrorRef.current?.(e);
    }
  }, [activeSiteKey, theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const SCRIPT_ID = "cf-turnstile-script";

    window.onloadTurnstileCallback = () => {
      doRender();
    };

    if (window.turnstile) {
      doRender();
    } else {
      let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback&render=explicit";
        script.async = true;
        script.defer = true;
        script.onerror = () => {
          setStatus("error");
          setErrorMessage("Error al cargar el servicio de comprobación de Cloudflare.");
        };
        document.head.appendChild(script);
      } else {
        const interval = setInterval(() => {
          if (window.turnstile) {
            clearInterval(interval);
            doRender();
          }
        }, 100);
        return () => clearInterval(interval);
      }
    }

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {}
        widgetIdRef.current = null;
        isRenderedRef.current = false;
      }
    };
  }, [doRender]);

  const handleReset = () => {
    setStatus("loading");
    setErrorMessage(null);
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        setStatus("ready");
        return;
      } catch {}
    }
    isRenderedRef.current = false;
    doRender();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center my-2 select-none">
      <div className="w-full bg-[#111317] border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center min-h-[90px] transition-all">
        {/* Encabezado del widget */}
        <div className="w-full flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-2 px-1">
          <span className="flex items-center gap-1.5 text-neutral-300 font-sans font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-capelton-green" />
            Comprobación de Seguridad Cloudflare
          </span>
          {status === "verified" && (
            <span className="text-capelton-green font-semibold flex items-center gap-1">
              ✓ Verificado
            </span>
          )}
        </div>

        {/* Contenedor del Widget oficial */}
        <div
          ref={containerRef}
          className="flex items-center justify-center overflow-hidden min-h-[65px]"
        />

        {/* Mensaje de error o expiración con botón de recarga */}
        {(status === "error" || status === "expired") && (
          <div className="mt-2 text-xs text-red-400 flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage || "Verificación expirada."}</span>
            <button
              type="button"
              onClick={handleReset}
              className="ml-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Reintentar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
