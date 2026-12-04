"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, AlertCircle } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const msg = error?.message || "";
  const isChunkError =
    msg.includes("Loading chunk") ||
    msg.includes("Failed to fetch dynamically imported module") ||
    msg.includes("Unexpected token '<'") ||
    msg.includes("is not valid JSON");

  useEffect(() => {
    console.error("Capelton ErrorBoundary capturó una excepción:", error);

    // Si el error se debe exclusivamente a un cambio de hash de chunks entre despliegues
    if (isChunkError) {
      const reloaded = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("capelton_chunk_reload") : null;
      if (!reloaded) {
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.setItem("capelton_chunk_reload", "true");
        }
        const url = new URL(window.location.href);
        url.searchParams.set("v", Date.now().toString());
        window.location.href = url.toString();
      }
    }
  }, [error, isChunkError]);

  const handleAction = () => {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem("capelton_chunk_reload");
    }
    if (isChunkError) {
      const url = new URL(window.location.href);
      url.searchParams.set("v", Date.now().toString());
      window.location.href = url.toString();
    } else {
      try {
        reset();
      } catch {
        window.location.reload();
      }
    }
  };

  return (
    <div className="min-h-[70vh] bg-white flex flex-col items-center justify-center px-4 py-16 text-center select-none">
      <div className="w-16 h-16 rounded-2xl bg-black/5 text-black flex items-center justify-center mb-6">
        <AlertCircle className="w-8 h-8 text-capelton-green" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f] mb-3">
        {isChunkError ? "Actualización de la plataforma" : "Detalle temporal al cargar la sección"}
      </h2>
      <p className="text-sm text-[#6e6e73] max-w-md mx-auto mb-6 leading-relaxed">
        {isChunkError
          ? "Se ha actualizado la plataforma con nuevos módulos y optimizaciones. Recarga para sincronizar los cambios."
          : "La vista experimentó una pequeña pausa al procesar los datos. Puedes reintentar o limpiar la sesión local para restablecerla de inmediato."}
      </p>

      {error?.message && (
        <div className="max-w-md mx-auto mb-6 p-3 bg-red-50 border border-red-200 rounded-xl text-left text-xs text-red-700 font-mono overflow-auto max-h-36">
          <p className="font-bold mb-1">Diagnóstico:</p>
          <p>{error.message}</p>
          {error.digest && <p className="text-[10px] text-red-500 mt-1">Digest: {error.digest}</p>}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleAction}
          className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-black hover:bg-capelton-green transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{isChunkError ? "Actualizar y continuar" : "Reintentar"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (typeof window !== "undefined") {
              try {
                localStorage.clear();
                sessionStorage.clear();
                (window as any).dataLayer = [];
              } catch {}
              window.location.reload();
            }
          }}
          className="px-5 py-2.5 rounded-full text-xs font-semibold text-amber-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Limpiar sesión y reiniciar</span>
        </button>

        <Link
          href="/"
          className="px-5 py-2.5 rounded-full text-xs font-semibold text-black bg-black/[0.04] hover:bg-black/[0.08] transition-colors inline-flex items-center gap-2"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Ir a Inicio</span>
        </Link>
      </div>
    </div>
  );
}
