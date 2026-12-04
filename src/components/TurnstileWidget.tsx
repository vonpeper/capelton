"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Script from "next/script";
import { ShieldCheck, RefreshCw, AlertTriangle, Loader2 } from "lucide-react";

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

// Clave de producción configurada en Cloudflare Dashboard para capeltonmexico.com
export const PRODUCTION_TURNSTILE_SITE_KEY = "0x4AAAAAAFqAkpUoYQ_8wjBl";

// Clave pública oficial de fallback de pruebas de Cloudflare Turnstile:
// 1x00000000000000000000AA: Pasa siempre (Managed Challenge oficial de pruebas de Cloudflare)
export const DEFAULT_TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";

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

  // Clave pública priorizando prop -> env var -> clave de producción de Capelton -> fallback oficial de desarrollo
  const activeSiteKey =
    siteKey ||
    process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY ||
    PRODUCTION_TURNSTILE_SITE_KEY ||
    DEFAULT_TURNSTILE_TEST_SITE_KEY;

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
    if (typeof window === "undefined" || !containerRef.current || !window.turnstile) return;
    if (isRenderedRef.current && widgetIdRef.current) return;

    try {
      containerRef.current.innerHTML = "";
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
          setErrorMessage("La verificación ha expirado. Por favor, reintenta.");
          onExpireRef.current?.();
        },
        "error-callback": (err: any) => {
          setStatus("error");
          setErrorMessage("Error de verificación en Cloudflare Turnstile. Revisa que el dominio esté autorizado.");
          onErrorRef.current?.(err);
        },
      });

      widgetIdRef.current = id;
      isRenderedRef.current = true;
    } catch (e) {
      console.error("Error al renderizar Cloudflare Turnstile:", e);
      setStatus("error");
      setErrorMessage("No se pudo inicializar Cloudflare Turnstile.");
      onErrorRef.current?.(e);
    }
  }, [activeSiteKey, theme]);

  const handleScriptLoad = useCallback(() => {
    if (typeof window !== "undefined" && window.turnstile) {
      doRender();
    }
  }, [doRender]);

  // Si window.turnstile ya existe en el DOM al montar
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.onloadTurnstileCallback = () => {
        doRender();
      };

      if (window.turnstile) {
        doRender();
      }
    }

    return () => {
      if (widgetIdRef.current && typeof window !== "undefined" && window.turnstile) {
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
    onExpireRef.current?.();

    if (widgetIdRef.current && typeof window !== "undefined" && window.turnstile) {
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
      {/* Script oficial de Cloudflare Turnstile con strategy afterInteractive */}
      <Script
        id="cf-turnstile-script"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback&render=explicit"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
        onReady={handleScriptLoad}
      />

      <div className="w-full bg-[#111317] border border-white/10 rounded-2xl p-3 flex flex-col items-center justify-center min-h-[95px] transition-all">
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
          {status === "loading" && (
            <span className="text-neutral-500 font-sans text-[10px] flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin text-capelton-green" />
              Cargando comprobación...
            </span>
          )}
        </div>

        {/* Contenedor del Widget oficial */}
        <div
          ref={containerRef}
          className="flex items-center justify-center overflow-hidden min-h-[65px] w-full"
        />

        {/* Mensaje de error o expiración con botón de recarga */}
        {(status === "error" || status === "expired") && (
          <div className="mt-2 text-xs text-red-400 flex items-center gap-2 text-center flex-wrap justify-center">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMessage || "Verificación expirada."}</span>
            <button
              type="button"
              onClick={handleReset}
              className="ml-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors"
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
