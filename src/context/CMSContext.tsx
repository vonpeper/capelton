"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import initialCmsData from "@/data/cms-content.json";
import { CMSMasterData, ModelMediaContent } from "@/lib/cms/types";

const STORAGE_KEY = "capelton_cms_draft_v1";

interface CMSContextType {
  data: CMSMasterData;
  initialData: CMSMasterData;
  hasDraftChanges: boolean;
  isSaving: boolean;
  lastSavedTime: string | null;
  updateSection: <K extends keyof CMSMasterData>(
    sectionKey: K,
    updater: CMSMasterData[K] | ((prev: CMSMasterData[K]) => CMSMasterData[K])
  ) => void;
  updateModelMedia: (slug: string, media: Partial<ModelMediaContent>) => void;
  getModelMedia: (slug: string) => ModelMediaContent | undefined;
  saveToServer: () => Promise<{ success: boolean; message: string }>;
  resetToDefaults: () => void;
  discardDraft: () => void;
  exportJSON: () => void;
  importJSON: (jsonString: string) => { success: boolean; error?: string };
}

const typedInitialData = initialCmsData as unknown as CMSMasterData;

const CMSContext = createContext<CMSContextType | null>(null);

export function CMSProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CMSMasterData>(typedInitialData);
  const [hasDraftChanges, setHasDraftChanges] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // Hydrate draft from localStorage on client
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<CMSMasterData>;
        if (!parsed || typeof parsed !== "object") {
          setIsHydrated(true);
          return;
        }

        // Deep merge with defaults to avoid undefined fields
        setData((prev) => ({
          ...prev,
          ...parsed,
          hero: { ...prev.hero, ...(parsed.hero || {}) },
          reelsSection: {
            ...prev.reelsSection,
            ...(parsed.reelsSection || {}),
            reels: Array.isArray(parsed.reelsSection?.reels) ? parsed.reelsSection.reels : prev.reelsSection.reels,
          },
          scrollytelling: {
            ...prev.scrollytelling,
            ...(parsed.scrollytelling || {}),
            stages: Array.isArray(parsed.scrollytelling?.stages) ? parsed.scrollytelling.stages : prev.scrollytelling.stages,
            hotspots: Array.isArray(parsed.scrollytelling?.hotspots) ? parsed.scrollytelling.hotspots : prev.scrollytelling.hotspots,
          },
          whyCapelton: {
            ...prev.whyCapelton,
            ...(parsed.whyCapelton || {}),
            pillars: Array.isArray(parsed.whyCapelton?.pillars) ? parsed.whyCapelton.pillars : prev.whyCapelton.pillars,
          },
          ventaRenta: {
            ...prev.ventaRenta,
            ...(parsed.ventaRenta || {}),
            ventaCard: { ...prev.ventaRenta.ventaCard, ...(parsed.ventaRenta?.ventaCard || {}) },
            rentaCard: { ...prev.ventaRenta.rentaCard, ...(parsed.ventaRenta?.rentaCard || {}) },
          },
          categoryGrid: {
            ...prev.categoryGrid,
            ...(parsed.categoryGrid || {}),
            categories: Array.isArray(parsed.categoryGrid?.categories) ? parsed.categoryGrid.categories : prev.categoryGrid.categories,
          },
          projectsSection: {
            ...prev.projectsSection,
            ...(parsed.projectsSection || {}),
            projects: Array.isArray(parsed.projectsSection?.projects) ? parsed.projectsSection.projects : prev.projectsSection.projects,
          },
          aboutSection: {
            ...prev.aboutSection,
            ...(parsed.aboutSection || {}),
            stats: Array.isArray(parsed.aboutSection?.stats) ? parsed.aboutSection.stats : prev.aboutSection.stats,
          },
          contactSettings: {
            ...prev.contactSettings,
            ...(parsed.contactSettings || {}),
          },
          modelsMedia: {
            ...prev.modelsMedia,
            ...(parsed.modelsMedia || {}),
          },
        }));
        setHasDraftChanges(true);
      }
    } catch (err) {
      console.warn("Failed to load CMS draft from localStorage, resetting key:", err);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Update a specific section
  const updateSection = useCallback(
    <K extends keyof CMSMasterData>(
      sectionKey: K,
      updater: CMSMasterData[K] | ((prev: CMSMasterData[K]) => CMSMasterData[K])
    ) => {
      setData((prev) => {
        const nextSection =
          typeof updater === "function"
            ? (updater as (prev: CMSMasterData[K]) => CMSMasterData[K])(prev[sectionKey])
            : updater;

        const nextData: CMSMasterData = {
          ...prev,
          [sectionKey]: nextSection,
          lastUpdated: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
          } catch (e) {
            console.error("Error saving draft to localStorage", e);
          }
        }
        setHasDraftChanges(true);
        return nextData;
      });
    },
    []
  );

  // Update an individual model media entry (renders, other angles, blueprint)
  const updateModelMedia = useCallback(
    (slug: string, mediaUpdate: Partial<ModelMediaContent>) => {
      setData((prev) => {
        const existing = prev.modelsMedia?.[slug] || {
          slug,
          modelCode: slug.toUpperCase(),
          title: slug.toUpperCase(),
          category: "oficinas",
          images: [],
        };
        const nextModelsMedia = {
          ...prev.modelsMedia,
          [slug]: {
            ...existing,
            ...mediaUpdate,
          },
        };
        const nextData: CMSMasterData = {
          ...prev,
          modelsMedia: nextModelsMedia,
          lastUpdated: new Date().toISOString(),
        };

        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
          } catch (e) {
            console.error("Error saving draft to localStorage", e);
          }
        }
        setHasDraftChanges(true);
        return nextData;
      });
    },
    []
  );

  // Query media for a specific model slug
  const getModelMedia = useCallback(
    (slug: string): ModelMediaContent | undefined => {
      return data.modelsMedia?.[slug];
    },
    [data.modelsMedia]
  );

  // Save changes to Server API (writes to src/data/cms-content.json)
  const saveToServer = useCallback(async () => {
    setIsSaving(true);
    try {
      const token = typeof window !== "undefined" ? sessionStorage.getItem("capelton_cms_token") || "" : "";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
        headers["x-cms-secret"] = token;
      }

      const response = await fetch("/api/cms/content", {
        method: "POST",
        headers,
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const resJson = await response.json();
        setLastSavedTime(new Date().toLocaleTimeString());
        setIsSaving(false);
        return {
          success: true,
          message: resJson.message || "Cambios guardados en el servidor exitosamente.",
        };
      } else {
        const errJson = await response.json().catch(() => null);
        setIsSaving(false);
        return {
          success: false,
          message: errJson?.error || "El servidor no autorizó la operación o no admite guardado directo.",
        };
      }
    } catch (err) {
      setIsSaving(false);
      return {
        success: false,
        message:
          "No se pudo conectar con el endpoint del servidor. Los cambios siguen guardados en tu navegador.",
      };
    }
  }, [data]);

  // Reset to original json defaults
  const resetToDefaults = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
    setData(typedInitialData);
    setHasDraftChanges(false);
    setLastSavedTime(null);
  }, []);

  // Discard local draft
  const discardDraft = useCallback(() => {
    resetToDefaults();
  }, [resetToDefaults]);

  // Download JSON export file
  const exportJSON = useCallback(() => {
    if (typeof window === "undefined") return;
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `capelton-cms-content-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [data]);

  // Import JSON content
  const importJSON = useCallback((jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString) as CMSMasterData;
      if (!parsed.hero || !parsed.scrollytelling) {
        return { success: false, error: "El archivo JSON no tiene la estructura requerida del CMS." };
      }
      setData(parsed);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
      setHasDraftChanges(true);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || "Error al procesar el archivo JSON" };
    }
  }, []);

  return (
    <CMSContext.Provider
      value={{
        data,
        initialData: typedInitialData,
        hasDraftChanges,
        isSaving,
        lastSavedTime,
        updateSection,
        updateModelMedia,
        getModelMedia,
        saveToServer,
        resetToDefaults,
        discardDraft,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMSContent() {
  const context = useContext(CMSContext);
  if (!context) {
    // Graceful fallback if outside provider
    return {
      data: typedInitialData,
      initialData: typedInitialData,
      hasDraftChanges: false,
      isSaving: false,
      lastSavedTime: null,
      updateSection: () => {},
      updateModelMedia: () => {},
      getModelMedia: () => undefined,
      saveToServer: async () => ({ success: false, message: "CMS Provider missing" }),
      resetToDefaults: () => {},
      discardDraft: () => {},
      exportJSON: () => {},
      importJSON: () => ({ success: false, error: "CMS Provider missing" }),
    };
  }
  return context;
}
