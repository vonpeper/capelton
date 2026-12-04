"use client";

import React, { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const msg = error?.message || "";
  const isChunkError =
    msg.includes("Loading chunk") ||
    msg.includes("Unexpected token") ||
    msg.includes("Failed to fetch");

  useEffect(() => {
    console.error("Capelton GlobalError capturó una excepción:", error);
    if (isChunkError) {
      const reloaded = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("capelton_global_reload") : null;
      if (!reloaded) {
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.setItem("capelton_global_reload", "true");
        }
        window.location.reload();
      }
    }
  }, [error, isChunkError]);

  const handleAction = () => {
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem("capelton_global_reload");
    }
    if (isChunkError) {
      window.location.reload();
    } else {
      try {
        reset();
      } catch {
        window.location.reload();
      }
    }
  };

  return (
    <html lang="es">
      <body style={{ minHeight: "100vh", backgroundColor: "#fff", color: "#1d1d1f", fontFamily: "sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
        <div style={{ maxWidth: "420px", margin: "0 auto" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "#e6f8ee", color: "#00b140", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px auto", fontWeight: "bold", fontSize: "20px" }}>
            ⬡
          </div>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px" }}>
            {isChunkError ? "Actualización del sistema" : "Interrupción temporal"}
          </h2>
          <p style={{ fontSize: "14px", color: "#666", marginBottom: "24px", lineHeight: "1.5" }}>
            {isChunkError
              ? "Se ha desplegado una nueva versión de la plataforma. Haz clic abajo para sincronizar los cambios de inmediato."
              : "La aplicación detectó una pequeña interrupción. Haz clic en reintentar para restablecer la vista."}
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <button
              type="button"
              onClick={handleAction}
              style={{ padding: "10px 24px", borderRadius: "9999px", fontSize: "12px", fontWeight: "bold", color: "#fff", backgroundColor: "#00b140", border: "none", cursor: "pointer" }}
            >
              {isChunkError ? "Actualizar plataforma" : "Reintentar"}
            </button>
            <a
              href="/"
              style={{ padding: "10px 24px", borderRadius: "9999px", fontSize: "12px", fontWeight: "bold", color: "#1d1d1f", backgroundColor: "#f5f5f7", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
            >
              Ir a Inicio
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
