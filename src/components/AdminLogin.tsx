"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Lock,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Activity,
  ArrowRight,
} from "lucide-react";
import TurnstileWidget from "@/components/TurnstileWidget";
import {
  validateCredentials,
  getLockoutStatus,
} from "@/lib/cms/cmsAuth";

interface AdminLoginProps {
  onLoginSuccess: (session: { email: string; requiresPasswordChange: boolean }) => void;
  className?: string;
}

export default function AdminLogin({ onLoginSuccess, className = "" }: AdminLoginProps) {
  // Estados inicializados completamente limpios (sin credenciales hardcodeadas)
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lockout, setLockout] = useState<{ isLocked: boolean; minutesRemaining: number }>({
    isLocked: false,
    minutesRemaining: 0,
  });

  // Comprobar estado de bloqueo en el montaje
  useEffect(() => {
    setLockout(getLockoutStatus());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || lockout.isLocked || !turnstileToken) return;

    if (!email.trim() || !password.trim()) {
      setError("Por favor, ingresa tu correo y contraseña.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await validateCredentials(email, password, turnstileToken);

      if (res.success) {
        setError(null);
        onLoginSuccess({
          email: email.trim().toLowerCase(),
          requiresPasswordChange: !!res.requiresPasswordChange,
        });
      } else {
        setError(res.error || "Credenciales incorrectas o acceso no autorizado.");
        if (res.minutesRemaining && res.minutesRemaining > 0) {
          setLockout({ isLocked: true, minutesRemaining: res.minutesRemaining });
        }
      }
    } catch (err: any) {
      setError("Ocurrió un error inesperado al iniciar sesión. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    email.trim().length > 0 &&
    password.trim().length > 0 &&
    Boolean(turnstileToken) &&
    !lockout.isLocked &&
    !isSubmitting;

  return (
    <div className={`min-h-screen bg-[#0b0d11] text-white flex items-center justify-center p-4 relative overflow-hidden ${className}`}>
      {/* Resplandor ambiental de fondo en Capelton Green */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(0,177,64,0.12),transparent_70%)] blur-[120px]" />
      </div>

      <div className="max-w-md w-full bg-[#14171d] rounded-3xl p-7 sm:p-8 border border-white/10 shadow-2xl relative z-10">
        {/* Ícono de encabezado */}
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-capelton-green/10 border border-capelton-green/30 mx-auto mb-6 text-capelton-green shadow-inner">
          <Lock className="w-7 h-7" />
        </div>

        {/* Textos de Bienvenida */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-mono font-semibold tracking-wider mb-2.5 uppercase border border-capelton-green/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            Capelton México · Acceso Seguro
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Panel de Administración CMS</h1>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Ingresa tus credenciales autorizadas y completa la comprobación de Cloudflare para continuar.
          </p>
        </div>

        {/* Alerta de bloqueo por intentos fallidos */}
        {lockout.isLocked ? (
          <div className="bg-red-950/40 border border-red-800/60 rounded-2xl p-5 text-center space-y-3">
            <ShieldAlert className="w-8 h-8 text-red-400 mx-auto" />
            <h3 className="text-sm font-bold text-red-200 uppercase tracking-wide">
              Acceso Bloqueado por Seguridad
            </h3>
            <p className="text-xs text-red-300 leading-relaxed">
              Se detectaron múltiples intentos fallidos consecutivos. Por protección de la plataforma, el acceso está restringido temporalmente.
            </p>
            <div className="text-xs font-mono text-red-400 font-semibold bg-red-900/30 py-1.5 px-3 rounded-lg inline-block">
              Tiempo restante: ~{lockout.minutesRemaining} minuto(s)
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Campo: Correo Electrónico */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5"
              >
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="admin-email"
                  type="email"
                  required
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors"
                  autoFocus
                  autoComplete="username"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Campo: Contraseña */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5"
              >
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors font-mono"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Widget de Cloudflare Turnstile */}
            <TurnstileWidget
              onSuccess={(token) => {
                setTurnstileToken(token);
                setError(null);
              }}
              onExpire={() => setTurnstileToken(null)}
              onError={() => setTurnstileToken(null)}
            />

            {/* Alerta de Error */}
            {error && (
              <div className="text-xs text-red-300 bg-red-950/50 border border-red-800/60 rounded-xl p-3 flex items-start gap-2 animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Botón de Acceso Reactivo con Estados de Feedback */}
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                isFormValid
                  ? "bg-capelton-green hover:bg-capelton-darkgreen text-white cursor-pointer hover:shadow-capelton-green/20"
                  : "bg-neutral-800 text-neutral-400 cursor-not-allowed opacity-60 border border-white/5"
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Verificando credenciales...</span>
                </>
              ) : !turnstileToken ? (
                <>
                  <Lock className="w-4 h-4 text-neutral-500" />
                  <span className="text-xs sm:text-sm">Comprobación de Cloudflare requerida</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Ingresar al Panel</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Acceso Directo e Indicador de Google Suite & GTM */}
        <div className="mt-5 p-3.5 rounded-2xl bg-black/40 border border-emerald-500/20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>Google Suite & GTM</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="text-[10px] text-neutral-400 font-mono">
                GTM-PLPC86J · Conectado
              </div>
            </div>
          </div>
          <Link
            href="/admin/google"
            className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold transition-colors shrink-0 flex items-center gap-1"
          >
            <span>Ver Estado</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Pie de página del login */}
        <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
          <Link href="/" className="hover:text-white transition-colors">
            ← Volver al sitio principal
          </Link>
          <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                turnstileToken ? "bg-capelton-green" : "bg-neutral-600"
              }`}
            />
            {turnstileToken ? "Cloudflare Verificado" : "Cloudflare Protected"}
          </span>
        </div>
      </div>
    </div>
  );
}
