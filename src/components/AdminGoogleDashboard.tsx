"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Activity, Sparkles, CheckCircle2 } from "lucide-react";
import GoogleIntegrationSection from "@/components/GoogleIntegrationSection";

export default function AdminGoogleDashboard() {
  return (
    <div className="min-h-screen bg-[#0b0d11] text-neutral-200 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#14171d]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-capelton-green flex items-center justify-center font-bold text-white text-base shadow-md shadow-capelton-green/20">
            C
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white tracking-tight text-sm sm:text-base">
                CAPELTON ADMIN
              </span>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Google Suite & GTM
              </span>
            </div>
            <div className="text-[11px] text-neutral-400 flex items-center gap-2">
              <span>Contenedor GTM: <strong className="text-white font-mono">GTM-PLPC86J</strong></span>
              <span>•</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                dataLayer Activo
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          <Link
            href="/cms"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-200 hover:text-white text-xs font-semibold border border-white/10 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-capelton-green" />
            <span>Abrir Editor CMS</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-capelton-green/10 hover:bg-capelton-green/20 border border-capelton-green/30 text-capelton-green text-xs font-semibold transition-colors"
          >
            <span>Ver Sitio en Vivo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8">
        <GoogleIntegrationSection />
      </main>
    </div>
  );
}
