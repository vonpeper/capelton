"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  X,
  Shield,
  ShieldAlert,
  Lock,
  Eye,
  AlertTriangle,
  Building2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ProtectedPdfModalProps {
  pdfUrl: string;
  title: string;
  modelCode?: string;
  onClose: () => void;
}

export default function ProtectedPdfModal({
  pdfUrl,
  title,
  modelCode,
  onClose,
}: ProtectedPdfModalProps) {
  const { t, language } = useLanguage();
  const [isObfuscated, setIsObfuscated] = useState(false);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showWarning = useCallback((msg: string) => {
    if (warningTimeoutRef.current) clearTimeout(warningTimeoutRef.current);
    setWarningMessage(msg);
    warningTimeoutRef.current = setTimeout(() => {
      setWarningMessage(null);
    }, 4000);
  }, []);

  // 1. Detect Window Blur & Visibility Change (anti-screenshot DRM defense)
  // When OS screenshot tools (Cmd+Shift+4, Snipping Tool, Win+Shift+S) are activated,
  // the browser window momentarily loses focus. We instantly obfuscate the content.
  useEffect(() => {
    const handleBlur = () => {
      setIsObfuscated(true);
    };

    const handleFocus = () => {
      // Small delay before unblurring
      setTimeout(() => {
        setIsObfuscated(false);
      }, 250);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsObfuscated(true);
      } else {
        setTimeout(() => {
          setIsObfuscated(false);
        }, 250);
      }
    };

    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // 2. Block Keyboard Shortcuts (Print, Save, Screenshot, Developer Tools)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Block Ctrl/Cmd + P (Print)
      if ((e.metaKey || e.ctrlKey) && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        e.stopPropagation();
        showWarning(
          language === "en"
            ? "⚠️ Printing this document is strictly restricted by Capelton intellectual property policies."
            : "⚠️ La impresión de este documento está restringida por políticas de confidencialidad de Capelton."
        );
        return;
      }

      // Block Ctrl/Cmd + S (Save)
      if ((e.metaKey || e.ctrlKey) && (e.key === "s" || e.key === "S")) {
        e.preventDefault();
        e.stopPropagation();
        showWarning(
          language === "en"
            ? "⚠️ Downloading this document is disabled. On-screen consultation only."
            : "⚠️ La descarga de este documento está deshabilitada. Solo es para consulta en pantalla."
        );
        return;
      }

      // Block PrintScreen / Screenshot shortcuts
      if (
        e.key === "PrintScreen" ||
        e.code === "PrintScreen" ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && ["3", "4", "5", "s", "S"].includes(e.key))
      ) {
        e.preventDefault();
        e.stopPropagation();
        if (navigator.clipboard) {
          navigator.clipboard
            .writeText(
              "Documento confidencial protegido por derechos de autor - Capelton de México"
            )
            .catch(() => {});
        }
        setIsObfuscated(true);
        showWarning(
          language === "en"
            ? "🔒 Screenshot capture restricted. This document contains protected engineering specifications."
            : "🔒 Captura de pantalla bloqueada. Este documento contiene especificaciones técnicas protegidas."
        );
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [onClose, language, showWarning]);

  // Lock body scroll while modal is open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Build clean embedded URL with toolbar suppression parameters
  const cleanPdfUrl = pdfUrl.split("#")[0];
  const secureEmbedUrl = `${cleanPdfUrl}#toolbar=0&navpanes=0&scrollbar=1&statusbar=0&messages=0&view=FitH`;

  const todayStr = new Date().toLocaleDateString(
    language === "en" ? "en-US" : "es-MX",
    { year: "numeric", month: "short", day: "numeric" }
  );

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-2 sm:p-4 select-none animate-in fade-in duration-200"
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* 1. Top Security Control Bar */}
      <header className="w-full max-w-6xl bg-[#141416] border border-neutral-800 rounded-2xl p-3 sm:px-5 sm:py-3.5 mb-2.5 flex items-center justify-between gap-4 shadow-2xl shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-capelton-green/10 border border-capelton-green/30 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4 text-capelton-green" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-capelton-green/15 text-capelton-green border border-capelton-green/30">
                <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
                {t("MODO CONSULTA SEGURA", "SECURE CONSULTATION MODE")}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono text-neutral-400">
                {t("DESCARGA E IMPRESIÓN RESTRINGIDAS", "DOWNLOAD & PRINT RESTRICTED")}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white truncate">
              {title || (modelCode ? `Ficha Técnica • ${modelCode}` : "Ficha Técnica Oficial")}
            </h3>
          </div>
        </div>

        {/* Close Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white border border-neutral-700 text-xs font-semibold transition-all cursor-pointer shadow-sm active:scale-95"
            aria-label={t("Cerrar consulta", "Close consultation")}
          >
            <span>{t("Cerrar", "Close")}</span>
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Warning Toast Notification */}
      {warningMessage && (
        <div className="fixed top-20 z-[140] max-w-md mx-auto px-4 py-3 rounded-2xl bg-amber-500 text-black font-semibold text-xs shadow-2xl flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-200">
          <AlertTriangle className="w-4 h-4 shrink-0 text-black" />
          <span>{warningMessage}</span>
        </div>
      )}

      {/* 2. Main Protected Document Canvas Container */}
      <main className="relative w-full max-w-6xl flex-1 bg-neutral-950 rounded-2xl border-2 border-neutral-800 overflow-hidden shadow-2xl flex items-center justify-center">
        {/* Anti-screenshot obfuscation overlay (activated on window blur or screen capture detection) */}
        {isObfuscated && (
          <div
            onClick={() => setIsObfuscated(false)}
            className="absolute inset-0 z-50 bg-[#0c0c0e]/95 backdrop-blur-3xl flex flex-col items-center justify-center p-6 text-center select-none cursor-pointer transition-opacity"
          >
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4 text-amber-500">
              <ShieldAlert className="w-8 h-8 animate-pulse" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              {t("VISTA OCULTA POR PROTECCIÓN DE PANTALLA", "VIEW HIDDEN BY SCREEN PROTECTION")}
            </h4>
            <p className="text-xs text-neutral-400 max-w-md mb-6 leading-relaxed">
              {t(
                "La visualización de la ficha técnica se pausa automáticamente cuando la ventana pierde el foco para proteger la información técnica confidencial de Capelton México.",
                "Technical spec sheet viewing pauses automatically when the window loses focus to safeguard Capelton Mexico proprietary engineering data."
              )}
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsObfuscated(false);
              }}
              className="py-2.5 px-6 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white font-semibold text-xs transition-all shadow-md active:scale-95"
            >
              {t("Haz clic para volver al documento", "Click to resume consultation")}
            </button>
          </div>
        )}

        {/* Dynamic Watermark Security Grid (Overlaid on top of document) */}
        <div
          className="absolute inset-0 z-30 pointer-events-none overflow-hidden flex flex-col justify-around opacity-15 select-none"
          aria-hidden="true"
        >
          {Array.from({ length: 8 }).map((_, rIdx) => (
            <div
              key={rIdx}
              className="flex justify-around whitespace-nowrap text-[11px] font-mono font-bold tracking-[0.25em] text-white rotate-[-22deg] scale-105"
            >
              <span>
                CAPELTON MÉXICO • SOLO CONSULTA OFICIAL • PROHIBIDA SU DESCARGA O COPIA • {todayStr}
              </span>
              <span>
                CAPELTON MÉXICO • SOLO CONSULTA OFICIAL • PROHIBIDA SU DESCARGA O COPIA • {todayStr}
              </span>
            </div>
          ))}
        </div>

        {/* Transparent Click Shield at Top to Block Browser PDF Toolbar Actions */}
        <div
          className="absolute top-0 left-0 right-0 h-10 z-20 bg-transparent pointer-events-auto"
          onContextMenu={(e) => e.preventDefault()}
        />

        {/* Embedded PDF Viewer with Disabled Toolbars */}
        <iframe
          src={secureEmbedUrl}
          title={title || "Ficha Técnica Capelton"}
          className={`w-full h-full border-0 rounded-2xl bg-neutral-900 transition-all duration-300 ${
            isObfuscated ? "filter blur-3xl opacity-0" : "filter blur-none opacity-100"
          }`}
          onContextMenu={(e) => {
            e.preventDefault();
            return false;
          }}
        />
      </main>

      {/* 3. Bottom Legal & Protection Footer */}
      <footer className="w-full max-w-6xl mt-2.5 px-4 py-2 rounded-xl bg-[#141416]/80 border border-neutral-800/80 text-[10px] text-neutral-400 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-capelton-green" />
          <span>
            {t(
              "Documento oficial de ingeniería Capelton de México. Solo para consulta técnica autorizada.",
              "Official Capelton Mexico engineering document. For authorized technical consultation only."
            )}
          </span>
        </div>
        <div className="flex items-center gap-3 text-neutral-400">
          <span>{todayStr}</span>
          <span>•</span>
          <span className="text-neutral-300 font-semibold">
            {t("Prohibida su reproducción", "Reproduction strictly prohibited")}
          </span>
        </div>
      </footer>
    </div>
  );
}
