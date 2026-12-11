"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import StickyQuoteBar from "@/components/StickyQuoteBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { CMSProvider } from "@/context/CMSContext";
import { PdfViewerProvider } from "@/context/PdfViewerContext";

interface MexicoShellProps {
  children: React.ReactNode;
  isNoIndex: boolean;
}

export default function MexicoShell({ children, isNoIndex }: MexicoShellProps) {
  return (
    <CMSProvider>
      <LanguageProvider>
        <PdfViewerProvider>
          <Navbar />
          <main className="relative flex flex-col min-h-screen overflow-x-clip w-full max-w-full">
            {children}
          </main>
          <Footer />
          <WhatsAppBubble />
          <StickyQuoteBar />
          {isNoIndex && (
            <div className="fixed bottom-[84px] left-4 lg:bottom-4 z-50 bg-black/90 text-white text-xs px-3.5 py-2 rounded-full shadow-2xl border border-white/20 backdrop-blur-md flex items-center gap-2.5 pointer-events-auto select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00E575] animate-pulse" />
              <span className="font-semibold tracking-wide">prev.capeltonmexico.com</span>
              <span className="text-white/40">|</span>
              <span className="text-[#00E575] font-medium">
                Entorno de Revisión y Anotaciones (No Indexado)
              </span>
            </div>
          )}
        </PdfViewerProvider>
      </LanguageProvider>
    </CMSProvider>
  );
}
