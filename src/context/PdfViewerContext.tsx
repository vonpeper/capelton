"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { trackFichaTecnicaClick } from "@/lib/gtm";

const ProtectedPdfModal = dynamic(() => import("@/components/ProtectedPdfModal"), {
  ssr: false,
});

interface PdfViewerState {
  isOpen: boolean;
  pdfUrl: string;
  title: string;
  modelCode: string;
}

interface PdfViewerContextType {
  openPdfViewer: (url: string, title?: string, modelCode?: string) => void;
  closePdfViewer: () => void;
  isOpen: boolean;
}

const PdfViewerContext = createContext<PdfViewerContextType | undefined>(
  undefined
);

export function PdfViewerProvider({ children }: { children: ReactNode }) {
  const [viewerState, setViewerState] = useState<PdfViewerState>({
    isOpen: false,
    pdfUrl: "",
    title: "",
    modelCode: "",
  });

  const openPdfViewer = useCallback(
    (url: string, title?: string, modelCode?: string) => {
      if (!url) return;
      trackFichaTecnicaClick(url, modelCode || title);
      setViewerState({
        isOpen: true,
        pdfUrl: url,
        title: title || "Ficha Técnica Oficial",
        modelCode: modelCode || "",
      });
    },
    []
  );

  const closePdfViewer = useCallback(() => {
    setViewerState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <PdfViewerContext.Provider
      value={{
        openPdfViewer,
        closePdfViewer,
        isOpen: viewerState.isOpen,
      }}
    >
      {children}
      {viewerState.isOpen && (
        <ProtectedPdfModal
          pdfUrl={viewerState.pdfUrl}
          title={viewerState.title}
          modelCode={viewerState.modelCode}
          onClose={closePdfViewer}
        />
      )}
    </PdfViewerContext.Provider>
  );
}

export function usePdfViewer(): PdfViewerContextType {
  const context = useContext(PdfViewerContext);
  if (!context) {
    throw new Error("usePdfViewer must be used within a PdfViewerProvider");
  }
  return context;
}
