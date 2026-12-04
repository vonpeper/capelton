"use client";

import React, { useState, useMemo } from "react";
import {
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { updateUserPassword } from "@/lib/cms/cmsAuth";

interface PasswordChangeModalProps {
  isOpen: boolean;
  isMandatory?: boolean;
  onSuccess: () => void;
  onClose?: () => void;
}

export default function PasswordChangeModal({
  isOpen,
  isMandatory = false,
  onSuccess,
  onClose,
}: PasswordChangeModalProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reglas dinámicas de fortaleza
  const validation = useMemo(() => {
    const minLength = newPassword.length >= 8;
    const hasUpper = /[A-Z]/.test(newPassword);
    const hasLower = /[a-z]/.test(newPassword);
    const hasNumber = /[0-9]/.test(newPassword);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword);
    const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;
    const notSameAsCurrent = currentPassword.length > 0 && newPassword !== currentPassword;

    const allValid =
      minLength &&
      hasUpper &&
      hasLower &&
      hasNumber &&
      hasSpecial &&
      passwordsMatch &&
      currentPassword.trim().length > 0 &&
      notSameAsCurrent;

    return {
      minLength,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
      passwordsMatch,
      notSameAsCurrent,
      allValid,
    };
  }, [currentPassword, newPassword, confirmPassword]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.allValid || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    const res = await updateUserPassword(currentPassword, newPassword);
    if (res.success) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onSuccess();
    } else {
      setError(res.error || "No se pudo actualizar la contraseña.");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="max-w-md w-full bg-[#14171d] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-white">
        {/* Botón cerrar sólo si NO es obligatorio */}
        {!isMandatory && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Encabezado */}
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-capelton-green/10 border border-capelton-green/30 mx-auto mb-5 text-capelton-green shadow-inner">
          <KeyRound className="w-7 h-7" />
        </div>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-mono font-semibold tracking-wider mb-2.5 uppercase border border-capelton-green/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isMandatory ? "Seguridad Obligatoria · Primer Acceso" : "Gestión de Seguridad"}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {isMandatory ? "Actualiza tu Contraseña" : "Cambiar Contraseña"}
          </h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            {isMandatory
              ? "Por políticas de seguridad, al ingresar por primera vez debes sustituir la contraseña provisional por una contraseña personal y segura."
              : "Ingresa tu contraseña actual y define una nueva clave personal."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Contraseña Actual */}
          <div>
            <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>{isMandatory ? "Contraseña Provisional Actual" : "Contraseña Actual"}</span>
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                required
                placeholder="••••••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors font-mono pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Nueva Contraseña */}
          <div>
            <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Nueva Contraseña</span>
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                required
                placeholder="••••••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors font-mono pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirmar Nueva Contraseña */}
          <div>
            <label className="block text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Confirmar Nueva Contraseña</span>
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                required
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-capelton-green text-sm transition-colors font-mono pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Checklist de Requisitos de Seguridad */}
          <div className="bg-black/30 border border-white/5 rounded-2xl p-3.5 space-y-1.5 text-[11px]">
            <span className="font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
              Requisitos de la nueva clave:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <div className="flex items-center gap-1.5">
                {validation.minLength ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.minLength ? "text-white" : "text-neutral-400"}>
                  Mínimo 8 caracteres
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {validation.hasUpper ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.hasUpper ? "text-white" : "text-neutral-400"}>
                  1 mayúscula (A-Z)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {validation.hasLower ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.hasLower ? "text-white" : "text-neutral-400"}>
                  1 minúscula (a-z)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {validation.hasNumber ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.hasNumber ? "text-white" : "text-neutral-400"}>
                  1 número (0-9)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {validation.hasSpecial ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.hasSpecial ? "text-white" : "text-neutral-400"}>
                  1 símbolo (!@#$...)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {validation.passwordsMatch ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                ) : (
                  <XCircle className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                )}
                <span className={validation.passwordsMatch ? "text-white" : "text-neutral-400"}>
                  Coinciden ambas
                </span>
              </div>
            </div>
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="text-xs text-red-300 bg-red-950/50 border border-red-800/60 rounded-xl p-3 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Botones de Envío y Cancelar */}
          <div className="flex items-center gap-2 mt-2">
            {!isMandatory && onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-semibold border border-white/10 transition-all cursor-pointer text-xs sm:text-sm"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              disabled={!validation.allValid || isSubmitting}
              className={`${
                !isMandatory && onClose ? "w-2/3" : "w-full"
              } py-3.5 rounded-xl bg-capelton-green hover:bg-capelton-darkgreen text-white font-semibold shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-xs sm:text-sm`}
            >
              {isSubmitting ? (
                <span>Guardando...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>
                    {isMandatory
                      ? "Guardar y Desbloquear Panel CMS"
                      : "Actualizar Contraseña"}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>

        {isMandatory && (
          <p className="mt-4 text-[11px] text-neutral-500 text-center leading-relaxed">
            Una vez guardada, la contraseña provisional quedará desactivada de forma permanente y únicamente tu nueva clave tendrá acceso.
          </p>
        )}
      </div>
    </div>
  );
}
