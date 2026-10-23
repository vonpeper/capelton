"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Save,
  Download,
  Upload,
  RotateCcw,
  ExternalLink,
  Eye,
  CheckCircle2,
  AlertCircle,
  Lock,
  LogOut,
  User,
  KeyRound,
  EyeOff,
  ShieldAlert,
  ShieldCheck,
  Image as ImageIcon,
  Video,
  FileText,
  Sliders,
  Sparkles,
  Phone,
  Layers,
  HelpCircle,
  Plus,
  Trash2,
  ChevronRight,
  Copy,
  FolderOpen,
  Box,
  Search,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import productsData from "@/data/products.json";
import { useCMSContent } from "@/context/CMSContext";
import {
  AUTHORIZED_EMAIL,
  validateCredentials,
  isSessionValid,
  getSessionUser,
  destroySession,
  getLockoutStatus,
} from "@/lib/cms/cmsAuth";
import TurnstileWidget from "@/components/TurnstileWidget";
import {
  HeroContent,
  ReelsSectionContent,
  ReelItemContent,
  ScrollytellingContent,
  WhyCapeltonContent,
  VentaRentaContent,
  CategoryGridContent,
  ProjectsSectionContent,
  AboutSectionContent,
  ContactSettingsContent,
  ModelMediaContent,
} from "@/lib/cms/types";

// Standard preset catalog images for quick selection
const PRESET_IMAGES = [
  { label: "CM-10M Insignia (Fondo Transparente)", src: "/images/models/cm10m.png?v=20261014c" },
  { label: "CM-10M Perspectiva Isométrica", src: "/images/CM_10M_Vista_01_cropped.png" },
  { label: "CM-14M Unidad Ejecutiva", src: "/images/models/cm14m.png" },
  { label: "CM-17M Mando Operativo", src: "/images/models/cm17m.png" },
  { label: "CM-3M Oficina Móvil", src: "/images/models/cm3m.png" },
  { label: "CMD-12M Dormitorio Masivo", src: "/images/models/cmd12m.png" },
  { label: "CMS-10M Sanitario Industrial", src: "/images/models/cms10m.png" },
  { label: "CMK-8M Comedor Industrial", src: "/images/models/cmk8m.png" },
  { label: "CMB-10M Minibodega", src: "/images/models/cmb10m.png" },
  { label: "CMM-12CO Clínica Móvil", src: "/images/models/cmm12co.png" },
  { label: "Proyecto CFE • Presa Peñitas", src: "/images/proyectos/CFE.webp" },
  { label: "Proyecto SEMAR • Aeropuerto AIFA", src: "/images/proyectos/AIFA.webp" },
  { label: "Proyecto Michelin • Polanco", src: "/images/proyectos/MICHELIN.webp" },
  { label: "Proyecto Liverpool • Polanco", src: "/images/proyectos/LIVERPOOL.webp" },
  { label: "Proyecto Juzgado Itinerante • Toluca", src: "/images/proyectos/JURADO.webp" },
  { label: "Proyecto Salud ISEM • Mastografía", src: "/images/proyectos/MASTO.webp" },
  { label: "Proyecto CFE Campo Real (Archivo)", src: "/images/proyectos/oficinas-campo-real.png" },
  { label: "Entrega Unidad a Cliente (Archivo)", src: "/images/proyectos/entrega-cliente-real.jpg" },
  { label: "Transporte en Tráiler (Archivo)", src: "/images/proyectos/transporte-trailer.png" },
  { label: "Unidad Más Vendida (Archivo)", src: "/images/proyectos/unidad-mas-vendida.jpg" },
  { label: "Logo Oficial Capelton", src: "/images/logo-capelton.webp" },
];

// Presets de Fichas Técnicas Oficiales de México (Español / Métrico)
const PRESET_FICHAS_ES = [
  // Oficinas Móviles
  { label: "CM-3M • Oficina Móvil 3m (3.00×2.50m)", url: "/fichas-tecnicas/CM-3M.pdf" },
  { label: "CM-3B • Oficina Móvil 3m c/ Baño", url: "/fichas-tecnicas/CM-3B.pdf" },
  { label: "CM-4M • Oficina Móvil 4m (4.00×2.50m)", url: "/fichas-tecnicas/CM-4M.pdf" },
  { label: "CM-6M • Oficina Operativa 6m (6.00×2.50m)", url: "/fichas-tecnicas/CM-6M.pdf" },
  { label: "CM-8M • Oficina Ejecutiva 8m (8.00×2.50m)", url: "/fichas-tecnicas/CM-8M.pdf" },
  { label: "CM-10M • Oficina Ejecutiva 10m (10.00×2.50m)", url: "/fichas-tecnicas/CM-10M.pdf" },
  { label: "CM-12M • Oficina Macro 12m (12.00×2.50m)", url: "/fichas-tecnicas/CM-12M.pdf" },
  { label: "CM-14M • Oficina Doble Privado 14m (14.00×2.50m)", url: "/fichas-tecnicas/CM-14M.pdf" },
  { label: "CM-17M • Oficina Master 17m (17.00×2.50m)", url: "/fichas-tecnicas/CM-17M.pdf" },
  // Casetas
  { label: "CMV-3M2 • Caseta Vigilancia 2.44×1.22m (CMVC-3M2)", url: "/fichas-tecnicas/CMV-3M2.pdf" },
  { label: "CMV-6M2 • Caseta Vigilancia 2.44×2.44m (CMCV-6M2)", url: "/fichas-tecnicas/CMV-6M2.pdf" },
  // Dormitorios
  { label: "CMD-4IB • Dormitorio 4m (4 personas)", url: "/fichas-tecnicas/CMD-4IB.pdf" },
  { label: "CMDBC-6M • Dormitorio 6m c/ Baño Completo (4 pers)", url: "/fichas-tecnicas/CMDBC-6M.pdf" },
  { label: "CMD-10BR • Dormitorio 10m c/ Baño (8 personas)", url: "/fichas-tecnicas/CMD-10BR.pdf" },
  { label: "CMDC-10M • Dormitorio Compartido 10m (8 pers)", url: "/fichas-tecnicas/CMDC-10M.pdf" },
  { label: "CMD-12M • Dormitorio Masivo 12m (8-12 personas)", url: "/fichas-tecnicas/CMD-12M.pdf" },
  { label: "CMD-12X60 • Campamento Modular 17m", url: "/fichas-tecnicas/CMD-12X60.pdf" },
  { label: "H-12X60 • Campamento Tipo Hotel 12X60 (17m)", url: "/fichas-tecnicas/H-12X60.pdf" },
  // Sanitarios
  { label: "CML-6X16 • Remolque Sanitario Doble", url: "/fichas-tecnicas/CML-6X16.pdf" },
  { label: "CMS-10M • Módulo Sanitario Múltiple 10m", url: "/fichas-tecnicas/CMS-10M.pdf" },
  { label: "CMB-10M • Sanitario con Regaderas 10m", url: "/fichas-tecnicas/CMB-10M.pdf" },
  // Comedores
  { label: "CMK-6M • Comedor 6m (8 personas)", url: "/fichas-tecnicas/CMK-6M.pdf" },
  { label: "CMK-8M • Comedor 8m (10-12 personas)", url: "/fichas-tecnicas/CMK-8M.pdf" },
  { label: "CMM-12CO • Comedor Masivo 12m (35-37 pers)", url: "/fichas-tecnicas/CMM-12CO.pdf" },
  // Minibodegas
  { label: "MB-CS4Y6 • Minibodega Caja Seca", url: "/fichas-tecnicas/MB-CS4Y6.pdf" },
  { label: "MB-CON4Y6 • Minibodega Reforzada / Contenedor", url: "/fichas-tecnicas/MB-CON4Y6.pdf" },
  { label: "8X32-BODEGA • Minibodega 8X32 (8.50×2.50m)", url: "/fichas-tecnicas/8X32-BODEGA.pdf" },
  // Consultorios
  { label: "CM-4MM • Consultorio Médico 4m", url: "/fichas-tecnicas/CM-4MM.pdf" },
  { label: "CM-6MM • Consultorio Médico 6m", url: "/fichas-tecnicas/CM-6MM.pdf" },
  { label: "CM-8MM • Consultorio Médico 8m", url: "/fichas-tecnicas/CM-8MM.pdf" },
  { label: "CM-10MM • Consultorio Médico 10m", url: "/fichas-tecnicas/CM-10MM.pdf" },
  // Subvariantes de Distribución
  { label: "CM-8B • Oficina 8m c/ Baño", url: "/fichas-tecnicas/CM-8B.pdf" },
  { label: "CM-8BP • Oficina 8m c/ Baño y Privado", url: "/fichas-tecnicas/CM-8BP.pdf" },
  { label: "CM-8P • Oficina 8m c/ Privado", url: "/fichas-tecnicas/CM-8P.pdf" },
  { label: "CM-6B • Oficina 6m c/ Baño", url: "/fichas-tecnicas/CM-6B.pdf" },
  { label: "CM-6BP • Oficina 6m c/ Baño y Privado", url: "/fichas-tecnicas/CM-6BP.pdf" },
  { label: "CM-6P • Oficina 6m c/ Privado", url: "/fichas-tecnicas/CM-6P.pdf" },
  { label: "CM-10B • Oficina 10m c/ Baño", url: "/fichas-tecnicas/CM-10B.pdf" },
  { label: "CM-10BP • Oficina 10m c/ Baño y Privado", url: "/fichas-tecnicas/CM-10BP.pdf" },
  { label: "CM-12BP • Oficina 12m c/ Baño y Privado", url: "/fichas-tecnicas/CM-12BP.pdf" },
  { label: "CM-14BP • Oficina 14m c/ Baño y Doble Privado", url: "/fichas-tecnicas/CM-14BP.pdf" },
  { label: "CM-17BP • Oficina 17m c/ Baño y Triple Privado", url: "/fichas-tecnicas/CM-17BP.pdf" },
];

// Presets de Folletos Técnicos Oficiales de EE. UU. (Inglés / Imperial)
const PRESET_FICHAS_EN = [
  // 8x20 Mobile Office (CM-6M US Offer)
  { label: "CAP-US-Mobile-Office-8x20-Open.pdf • 8×20 ft Open Plan (4 Workstations)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Open.pdf" },
  { label: "CAP-US-Mobile-Office-8x20-Private.pdf • 8×20 ft Private Office (2 Workstations)", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private.pdf" },
  { label: "CAP-US-Mobile-Office-8x20-Restroom.pdf • 8×20 ft Open w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Restroom.pdf" },
  { label: "CAP-US-Mobile-Office-8x20-Private-Restroom.pdf • 8×20 ft Private Office w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x20-Private-Restroom.pdf" },
  // 8x28 Mobile Office (CM-8M US Offer)
  { label: "CAP-US-Mobile-Office-8x28-Open.pdf • 8×28 ft Open Plan Executive", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf" },
  { label: "CAP-US-Mobile-Office-8x28-Private.pdf • 8×28 ft Private Office", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private.pdf" },
  { label: "CAP-US-Mobile-Office-8x28-Restroom.pdf • 8×28 ft w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Restroom.pdf" },
  { label: "CAP-US-Mobile-Office-8x28-Private-Restroom.pdf • 8×28 ft Private Office w/ Restroom", url: "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Private-Restroom.pdf" },
  // Portable Booths (Casetas US Offer)
  { label: "CAP-US-Portable-Booth-4x8.pdf • 4×8 ft Guard Booth", url: "/fichas-tecnicas/CAP-US-Portable-Booth-4x8.pdf" },
  { label: "CAP-US-Portable-Booth-8x8.pdf • 8×8 ft Security Booth (Eq. CMCV-6M2)", url: "/fichas-tecnicas/CAP-US-Portable-Booth-8x8.pdf" },
];

export default function CMSDashboardPage() {
  const {
    data,
    hasDraftChanges,
    isSaving,
    lastSavedTime,
    updateSection,
    updateModelMedia,
    saveToServer,
    resetToDefaults,
    exportJSON,
    importJSON,
  } = useCMSContent();

  // Authentication & Security State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState<string>("");
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lockout, setLockout] = useState<{ isLocked: boolean; minutesRemaining: number }>({
    isLocked: false,
    minutesRemaining: 0,
  });

  // Navigation tab
  const [activeTab, setActiveTab] = useState<
    | "hero"
    | "models"
    | "fichas"
    | "reels"
    | "scrolly"
    | "why"
    | "ventarenta"
    | "categories"
    | "projects"
    | "about"
    | "contact"
  >("hero");

  // Notifications
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(
    null
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (isSessionValid()) {
        setIsAuthenticated(true);
        setCurrentUser(getSessionUser() || AUTHORIZED_EMAIL);
      } else {
        setIsAuthenticated(false);
        setLockout(getLockoutStatus());
      }

      // Comprobar validez de sesión periódicamente
      const interval = setInterval(() => {
        if (!isSessionValid()) {
          setIsAuthenticated(false);
          setLockout(getLockoutStatus());
        }
      }, 30000);
      return () => clearInterval(interval);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setAuthError(null);

    const res = await validateCredentials(emailInput, passwordInput, turnstileToken);
    if (res.success) {
      setIsAuthenticated(true);
      setCurrentUser(getSessionUser() || AUTHORIZED_EMAIL);
      setAuthError(null);
      showToast("Acceso autorizado al Panel CMS de Capelton", "success");
    } else {
      setAuthError(res.error || "Error al validar credenciales.");
      setLockout(getLockoutStatus());
    }
    setIsSubmitting(false);
  };

  const handleLogout = () => {
    destroySession();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setEmailInput("");
    setPasswordInput("");
    setTurnstileToken(null);
    setAuthError(null);
    showToast("Sesión cerrada correctamente", "info");
  };

  const showToast = (message: string, type: "success" | "error" | "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleSave = async () => {
    const res = await saveToServer();
    if (res.success) {
      showToast(res.message, "success");
    } else {
      showToast(res.message, "info");
    }
  };

  const handleReset = () => {
    if (confirm("¿Estás seguro de restaurar todos los textos e imágenes a los valores predeterminados de fábrica? Esta acción descartará los cambios no guardados.")) {
      resetToDefaults();
      showToast("Valores restaurados a la configuración inicial", "info");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = importJSON(content);
      if (res.success) {
        showToast("Archivo JSON cargado exitosamente", "success");
      } else {
        showToast(res.error || "Error al cargar archivo JSON", "error");
      }
    };
    reader.readAsText(file);
    if (e.target) e.target.value = "";
  };

  // Image upload handler
  const uploadImageToServer = async (file: File): Promise<string | null> => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const json = await res.json();
        return json.url;
      }
    } catch (e) {
      console.warn("Upload to /api/cms/upload failed, falling back to DataURL", e);
    }

    // Fallback: Read as DataURL (works in 100% of offline/static environments)
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0b0d11] text-white flex items-center justify-center p-4 relative overflow-hidden">
        {/* Glow ambient background in Capelton Green */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(0,177,64,0.12),transparent_70%)] blur-[120px]" />
        </div>

        <div className="max-w-md w-full bg-[#14171d] rounded-3xl p-7 sm:p-8 border border-white/10 shadow-2xl relative z-10">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-capelton-green/10 border border-capelton-green/30 mx-auto mb-6 text-capelton-green shadow-inner">
            <Lock className="w-7 h-7" />
          </div>

          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-mono font-semibold tracking-wider mb-2.5 uppercase border border-capelton-green/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Capelton México · Acceso Seguro
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Panel de Administración CMS</h1>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Ingresa tus credenciales autorizadas y completa la comprobación de seguridad de Cloudflare para acceder.
            </p>
          </div>

          {lockout.isLocked ? (
            <div className="bg-red-950/40 border border-red-800/60 rounded-2xl p-5 text-center space-y-3">
              <ShieldAlert className="w-8 h-8 text-red-400 mx-auto" />
              <h3 className="text-sm font-bold text-red-200 uppercase tracking-wide">
                Acceso Bloqueado por Seguridad
              </h3>
              <p className="text-xs text-red-300 leading-relaxed">
                Se detectaron múltiples intentos fallidos consecutivos. Por protección de la plataforma, el acceso está bloqueado temporalmente.
              </p>
              <div className="text-xs font-mono text-red-400 font-semibold bg-red-900/30 py-1.5 px-3 rounded-lg inline-block">
                Tiempo restante: ~{lockout.minutesRemaining} minuto(s)
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Usuario / Correo Electrónico */}
              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                  <span>Usuario Autorizado</span>
                  <span className="text-[10px] text-neutral-500 font-mono">josebautista2104@gmail.com</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="josebautista2104@gmail.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors"
                    autoFocus
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                  <span>Contraseña</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••••••"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors font-mono"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Comprobación de Robot Cloudflare Turnstile */}
              <TurnstileWidget
                onSuccess={(token) => {
                  setTurnstileToken(token);
                  setAuthError(null);
                }}
                onExpire={() => setTurnstileToken(null)}
                onError={() => setTurnstileToken(null)}
              />

              {/* Alerta de Error */}
              {authError && (
                <div className="text-xs text-red-300 bg-red-950/50 border border-red-800/60 rounded-xl p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Botón de Acceso */}
              <button
                type="submit"
                disabled={isSubmitting || !turnstileToken || !emailInput.trim() || !passwordInput.trim()}
                className="w-full py-3.5 rounded-xl bg-capelton-green hover:bg-capelton-darkgreen text-white font-semibold shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Verificando credenciales...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Ingresar al Panel</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
            <Link href="/" className="hover:text-white transition-colors">
              ← Volver al sitio principal
            </Link>
            <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green" />
              Cloudflare Protected
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-neutral-200 flex flex-col font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#16181d]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-capelton-green flex items-center justify-center font-bold text-white text-base">
            C
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white tracking-tight text-sm sm:text-base">
                CAPELTON CMS
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-capelton-green/20 text-capelton-green font-semibold">
                Marketing Hub
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 flex items-center gap-2">
              <span>{hasDraftChanges ? "Borrador activo con cambios" : "Sincronizado"}</span>
              {lastSavedTime && <span>• Guardado a las {lastSavedTime}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Live Preview Button */}
          <Link
            href="/preview"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-medium border border-white/10 transition-colors"
            title="Abre la página con los cambios aplicados en nueva pestaña"
          >
            <Eye className="w-3.5 h-3.5 text-capelton-green" />
            <span>Ver Sitio en Vivo</span>
            <ExternalLink className="w-3 h-3 text-neutral-400" />
          </Link>

          {/* Export JSON Backup */}
          <button
            onClick={exportJSON}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-medium border border-white/10 transition-colors cursor-pointer"
            title="Descargar archivo JSON de respaldo"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Descargar JSON</span>
          </button>

          {/* Import JSON Backup */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs font-medium border border-white/10 transition-colors cursor-pointer"
            title="Cargar un archivo JSON de respaldo"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Cargar JSON</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />

          {/* Reset to defaults */}
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-neutral-300 hover:text-red-400 text-xs font-medium border border-white/10 transition-colors cursor-pointer"
            title="Restablecer a valores de fábrica"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar</span>
          </button>

          {/* Save to Server button */}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-semibold shadow transition-all cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "Guardando..." : "Guardar Cambios"}</span>
          </button>

          {/* User Badge */}
          <div className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-capelton-green animate-pulse" />
            <span className="text-neutral-400">Usuario:</span>
            <span className="text-white font-medium">{currentUser || AUTHORIZED_EMAIL}</span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 hover:text-red-200 text-xs font-medium border border-red-500/20 transition-colors cursor-pointer ml-1"
            title="Cerrar sesión de forma segura"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cerrar Sesión</span>
          </button>
        </div>
      </header>

      {/* Main Body with Sidebar & Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar Menu */}
        <aside className="w-full md:w-64 bg-[#121418] border-r border-white/5 p-4 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto shrink-0 select-none">
          <div className="hidden md:block px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            Secciones de la Página
          </div>

          {[
            { id: "hero", label: "Hero Principal", icon: <Sparkles className="w-4 h-4 text-capelton-green" /> },
            { id: "models", label: "Modelos y Renders 3D", badge: "31", icon: <Box className="w-4 h-4 text-cyan-400" /> },
            { id: "fichas", label: "Fichas Técnicas (ES / EN)", badge: "Matriz", icon: <FileText className="w-4 h-4 text-rose-400" /> },
            { id: "reels", label: "Videos / Reels Instagram", icon: <Video className="w-4 h-4 text-pink-400" /> },
            { id: "scrolly", label: "Despiece 3D Scrolly", icon: <Layers className="w-4 h-4 text-emerald-400" /> },
            { id: "why", label: "Por qué Capelton", icon: <CheckCircle2 className="w-4 h-4 text-blue-400" /> },
            { id: "ventarenta", label: "Venta vs Renta", icon: <Sliders className="w-4 h-4 text-purple-400" /> },
            { id: "categories", label: "Categorías Bento", icon: <FolderOpen className="w-4 h-4 text-amber-400" /> },
            { id: "projects", label: "Proyectos y Casos", icon: <ImageIcon className="w-4 h-4 text-cyan-400" /> },
            { id: "about", label: "Nosotros y Métricas", icon: <FileText className="w-4 h-4 text-yellow-400" /> },
            { id: "contact", label: "Contacto y Teléfonos", icon: <Phone className="w-4 h-4 text-green-400" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all text-left cursor-pointer whitespace-nowrap md:whitespace-normal ${
                activeTab === item.id
                  ? "bg-capelton-green/15 text-white font-semibold border border-capelton-green/30"
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {"badge" in item && item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                  {item.badge}
                </span>
              )}
              <ChevronRight
                className={`w-3.5 h-3.5 hidden md:block opacity-40 ${
                  activeTab === item.id ? "text-capelton-green opacity-100" : ""
                }`}
              />
            </button>
          ))}
        </aside>

        {/* Right Content Editor Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-5xl">
          {/* TAB 1: HERO */}
          {activeTab === "hero" && (
            <SectionHero
              hero={data.hero}
              onChange={(nextHero) => updateSection("hero", nextHero)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 2: MODELOS Y RENDERS 3D */}
          {activeTab === "models" && (
            <SectionModels
              modelsMedia={data.modelsMedia}
              onUpdateModel={updateModelMedia}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB: FICHAS TÉCNICAS (MATRIZ GLOBAL ES / EN) */}
          {activeTab === "fichas" && (
            <SectionFichasMatrix
              modelsMedia={data.modelsMedia}
              onUpdateModel={updateModelMedia}
              onUploadPDF={uploadImageToServer}
            />
          )}

          {/* TAB 2: REELS & VIDEOS */}
          {activeTab === "reels" && (
            <SectionReels
              reelsSection={data.reelsSection}
              onChange={(nextReels) => updateSection("reelsSection", nextReels)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 3: SCROLLYTELLING */}
          {activeTab === "scrolly" && (
            <SectionScrollytelling
              scrolly={data.scrollytelling}
              onChange={(nextScrolly) => updateSection("scrollytelling", nextScrolly)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 4: WHY CAPELTON */}
          {activeTab === "why" && (
            <SectionWhyCapelton
              why={data.whyCapelton}
              onChange={(nextWhy) => updateSection("whyCapelton", nextWhy)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 5: VENTA VS RENTA */}
          {activeTab === "ventarenta" && (
            <SectionVentaRenta
              ventaRenta={data.ventaRenta}
              onChange={(nextVR) => updateSection("ventaRenta", nextVR)}
            />
          )}

          {/* TAB 6: CATEGORIES BENTO */}
          {activeTab === "categories" && (
            <SectionCategories
              categoriesGrid={data.categoryGrid}
              onChange={(nextGrid) => updateSection("categoryGrid", nextGrid)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 7: PROJECTS */}
          {activeTab === "projects" && (
            <SectionProjects
              projectsSection={data.projectsSection}
              onChange={(nextProj) => updateSection("projectsSection", nextProj)}
              onUploadImage={uploadImageToServer}
            />
          )}

          {/* TAB 8: ABOUT */}
          {activeTab === "about" && (
            <SectionAbout
              about={data.aboutSection}
              onChange={(nextAbout) => updateSection("aboutSection", nextAbout)}
            />
          )}

          {/* TAB 9: CONTACT */}
          {activeTab === "contact" && (
            <SectionContact
              contact={data.contactSettings}
              onChange={(nextContact) => updateSection("contactSettings", nextContact)}
            />
          )}
        </main>
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border text-xs font-medium animate-in fade-in slide-in-from-bottom-2 ${
            toast.type === "success"
              ? "bg-[#102419] text-emerald-300 border-emerald-700/60"
              : toast.type === "error"
              ? "bg-[#281216] text-red-300 border-red-700/60"
              : "bg-[#181d24] text-neutral-200 border-neutral-700"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0" />
          ) : toast.type === "error" ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          ) : (
            <HelpCircle className="w-4 h-4 text-neutral-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

// ==========================================
// IMAGE SELECTOR COMPONENT (Supports Catalog Presets, Upload, and Custom URL)
// ==========================================
function ImageField({
  label,
  value,
  onChange,
  onUpload,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onUpload?: (file: File) => Promise<string | null>;
}) {
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;
    setIsUploading(true);
    const resultUrl = await onUpload(file);
    if (resultUrl) {
      onChange(resultUrl);
    }
    setIsUploading(false);
    if (e.target) e.target.value = "";
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-neutral-300">{label}</label>
      <div className="flex items-start gap-4 p-3 bg-black/30 rounded-xl border border-white/5">
        {/* Thumbnail Preview */}
        <div className="relative w-24 h-16 rounded-lg bg-neutral-900 border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            <Image
              src={value}
              alt="Vista previa"
              fill
              className="object-contain p-1"
              unoptimized
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-neutral-600" />
          )}
        </div>

        {/* Input & Action Buttons */}
        <div className="flex-1 space-y-2 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/models/... o https://..."
            className="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-neutral-700 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCatalogModal(true)}
              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer"
            >
              <FolderOpen className="w-3 h-3 text-capelton-green" />
              <span>Elegir del Catálogo</span>
            </button>

            {onUpload && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Upload className="w-3 h-3 text-blue-400" />
                  <span>{isUploading ? "Subiendo..." : "Subir Archivo"}</span>
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFile}
                  accept="image/*"
                  className="hidden"
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Catalog Modal */}
      {showCatalogModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181b21] max-w-2xl w-full rounded-2xl p-6 border border-white/10 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-bold text-white text-sm">Biblioteca de Imágenes Capelton</h3>
              <button
                onClick={() => setShowCatalogModal(false)}
                className="text-neutral-400 hover:text-white text-xs px-2 py-1 rounded bg-white/5"
              >
                Cerrar
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto py-4">
              {PRESET_IMAGES.map((img, i) => (
                <div
                  key={i}
                  onClick={() => {
                    onChange(img.src);
                    setShowCatalogModal(false);
                  }}
                  className={`p-2 rounded-xl bg-neutral-900 border transition-all cursor-pointer text-left hover:border-capelton-green hover:scale-[1.02] ${
                    value === img.src ? "border-capelton-green ring-1 ring-capelton-green" : "border-white/5"
                  }`}
                >
                  <div className="relative w-full h-24 rounded-lg bg-black/40 overflow-hidden mb-2">
                    <Image
                      src={img.src}
                      alt={img.label}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                  </div>
                  <div className="text-[11px] font-medium text-white line-clamp-1">{img.label}</div>
                  <div className="text-[9px] text-neutral-500 font-mono truncate">{img.src}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// TECHNICAL SPEC SHEET SELECTOR COMPONENT (Supports Official Presets, Upload, and Custom URL)
// ==========================================
function TechnicalSheetField({
  label,
  flag,
  market,
  value,
  onChange,
  presets,
  onUpload,
}: {
  label: string;
  flag: string;
  market: "es" | "en";
  value: string;
  onChange: (url: string) => void;
  presets: Array<{ label: string; url: string }>;
  onUpload?: (file: File) => Promise<string | null>;
}) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;
    setIsUploading(true);
    const resultUrl = await onUpload(file);
    if (resultUrl) {
      onChange(resultUrl);
    }
    setIsUploading(false);
    if (e.target) e.target.value = "";
  };

  const isAssigned = Boolean(value && value.trim().length > 0);
  const cleanFilename = isAssigned ? value.split("/").pop()?.split("?")[0] : "";

  return (
    <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
      {/* Header with market badge & status */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-base select-none">{flag}</span>
          <span className="text-xs font-bold text-white tracking-tight">{label}</span>
        </div>
        {isAssigned ? (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30 flex items-center gap-1 shrink-0">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Asignada</span>
          </span>
        ) : market === "es" ? (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30 flex items-center gap-1 shrink-0">
            <AlertCircle className="w-3 h-3 text-amber-400" />
            <span>En Revisión Técnica</span>
          </span>
        ) : (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 font-semibold border border-blue-500/30 flex items-center gap-1 shrink-0">
            <span>Custom Build Only</span>
          </span>
        )}
      </div>

      {/* Preset Dropdown Selector */}
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-neutral-400 flex items-center justify-between">
          <span>Seleccionar del catálogo oficial ({presets.length} disponibles):</span>
        </label>
        <select
          value={presets.some((p) => p.url === value) ? value : ""}
          onChange={(e) => {
            if (e.target.value !== "") {
              onChange(e.target.value);
            }
          }}
          className="w-full px-3 py-2 rounded-lg bg-black/70 border border-neutral-700 text-xs text-white focus:outline-none focus:border-capelton-green transition-colors cursor-pointer"
        >
          <option value="">-- Seleccionar ficha técnica del listado --</option>
          {presets.map((p) => (
            <option key={p.url} value={p.url}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {/* Manual URL Input */}
      <div className="space-y-1">
        <label className="text-[11px] font-medium text-neutral-400">
          URL / Ruta física del archivo PDF:
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              market === "es"
                ? "/fichas-tecnicas/CM-8M.pdf"
                : "/fichas-tecnicas/CAP-US-Mobile-Office-8x28-Open.pdf"
            }
            className="flex-1 px-3 py-1.5 rounded-lg bg-black/60 border border-neutral-700 text-xs text-white placeholder-neutral-500 font-mono focus:outline-none focus:border-capelton-green"
          />
        </div>
      </div>

      {/* Action Buttons: Preview, Review, Upload */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/5">
        {isAssigned ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer border border-white/10"
            title="Abrir y verificar PDF en nueva pestaña"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ver PDF ({cleanFilename})</span>
            <ExternalLink className="w-3 h-3 text-neutral-400" />
          </a>
        ) : (
          <span className="text-[10px] text-neutral-400 italic">
            {market === "es"
              ? "Sin ficha asignada • El sitio mostrará botón de solicitar a ingeniería"
              : "Sin ficha asignada • El sitio mostrará fabricación bajo solicitud (US)"}
          </span>
        )}

        <div className="flex-1" />

        {/* Clear / Mark in Review */}
        {isAssigned && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer"
            title={market === "es" ? "Marcar en revisión técnica" : "Marcar como fabricación especial / Custom only"}
          >
            <AlertCircle className="w-3 h-3 text-amber-400" />
            <span>{market === "es" ? "Marcar en Revisión" : "Custom Only"}</span>
          </button>
        )}

        {/* Upload custom PDF */}
        {onUpload && (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white text-[11px] font-medium transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
              title="Subir nuevo archivo PDF al servidor"
            >
              <Upload className="w-3 h-3 text-blue-400" />
              <span>{isUploading ? "Subiendo..." : "Subir PDF"}</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFile}
              accept=".pdf,application/pdf"
              className="hidden"
            />
          </>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 1. SECTION HERO EDITOR
// ==========================================
function SectionHero({
  hero,
  onChange,
  onUploadImage,
}: {
  hero: HeroContent;
  onChange: (next: HeroContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const update = (key: keyof HeroContent, val: any) => {
    onChange({ ...hero, [key]: val });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Hero Principal de la Portada</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Modifica el titular animado, el subtítulo, las llamadas a la acción y la fotografía insignia 3D.
        </p>
      </div>

      {/* Flagship Image */}
      <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-capelton-green" />
          <span>Fotografía Insignia del Hero (Render Principal 3D)</span>
        </h3>
        <ImageField
          label="URL o Ruta de la Imagen Insignia"
          value={hero.flagshipImage}
          onChange={(url) => update("flagshipImage", url)}
          onUpload={onUploadImage}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">
              Nota al pie de imagen (ES)
            </label>
            <input
              type="text"
              value={hero.flagshipFootnote}
              onChange={(e) => update("flagshipFootnote", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">
              Nota al pie de imagen (EN)
            </label>
            <input
              type="text"
              value={hero.flagshipFootnoteEn}
              onChange={(e) => update("flagshipFootnoteEn", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>
      </div>

      {/* Headlines & Copys */}
      <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-capelton-green" />
          <span>Textos Principales del Hero</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">
              Cintillo Superior / Eyebrow (ES)
            </label>
            <input
              type="text"
              value={hero.overline}
              onChange={(e) => update("overline", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">
              Cintillo Superior / Eyebrow (EN)
            </label>
            <input
              type="text"
              value={hero.overlineEn}
              onChange={(e) => update("overlineEn", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">
            Titular Principal (ES)
          </label>
          <input
            type="text"
            value={hero.headline}
            onChange={(e) => update("headline", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-sm text-white font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">
            Titular Principal (EN)
          </label>
          <input
            type="text"
            value={hero.headlineEn}
            onChange={(e) => update("headlineEn", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-sm text-white font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">
            Subtítulo Descriptivo (ES)
          </label>
          <textarea
            rows={2}
            value={hero.subtitle}
            onChange={(e) => update("subtitle", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">
            Subtítulo Descriptivo (EN)
          </label>
          <textarea
            rows={2}
            value={hero.subtitleEn}
            onChange={(e) => update("subtitleEn", e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
          />
        </div>
      </div>

      {/* Calls to Action */}
      <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
        <h3 className="text-sm font-bold text-white">Botones de Acción (CTAs)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3 p-3 bg-black/20 rounded-xl">
            <span className="text-xs font-bold text-capelton-green">Botón Primario</span>
            <input
              type="text"
              placeholder="Texto (ES)"
              value={hero.ctaPrimaryText}
              onChange={(e) => update("ctaPrimaryText", e.target.value)}
              className="w-full px-3 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
            />
            <input
              type="text"
              placeholder="Enlace (ej. /#modelos)"
              value={hero.ctaPrimaryLink}
              onChange={(e) => update("ctaPrimaryLink", e.target.value)}
              className="w-full px-3 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>

          <div className="space-y-3 p-3 bg-black/20 rounded-xl">
            <span className="text-xs font-bold text-capelton-green">Botón Secundario (WhatsApp)</span>
            <input
              type="text"
              placeholder="Texto (ES)"
              value={hero.ctaSecondaryText}
              onChange={(e) => update("ctaSecondaryText", e.target.value)}
              className="w-full px-3 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
            />
            <input
              type="text"
              placeholder="Enlace WhatsApp"
              value={hero.ctaSecondaryLink}
              onChange={(e) => update("ctaSecondaryLink", e.target.value)}
              className="w-full px-3 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. SECTION REELS & VIDEOS EDITOR
// ==========================================
function SectionReels({
  reelsSection,
  onChange,
  onUploadImage,
}: {
  reelsSection: ReelsSectionContent;
  onChange: (next: ReelsSectionContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const updateReel = (id: number, key: keyof ReelItemContent, val: any) => {
    const nextReels = reelsSection.reels.map((r) => (r.id === id ? { ...r, [key]: val } : r));
    onChange({ ...reelsSection, reels: nextReels });
  };

  const addReel = () => {
    const nextId = Math.max(...reelsSection.reels.map((r) => r.id), 0) + 1;
    const newReel: ReelItemContent = {
      id: nextId,
      channel: "Planta de Fabricación",
      code: "NUEVO VIDEO",
      title: "Nuevo Video Demostrativo",
      titleEn: "New Showcase Video",
      tagline: "Calidad y rigidez comprobada.",
      taglineEn: "Certified structural quality.",
      quote: "Fabricación de alta ingeniería para obra e industria.",
      quoteEn: "High engineering manufacturing for industrial sites.",
      specs: ["Acero Reforzado", "Entrega Inmediata"],
      specsEn: ["Reinforced Steel", "Immediate Delivery"],
      videoSrc: "/videos/reel-1.mp4",
      posterSrc: "/videos/reel-1.jpg",
      instagramUrl: "https://www.instagram.com/capeltonmexico/",
      duration: "0:30",
    };
    onChange({ ...reelsSection, reels: [...reelsSection.reels, newReel] });
  };

  const removeReel = (id: number) => {
    if (confirm("¿Deseas eliminar este video/reel?")) {
      onChange({ ...reelsSection, reels: reelsSection.reels.filter((r) => r.id !== id) });
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Videos y Reels de Instagram</h2>
          <p className="text-xs text-neutral-400 mt-1">
            Administra los enlaces de video MP4, links a publicaciones de Instagram, imágenes de portada y textos de la consola táctica.
          </p>
        </div>
        <button
          onClick={addReel}
          className="px-3 py-1.5 rounded-lg bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Agregar Video</span>
        </button>
      </div>

      {/* Section Headings */}
      <div className="p-4 rounded-xl bg-[#16181d] border border-white/5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Título de la Sección (ES)</label>
            <input
              type="text"
              value={reelsSection.heading}
              onChange={(e) => onChange({ ...reelsSection, heading: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Título de la Sección (EN)</label>
            <input
              type="text"
              value={reelsSection.headingEn}
              onChange={(e) => onChange({ ...reelsSection, headingEn: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>
      </div>

      {/* Reels List */}
      <div className="space-y-6">
        {reelsSection.reels.map((reel, index) => (
          <div
            key={reel.id}
            className="p-5 rounded-2xl bg-[#16181d] border border-white/10 space-y-4 relative"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-capelton-green uppercase tracking-wider font-mono">
                Reel #{index + 1} — {reel.title}
              </span>
              {reelsSection.reels.length > 1 && (
                <button
                  onClick={() => removeReel(reel.id)}
                  className="text-neutral-500 hover:text-red-400 p-1 rounded transition-colors cursor-pointer"
                  title="Eliminar este video"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Video & Poster Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-neutral-300">
                  Archivo / Link del Video (MP4)
                </label>
                <input
                  type="text"
                  value={reel.videoSrc}
                  onChange={(e) => updateReel(reel.id, "videoSrc", e.target.value)}
                  placeholder="/videos/reel-1.mp4 o https://.../video.mp4"
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white font-mono"
                />
                <span className="text-[10px] text-neutral-500 block">
                  Ruta local en /videos/ o URL externa HTTPS reproducible.
                </span>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-neutral-300">
                  Enlace a Publicación en Instagram
                </label>
                <input
                  type="text"
                  value={reel.instagramUrl}
                  onChange={(e) => updateReel(reel.id, "instagramUrl", e.target.value)}
                  placeholder="https://www.instagram.com/p/DdmVHWHBuyK/"
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-pink-300 font-mono"
                />
                <span className="text-[10px] text-neutral-500 block">
                  URL del post o reel oficial de Instagram.
                </span>
              </div>
            </div>

            {/* Poster / Thumbnail image */}
            <ImageField
              label="Imagen de Portada del Video (Poster JPG/WebP)"
              value={reel.posterSrc}
              onChange={(url) => updateReel(reel.id, "posterSrc", url)}
              onUpload={onUploadImage}
            />

            {/* Texts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título del Video (ES)</label>
                <input
                  type="text"
                  value={reel.title}
                  onChange={(e) => updateReel(reel.id, "title", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título del Video (EN)</label>
                <input
                  type="text"
                  value={reel.titleEn}
                  onChange={(e) => updateReel(reel.id, "titleEn", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Frase de Impacto (Tagline)</label>
                <input
                  type="text"
                  value={reel.tagline}
                  onChange={(e) => updateReel(reel.id, "tagline", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Duración (ej. 0:41)</label>
                <input
                  type="text"
                  value={reel.duration}
                  onChange={(e) => updateReel(reel.id, "duration", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white text-center font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Cita / Explicación del Video</label>
              <textarea
                rows={2}
                value={reel.quote}
                onChange={(e) => updateReel(reel.id, "quote", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 3. SECTION SCROLLYTELLING EDITOR
// ==========================================
function SectionScrollytelling({
  scrolly,
  onChange,
  onUploadImage,
}: {
  scrolly: ScrollytellingContent;
  onChange: (next: ScrollytellingContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const updateStage = (id: number, key: string, val: any) => {
    const nextStages = scrolly.stages.map((s) => (s.id === id ? { ...s, [key]: val } : s));
    onChange({ ...scrolly, stages: nextStages });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Despiece 3D & Scrollytelling</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Personaliza las 3 etapas interactivas: Chasis Estructural (Exterior), Muros Aislados de 3” y Habitabilidad Interior.
        </p>
      </div>

      <div className="space-y-6">
        {scrolly.stages.map((stage) => (
          <div key={stage.id} className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-capelton-green font-mono uppercase">
                Etapa {stage.id + 1} — {stage.title}
              </span>
              <span className="text-xs text-neutral-500 font-mono">{stage.step}</span>
            </div>

            <ImageField
              label={`Fotografía / Render de la Etapa ${stage.id + 1}`}
              value={stage.src}
              onChange={(url) => updateStage(stage.id, "src", url)}
              onUpload={onUploadImage}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título (ES)</label>
                <input
                  type="text"
                  value={stage.title}
                  onChange={(e) => updateStage(stage.id, "title", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título (EN)</label>
                <input
                  type="text"
                  value={stage.titleEn}
                  onChange={(e) => updateStage(stage.id, "titleEn", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Métrica Destacada (ej. 100% Anti-torsión)</label>
                <input
                  type="text"
                  value={stage.metric}
                  onChange={(e) => updateStage(stage.id, "metric", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Subtítulo de Métrica</label>
                <input
                  type="text"
                  value={stage.metricSub}
                  onChange={(e) => updateStage(stage.id, "metricSub", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Descripción Técnica</label>
              <textarea
                rows={2}
                value={stage.description}
                onChange={(e) => updateStage(stage.id, "description", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 4. SECTION WHY CAPELTON EDITOR
// ==========================================
function SectionWhyCapelton({
  why,
  onChange,
  onUploadImage,
}: {
  why: WhyCapeltonContent;
  onChange: (next: WhyCapeltonContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const updatePillar = (id: string, key: string, val: any) => {
    const nextPillars = why.pillars.map((p) => (p.id === id ? { ...p, [key]: val } : p));
    onChange({ ...why, pillars: nextPillars });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Por qué Capelton (4 Pilares)</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Edita las fotografías y textos de las tarjetas horizontales y el contenido de los modales detallados.
        </p>
      </div>

      <div className="space-y-6">
        {why.pillars.map((pillar, i) => (
          <div key={pillar.id} className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
            <span className="text-xs font-bold text-capelton-green font-mono uppercase">
              Pilar {i + 1} — {pillar.eyebrow}
            </span>

            <ImageField
              label={`Fotografía del Pilar ${i + 1}`}
              value={pillar.image}
              onChange={(url) => updatePillar(pillar.id, "image", url)}
              onUpload={onUploadImage}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título de la Tarjeta (ES)</label>
                <input
                  type="text"
                  value={pillar.title}
                  onChange={(e) => updatePillar(pillar.id, "title", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1">Título de la Tarjeta (EN)</label>
                <input
                  type="text"
                  value={pillar.titleEn}
                  onChange={(e) => updatePillar(pillar.id, "titleEn", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={pillar.description}
                onChange={(e) => updatePillar(pillar.id, "description", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 5. SECTION VENTA VS RENTA EDITOR
// ==========================================
function SectionVentaRenta({
  ventaRenta,
  onChange,
}: {
  ventaRenta: VentaRentaContent;
  onChange: (next: VentaRentaContent) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Venta Directa vs Renta Flexible</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Configura los títulos, beneficios clave y llamadas a la acción de las dos modalidades comerciales.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Card Venta */}
        <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
          <span className="text-xs font-bold text-capelton-green font-mono uppercase">
            Tarjeta 1: Venta Directa
          </span>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Título</label>
            <input
              type="text"
              value={ventaRenta.ventaCard.title}
              onChange={(e) =>
                onChange({
                  ...ventaRenta,
                  ventaCard: { ...ventaRenta.ventaCard, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Descripción</label>
            <textarea
              rows={3}
              value={ventaRenta.ventaCard.description}
              onChange={(e) =>
                onChange({
                  ...ventaRenta,
                  ventaCard: { ...ventaRenta.ventaCard, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>

        {/* Card Renta */}
        <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
          <span className="text-xs font-bold text-capelton-green font-mono uppercase">
            Tarjeta 2: Renta Flexible
          </span>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Título</label>
            <input
              type="text"
              value={ventaRenta.rentaCard.title}
              onChange={(e) =>
                onChange({
                  ...ventaRenta,
                  rentaCard: { ...ventaRenta.rentaCard, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white font-semibold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Descripción</label>
            <textarea
              rows={3}
              value={ventaRenta.rentaCard.description}
              onChange={(e) =>
                onChange({
                  ...ventaRenta,
                  rentaCard: { ...ventaRenta.rentaCard, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. SECTION CATEGORIES BENTO EDITOR
// ==========================================
function SectionCategories({
  categoriesGrid,
  onChange,
  onUploadImage,
}: {
  categoriesGrid: CategoryGridContent;
  onChange: (next: CategoryGridContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const updateCategory = (id: string, key: string, val: any) => {
    const nextCats = categoriesGrid.categories.map((c) => (c.id === id ? { ...c, [key]: val } : c));
    onChange({ ...categoriesGrid, categories: nextCats });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Categorías (Bento Grid)</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Cambia las fotografías y textos de cada una de las 8 líneas de productos de Capelton México.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categoriesGrid.categories.map((cat) => (
          <div key={cat.id} className="p-4 rounded-xl bg-[#16181d] border border-white/5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <span className="text-xs font-bold text-white">{cat.name}</span>
              <span className="text-[10px] text-capelton-green font-mono">{cat.badge}</span>
            </div>

            <ImageField
              label="Fotografía de la Categoría"
              value={cat.image}
              onChange={(url) => updateCategory(cat.id, "image", url)}
              onUpload={onUploadImage}
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Nombre</label>
                <input
                  type="text"
                  value={cat.name}
                  onChange={(e) => updateCategory(cat.id, "name", e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Badge</label>
                <input
                  type="text"
                  value={cat.badge}
                  onChange={(e) => updateCategory(cat.id, "badge", e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={cat.tagline}
                onChange={(e) => updateCategory(cat.id, "tagline", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 7. SECTION PROJECTS EDITOR
// ==========================================
function SectionProjects({
  projectsSection,
  onChange,
  onUploadImage,
}: {
  projectsSection: ProjectsSectionContent;
  onChange: (next: ProjectsSectionContent) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const updateProject = (id: string, key: string, val: any) => {
    const nextProjs = projectsSection.projects.map((p) => (p.id === id ? { ...p, [key]: val } : p));
    onChange({ ...projectsSection, projects: nextProjs });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Proyectos y Casos de Éxito</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Cambia las fotografías reales y descripciones de los despliegues de Capelton en campo.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projectsSection.projects.map((proj) => (
          <div key={proj.id} className="p-4 rounded-xl bg-[#16181d] border border-white/5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <span className="text-xs font-bold text-white">{proj.title}</span>
              <span className="text-[10px] text-neutral-400 font-mono">{proj.location}</span>
            </div>

            <ImageField
              label="Fotografía del Proyecto en Campo"
              value={proj.image}
              onChange={(url) => updateProject(proj.id, "image", url)}
              onUpload={onUploadImage}
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Nombre</label>
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) => updateProject(proj.id, "title", e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Ubicación</label>
                <input
                  type="text"
                  value={proj.location}
                  onChange={(e) => updateProject(proj.id, "location", e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-neutral-400 mb-1">Descripción</label>
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-neutral-700 text-xs text-white"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 8. SECTION ABOUT & STATS EDITOR
// ==========================================
function SectionAbout({
  about,
  onChange,
}: {
  about: AboutSectionContent;
  onChange: (next: AboutSectionContent) => void;
}) {
  const updateStat = (index: number, key: string, val: any) => {
    const nextStats = [...about.stats];
    nextStats[index] = { ...nextStats[index], [key]: val };
    onChange({ ...about, stats: nextStats });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Nosotros y Métricas Institucionales</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Actualiza las 4 cifras institucionales y los copys de cierre de la página principal.
        </p>
      </div>

      <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">Titular de Cierre (ES)</label>
          <input
            type="text"
            value={about.heading}
            onChange={(e) => onChange({ ...about, heading: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-400 mb-1">Cuerpo del Mensaje</label>
          <textarea
            rows={3}
            value={about.body}
            onChange={(e) => onChange({ ...about, body: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
          {about.stats.map((stat, i) => (
            <div key={i} className="p-3 bg-black/30 rounded-xl space-y-1.5 border border-white/5">
              <span className="text-[10px] text-capelton-green font-mono uppercase font-bold">Métrica {i + 1}</span>
              <input
                type="text"
                placeholder="Valor (ej. +15)"
                value={stat.value}
                onChange={(e) => updateStat(i, "value", e.target.value)}
                className="w-full px-2 py-1 rounded bg-black/40 border border-neutral-700 text-xs text-white font-bold"
              />
              <input
                type="text"
                placeholder="Etiqueta"
                value={stat.label}
                onChange={(e) => updateStat(i, "label", e.target.value)}
                className="w-full px-2 py-1 rounded bg-black/40 border border-neutral-700 text-[11px] text-white"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 9. SECTION CONTACT SETTINGS EDITOR
// ==========================================
function SectionContact({
  contact,
  onChange,
}: {
  contact: ContactSettingsContent;
  onChange: (next: ContactSettingsContent) => void;
}) {
  const update = (key: keyof ContactSettingsContent, val: string) => {
    onChange({ ...contact, [key]: val });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white tracking-tight">Canales de Contacto y Atención</h2>
        <p className="text-xs text-neutral-400 mt-1">
          Actualiza los números de teléfono, enlaces de WhatsApp oficiales y horarios de atención.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Ventas */}
        <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-3">
          <span className="text-xs font-bold text-capelton-green font-mono uppercase">
            Canal de Ventas Directas
          </span>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Teléfono</label>
            <input
              type="text"
              value={contact.ventasPhone}
              onChange={(e) => update("ventasPhone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Enlace Directo WhatsApp</label>
            <input
              type="text"
              value={contact.ventasWaLink}
              onChange={(e) => update("ventasWaLink", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-emerald-300 font-mono"
            />
          </div>
        </div>

        {/* Rentas */}
        <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-3">
          <span className="text-xs font-bold text-capelton-green font-mono uppercase">
            Canal de Rentas
          </span>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Teléfono</label>
            <input
              type="text"
              value={contact.rentasPhone}
              onChange={(e) => update("rentasPhone", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-400 mb-1">Enlace Directo WhatsApp</label>
            <input
              type="text"
              value={contact.rentasWaLink}
              onChange={(e) => update("rentasWaLink", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-neutral-700 text-xs text-emerald-300 font-mono"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 10. SECTION INDIVIDUAL MODELS & RENDERS 3D
// ==========================================
function SectionModels({
  modelsMedia,
  onUpdateModel,
  onUploadImage,
}: {
  modelsMedia: Record<string, ModelMediaContent>;
  onUpdateModel: (slug: string, media: Partial<ModelMediaContent>) => void;
  onUploadImage: (file: File) => Promise<string | null>;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>("cm10m");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoriesList = [
    { id: "all", label: "Todos (31)" },
    { id: "oficinas", label: "Oficinas Móviles" },
    { id: "casetas", label: "Casetas de Vigilancia" },
    { id: "sanitarios", label: "Sanitarios" },
    { id: "dormitorios", label: "Dormitorios" },
    { id: "comedores", label: "Comedores" },
    { id: "contenedores", label: "Minibodegas" },
    { id: "consultorios", label: "Consultorios" },
  ];

  interface DisplayModelItem {
    slug: string;
    modelCode: string;
    title: string;
    category: string;
    categoryName: string;
    images: string[];
    blueprintUrl: string;
    technicalSheetUrl: string;
    technicalSheetUrlEn: string;
  }

  // Merge default productsData with live modelsMedia from context
  const modelsList = useMemo<DisplayModelItem[]>(() => {
    return (productsData as any[]).map((prod) => {
      const live = modelsMedia?.[prod.slug];
      const images: string[] = live?.images && live.images.length > 0 ? live.images : prod.images || [];
      const blueprintUrl: string =
        live?.blueprintUrl !== undefined ? live.blueprintUrl : (prod.blueprintUrl || "");
      const technicalSheetUrl: string =
        live?.technicalSheetUrl !== undefined
          ? live.technicalSheetUrl
          : (prod.technicalSheetUrl || "");
      const technicalSheetUrlEn: string =
        live?.technicalSheetUrlEn !== undefined
          ? live.technicalSheetUrlEn
          : ((prod as any).technicalSheetUrlEn || "");
      return {
        slug: prod.slug,
        modelCode: prod.modelCode,
        title: prod.title,
        category: prod.category,
        categoryName: prod.categoryName || prod.category,
        images,
        blueprintUrl,
        technicalSheetUrl,
        technicalSheetUrlEn,
      };
    });
  }, [modelsMedia]);

  const filtered = useMemo<DisplayModelItem[]>(() => {
    return modelsList.filter((m: DisplayModelItem) => {
      const matchesSearch =
        m.modelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.slug.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "all" || m.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [modelsList, searchQuery, selectedCategory]);

  const activeModel: DisplayModelItem =
    modelsList.find((m: DisplayModelItem) => m.slug === selectedSlug) ||
    filtered[0] ||
    modelsList[0];

  // Handlers for active model
  const handleUpdateMainImage = (url: string) => {
    if (!activeModel) return;
    const nextImages = [...activeModel.images];
    if (nextImages.length === 0) {
      nextImages.push(url);
    } else {
      nextImages[0] = url;
    }
    onUpdateModel(activeModel.slug, { images: nextImages });
  };

  const handleUpdateAdditionalImage = (index: number, url: string) => {
    if (!activeModel) return;
    const nextImages = [...activeModel.images];
    nextImages[index] = url;
    onUpdateModel(activeModel.slug, { images: nextImages });
  };

  const handleAddAdditionalImage = () => {
    if (!activeModel) return;
    const nextImages = [...activeModel.images, ""];
    onUpdateModel(activeModel.slug, { images: nextImages });
  };

  const handleRemoveImage = (index: number) => {
    if (!activeModel) return;
    if (activeModel.images.length <= 1) {
      alert("El modelo debe tener al menos una imagen (la fachada o render principal).");
      return;
    }
    const nextImages = activeModel.images.filter((_, i) => i !== index);
    onUpdateModel(activeModel.slug, { images: nextImages });
  };

  const handleMoveImage = (fromIndex: number, toIndex: number) => {
    if (!activeModel) return;
    if (toIndex < 0 || toIndex >= activeModel.images.length) return;
    const nextImages = [...activeModel.images];
    const [moved] = nextImages.splice(fromIndex, 1);
    nextImages.splice(toIndex, 0, moved);
    onUpdateModel(activeModel.slug, { images: nextImages });
  };

  const handleUpdateBlueprint = (url: string) => {
    if (!activeModel) return;
    onUpdateModel(activeModel.slug, { blueprintUrl: url });
  };

  const handleUpdateTechnicalSheet = (url: string) => {
    if (!activeModel) return;
    onUpdateModel(activeModel.slug, { technicalSheetUrl: url });
  };

  const handleUpdateTechnicalSheetEn = (url: string) => {
    if (!activeModel) return;
    onUpdateModel(activeModel.slug, { technicalSheetUrlEn: url });
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white tracking-tight">Modelos y Renders 3D</h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">
              31 Modelos Activos
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-1">
            Gestiona la foto principal, otras caras/ángulos, renders 3D, vistas interiores y plano arquitectónico de cada modelo.
          </p>
        </div>

        {activeModel && (
          <Link
            href={`/modelos/${activeModel.slug}`}
            target="_blank"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-capelton-green/15 text-capelton-green hover:bg-capelton-green/25 border border-capelton-green/30 text-xs font-semibold transition-colors"
          >
            <span>Ver {activeModel.modelCode} en Vivo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* 2-Column Layout: Left Model Selector & Right Model Media Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Search, Category Filters, Model Selector List (Col 4) */}
        <div className="lg:col-span-4 bg-[#14171d] rounded-2xl p-4 border border-white/5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Buscar por código (ej. CM-10M, CMD)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-neutral-700 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-[10px] px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold"
                    : "bg-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Model Cards Scroll List */}
          <div className="max-h-[640px] overflow-y-auto space-y-1.5 pr-1">
            {filtered.length === 0 ? (
              <div className="p-4 text-center text-xs text-neutral-500">
                No se encontraron modelos con los filtros seleccionados.
              </div>
            ) : (
              filtered.map((m) => {
                const isSelected = activeModel?.slug === m.slug;
                const mainImg = m.images?.[0] || "/placeholder.png";
                return (
                  <button
                    key={m.slug}
                    onClick={() => setSelectedSlug(m.slug)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? "bg-cyan-950/40 border-cyan-500/50 shadow-md ring-1 ring-cyan-500/30"
                        : "bg-black/20 hover:bg-white/5 border-white/5 text-neutral-300"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative w-12 h-10 rounded-lg bg-neutral-900 border border-white/10 shrink-0 overflow-hidden flex items-center justify-center">
                      <Image
                        src={mainImg}
                        alt={m.modelCode}
                        fill
                        className="object-contain p-0.5"
                        unoptimized
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-neutral-200"}`}>
                          {m.modelCode}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-neutral-400 shrink-0">
                          {m.images.length} {m.images.length === 1 ? "foto" : "fotos"}
                        </span>
                      </div>
                      <p className="text-[10px] text-neutral-400 truncate mt-0.5">
                        {m.categoryName}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Model Media Editor (Col 8) */}
        {activeModel && (
          <div className="lg:col-span-8 space-y-6">
            {/* Card Header */}
            <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {activeModel.modelCode}
                  </h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-capelton-green/10 text-capelton-green border border-capelton-green/20">
                    {activeModel.categoryName}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-1 font-mono">
                  Slug: /modelos/{activeModel.slug} • Total Vistas: {activeModel.images.length}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/modelos/${activeModel.slug}`}
                  target="_blank"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ver Ficha</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </Link>
              </div>
            </div>

            {/* SECTION 1: FACHADA PRINCIPAL / PORTADA (Index 0) */}
            <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div>
                  <span className="text-xs font-bold text-cyan-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                    Render Principal / Portada (Vista 1)
                  </span>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Es la imagen principal que aparece en el catálogo de modelos, tarjetas y encabezado de la ficha técnica.
                  </p>
                </div>
                <span className="text-[10px] text-neutral-400 font-mono">
                  Posición #1
                </span>
              </div>

              <ImageField
                label="URL o Archivo del Render Principal"
                value={activeModel.images[0] || ""}
                onChange={handleUpdateMainImage}
                onUpload={onUploadImage}
              />
            </div>

            {/* SECTION 2: OTRAS CARAS, RENDERS ADICIONALES Y VISTAS DE INTERIOR (Index 1..n) */}
            <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/5">
                <div>
                  <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                    Otras Caras, Ángulos 3D y Vistas Interiores ({Math.max(0, activeModel.images.length - 1)})
                  </span>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Fachadas posteriores, laterales, perspectiva isométrica 3D, tarjas, sanitarios y vistas interiores.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddAdditionalImage}
                  className="px-3 py-1.5 rounded-lg bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Otra Vista/Cara</span>
                </button>
              </div>

              {activeModel.images.length <= 1 ? (
                <div className="p-6 text-center rounded-xl bg-black/20 border border-dashed border-white/10 text-neutral-400 text-xs space-y-2">
                  <p>Este modelo actualmente solo tiene el render principal.</p>
                  <button
                    type="button"
                    onClick={handleAddAdditionalImage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-capelton-green" />
                    <span>Agregar primera vista adicional</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeModel.images.slice(1).map((imgUrl, sliceIdx) => {
                    const actualIdx = sliceIdx + 1;
                    return (
                      <div
                        key={actualIdx}
                        className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-2"
                      >
                        <div className="flex items-center justify-between pb-1 border-b border-white/5">
                          <span className="text-[11px] font-bold text-neutral-300 font-mono flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-[10px] text-neutral-300">
                              #{actualIdx + 1}
                            </span>
                            Vista / Ángulo Alternativo
                          </span>

                          <div className="flex items-center gap-1">
                            {/* Move Up */}
                            <button
                              type="button"
                              onClick={() => handleMoveImage(actualIdx, actualIdx - 1)}
                              disabled={actualIdx <= 1}
                              title="Subir orden"
                              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>

                            {/* Move Down */}
                            <button
                              type="button"
                              onClick={() => handleMoveImage(actualIdx, actualIdx + 1)}
                              disabled={actualIdx >= activeModel.images.length - 1}
                              title="Bajar orden"
                              className="p-1 rounded hover:bg-white/10 text-neutral-400 hover:text-white disabled:opacity-20 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete */}
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(actualIdx)}
                              title="Eliminar esta vista"
                              className="p-1 rounded hover:bg-red-500/20 text-red-400 hover:text-red-300 cursor-pointer ml-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <ImageField
                          label={`Fotografía / Render Cara ${actualIdx + 1}`}
                          value={imgUrl}
                          onChange={(url) => handleUpdateAdditionalImage(actualIdx, url)}
                          onUpload={onUploadImage}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* SECTION 3: PLANO ARQUITECTÓNICO / BLUEPRINT 2D */}
            <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div>
                  <span className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider">
                    Plano Arquitectónico / Blueprint 2D
                  </span>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Diagrama esquemático con cotas y distribución interior, utilizado en el botón &quot;Plano Arquitectónico&quot; y comparador Duo.
                  </p>
                </div>
                <span className="text-[10px] text-neutral-400 font-mono">
                  SVG / PNG
                </span>
              </div>

              <ImageField
                label="URL o Archivo del Plano (Blueprint)"
                value={activeModel.blueprintUrl || ""}
                onChange={handleUpdateBlueprint}
                onUpload={onUploadImage}
              />
            </div>

            {/* SECTION 4: FICHAS TÉCNICAS OFICIALES (MÉXICO Y EE. UU.) */}
            <div className="p-5 rounded-2xl bg-[#16181d] border border-white/5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div>
                  <span className="text-xs font-bold text-rose-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Fichas Técnicas Oficiales (México y EE. UU.)
                  </span>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    Asigna o modifica la ficha técnica en español (sistema métrico) y el folleto técnico para EE. UU. (sistema imperial). Si dejas en blanco, la unidad se mantendrá en estado &quot;En revisión técnica&quot; sin exponer datos no ratificados.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tarjeta Español (México) */}
                <TechnicalSheetField
                  label="Ficha Técnica México (Español / Métrico)"
                  flag="🇲🇽"
                  market="es"
                  value={activeModel.technicalSheetUrl || ""}
                  onChange={handleUpdateTechnicalSheet}
                  presets={PRESET_FICHAS_ES}
                  onUpload={onUploadImage}
                />

                {/* Tarjeta Inglés (EE. UU.) */}
                <TechnicalSheetField
                  label="Technical Spec Sheet / Submittal USA (English / Imperial)"
                  flag="🇺🇸"
                  market="en"
                  value={activeModel.technicalSheetUrlEn || ""}
                  onChange={handleUpdateTechnicalSheetEn}
                  presets={PRESET_FICHAS_EN}
                  onUpload={onUploadImage}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 11. GLOBAL TECHNICAL SHEETS MATRIX (ES / EN)
// ==========================================
function SectionFichasMatrix({
  modelsMedia,
  onUpdateModel,
  onUploadPDF,
}: {
  modelsMedia: Record<string, ModelMediaContent>;
  onUpdateModel: (slug: string, media: Partial<ModelMediaContent>) => void;
  onUploadPDF: (file: File) => Promise<string | null>;
}) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoriesList = [
    { id: "all", label: "Todos (31)" },
    { id: "oficinas", label: "Oficinas Móviles" },
    { id: "casetas", label: "Casetas" },
    { id: "sanitarios", label: "Sanitarios" },
    { id: "dormitorios", label: "Dormitorios" },
    { id: "comedores", label: "Comedores" },
    { id: "contenedores", label: "Minibodegas" },
    { id: "consultorios", label: "Consultorios" },
  ];

  interface MatrixRowItem {
    slug: string;
    modelCode: string;
    title: string;
    category: string;
    categoryName: string;
    image: string;
    technicalSheetUrl: string;
    technicalSheetUrlEn: string;
  }

  const rows = useMemo<MatrixRowItem[]>(() => {
    return (productsData as any[]).map((prod) => {
      const live = modelsMedia?.[prod.slug];
      const image =
        live?.images && live.images.length > 0
          ? live.images[0]
          : prod.images?.[0] || "/placeholder.png";
      const technicalSheetUrl: string =
        live?.technicalSheetUrl !== undefined
          ? live.technicalSheetUrl
          : (prod.technicalSheetUrl || "");
      const technicalSheetUrlEn: string =
        live?.technicalSheetUrlEn !== undefined
          ? live.technicalSheetUrlEn
          : ((prod as any).technicalSheetUrlEn || "");

      return {
        slug: prod.slug,
        modelCode: prod.modelCode,
        title: prod.title,
        category: prod.category,
        categoryName: prod.categoryName || prod.category,
        image,
        technicalSheetUrl,
        technicalSheetUrlEn,
      };
    });
  }, [modelsMedia]);

  const filteredRows = useMemo<MatrixRowItem[]>(() => {
    return rows.filter((r) => {
      const matchesSearch =
        r.modelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.slug.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat =
        selectedCategory === "all" || r.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [rows, searchQuery, selectedCategory]);

  const stats = useMemo(() => {
    const total = rows.length;
    const assignedEs = rows.filter((r) => r.technicalSheetUrl.trim().length > 0).length;
    const reviewEs = total - assignedEs;
    const assignedEn = rows.filter((r) => r.technicalSheetUrlEn.trim().length > 0).length;
    return { total, assignedEs, reviewEs, assignedEn };
  }, [rows]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white tracking-tight">
              Matriz de Fichas Técnicas Oficiales
            </h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30">
              Control ES / EN
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-1 max-w-2xl">
            Supervisa y asigna manualmente la ficha técnica de cada modelo. La columna de <strong className="text-white">México (Español / Métrico)</strong> gobierna las descargas nacionales, y la columna de <strong className="text-white">EE. UU. (Inglés / Imperial)</strong> gobierna los folletos <code className="text-cyan-300">CAP-US-*</code>.
          </p>
        </div>

        {/* Counter Pills */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/5 text-center">
            <span className="text-[10px] text-neutral-400 block uppercase font-mono">México Asignadas</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">
              {stats.assignedEs} / {stats.total}
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/5 text-center">
            <span className="text-[10px] text-neutral-400 block uppercase font-mono">En Revisión</span>
            <span className="text-xs font-bold text-amber-400 font-mono">
              {stats.reviewEs}
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-black/40 border border-white/5 text-center">
            <span className="text-[10px] text-neutral-400 block uppercase font-mono">EE. UU. Folletos</span>
            <span className="text-xs font-bold text-blue-400 font-mono">
              {stats.assignedEn}
            </span>
          </div>
        </div>
      </div>

      {/* Filters: Search & Category */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#14171d] p-3 rounded-2xl border border-white/5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Filtrar por código o modelo (ej. CM-8M, CMCV-6M2)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-black/50 border border-neutral-700 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-400"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`text-[10px] px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 font-semibold"
                  : "bg-white/5 text-neutral-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Matrix Table */}
      <div className="bg-[#14171d] rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/40 border-b border-white/10 text-neutral-400 text-[11px] font-mono uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 w-44">Modelo</th>
                <th className="py-3 px-4">🇲🇽 Ficha México (Español / Métrico)</th>
                <th className="py-3 px-4">🇺🇸 Folleto EE. UU. (Inglés / Imperial)</th>
                <th className="py-3 px-3 text-right w-24">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-neutral-500">
                    No se encontraron modelos con el filtro ingresado.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const hasEs = row.technicalSheetUrl.trim().length > 0;
                  const hasEn = row.technicalSheetUrlEn.trim().length > 0;

                  return (
                    <tr
                      key={row.slug}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Column 1: Model Info */}
                      <td className="py-3 px-4 align-top">
                        <div className="flex items-start gap-2.5">
                          <div className="relative w-10 h-9 rounded bg-neutral-900 border border-white/10 shrink-0 overflow-hidden flex items-center justify-center">
                            <Image
                              src={row.image}
                              alt={row.modelCode}
                              fill
                              className="object-contain p-0.5"
                              unoptimized
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-white block truncate">
                              {row.modelCode}
                            </span>
                            <span className="text-[10px] text-neutral-400 block truncate">
                              {row.categoryName}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Column 2: Spanish Spec Sheet */}
                      <td className="py-3 px-4 align-top">
                        <div className="space-y-1.5 max-w-md">
                          <div className="flex items-center gap-2">
                            <select
                              value={
                                PRESET_FICHAS_ES.some((p) => p.url === row.technicalSheetUrl)
                                  ? row.technicalSheetUrl
                                  : ""
                              }
                              onChange={(e) => {
                                onUpdateModel(row.slug, { technicalSheetUrl: e.target.value });
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-lg bg-black/60 border border-neutral-700 text-[11px] text-white focus:outline-none focus:border-capelton-green transition-colors cursor-pointer"
                            >
                              <option value="">-- {hasEs ? "Ficha personalizada / En revisión" : "⚠️ En revisión técnica (Sin ficha)"} --</option>
                              {PRESET_FICHAS_ES.map((p) => (
                                <option key={p.url} value={p.url}>
                                  {p.label}
                                </option>
                              ))}
                            </select>

                            {hasEs && (
                              <button
                                type="button"
                                onClick={() => onUpdateModel(row.slug, { technicalSheetUrl: "" })}
                                title="Marcar en revisión técnica"
                                className="px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-[10px] font-semibold border border-amber-500/20 shrink-0 cursor-pointer"
                              >
                                En Revisión
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={row.technicalSheetUrl}
                              onChange={(e) =>
                                onUpdateModel(row.slug, { technicalSheetUrl: e.target.value })
                              }
                              placeholder="URL: /fichas-tecnicas/..."
                              className="flex-1 px-2.5 py-1 rounded bg-black/40 border border-neutral-800 text-[10px] font-mono text-neutral-300 placeholder-neutral-600 focus:outline-none focus:border-capelton-green"
                            />

                            {hasEs && (
                              <a
                                href={row.technicalSheetUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 rounded bg-white/10 hover:bg-white/20 text-cyan-300 shrink-0 transition-colors flex items-center gap-1 text-[10px] px-2"
                                title="Ver PDF"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Ver</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Column 3: English Spec Sheet */}
                      <td className="py-3 px-4 align-top">
                        <div className="space-y-1.5 max-w-md">
                          <div className="flex items-center gap-2">
                            <select
                              value={
                                PRESET_FICHAS_EN.some((p) => p.url === row.technicalSheetUrlEn)
                                  ? row.technicalSheetUrlEn
                                  : ""
                              }
                              onChange={(e) => {
                                onUpdateModel(row.slug, { technicalSheetUrlEn: e.target.value });
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-lg bg-black/60 border border-neutral-700 text-[11px] text-white focus:outline-none focus:border-capelton-green transition-colors cursor-pointer"
                            >
                              <option value="">-- {hasEn ? "Folleto personalizado" : "ℹ️ Custom Build Only (Sin folleto US)"} --</option>
                              {PRESET_FICHAS_EN.map((p) => (
                                <option key={p.url} value={p.url}>
                                  {p.label}
                                </option>
                              ))}
                            </select>

                            {hasEn && (
                              <button
                                type="button"
                                onClick={() => onUpdateModel(row.slug, { technicalSheetUrlEn: "" })}
                                title="Marcar como Custom Only"
                                className="px-2 py-1 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 text-[10px] font-semibold border border-blue-500/20 shrink-0 cursor-pointer"
                              >
                                Custom Only
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={row.technicalSheetUrlEn}
                              onChange={(e) =>
                                onUpdateModel(row.slug, { technicalSheetUrlEn: e.target.value })
                              }
                              placeholder="URL: /fichas-tecnicas/CAP-US-..."
                              className="flex-1 px-2.5 py-1 rounded bg-black/40 border border-neutral-800 text-[10px] font-mono text-neutral-300 placeholder-neutral-600 focus:outline-none focus:border-capelton-green"
                            />

                            {hasEn && (
                              <a
                                href={row.technicalSheetUrlEn}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 rounded bg-white/10 hover:bg-white/20 text-cyan-300 shrink-0 transition-colors flex items-center gap-1 text-[10px] px-2"
                                title="Ver PDF"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Ver</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Column 4: Action */}
                      <td className="py-3 px-3 align-top text-right">
                        <Link
                          href={`/modelos/${row.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors text-[10px]"
                          title={`Ver modelo ${row.modelCode} en vivo`}
                        >
                          <span>En vivo</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

