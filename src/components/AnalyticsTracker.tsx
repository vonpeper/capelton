"use client";

import { useEffect } from "react";
import {
  trackWhatsAppClick,
  trackPhoneCallClick,
  trackEmailClick,
  trackFichaTecnicaClick,
  trackQuoteFormSubmit,
  trackUsPdfDownload,
} from "@/lib/gtm";

function isCurrentPageUS(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname.toLowerCase();
  if (host === "capelton.us" || host === "www.capelton.us" || host.endsWith(".capelton.us")) {
    return true;
  }
  const p = window.location.pathname;
  return (
    p === "/us" ||
    p.startsWith("/us/") ||
    p.startsWith("/models") ||
    p.startsWith("/products") ||
    p.startsWith("/how-we-build") ||
    p.startsWith("/custom-builds") ||
    p.startsWith("/projects") ||
    p.startsWith("/about") ||
    p.startsWith("/contact") ||
    p.startsWith("/our-company") ||
    p.startsWith("/privacy")
  );
}

/**
 * Componente cliente invisible que intercepta interacciones de contacto y descarga
 * de fichas técnicas, manteniendo completamente aislados Capelton México y Capelton US.
 */
export default function AnalyticsTracker() {
  useEffect(() => {
    function handleDocumentClick(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href") || "";
      if (!href) return;

      const isUs = isCurrentPageUS();

      // 1. Detección de enlaces a WhatsApp (solo México)
      if (
        !isUs &&
        (href.includes("wa.me") ||
          href.includes("wa.link") ||
          href.includes("whatsapp.com"))
      ) {
        const explicitDepartment = target.getAttribute("data-department");
        const isRenta =
          explicitDepartment === "rentas" ||
          (explicitDepartment !== "ventas" &&
            (href.includes("5579483632") ||
              href.includes("x5qgqf") ||
              href.toLowerCase().includes("renta") ||
              (target.textContent || "").toLowerCase().includes("renta")));

        const department = isRenta ? "rentas" : "ventas";
        const rawContext =
          target.getAttribute("data-tracking-context") ||
          target.getAttribute("title") ||
          target.textContent?.trim() ||
          "whatsapp_cta";

        trackWhatsAppClick(department, rawContext.slice(0, 50));
        return;
      }

      // 2. Detección de enlaces telefónicos (solo México; US no tiene líneas telefónicas)
      if (!isUs && href.startsWith("tel:")) {
        const phone = href.replace("tel:", "").trim();
        const rawContext =
          target.getAttribute("data-tracking-context") ||
          target.getAttribute("title") ||
          "direct_call";

        const isRenta =
          href.includes("5579483632") ||
          (target.textContent || "").toLowerCase().includes("renta");

        const department = isRenta ? "rentas" : "ventas";
        trackPhoneCallClick(department, phone, rawContext.slice(0, 50));
        return;
      }

      // 3. Detección de enlaces mailto (solo México; en US los eventos son estrictamente sin PII)
      if (!isUs && href.startsWith("mailto:")) {
        const email = href.replace("mailto:", "").split("?")[0].trim();
        trackEmailClick(email, "direct_email");
        return;
      }

      // 4. Detección de apertura o descarga de fichas técnicas (.pdf o /fichas-tecnicas/)
      if (href.endsWith(".pdf") || href.includes("fichas-tecnicas")) {
        const modelName =
          target.getAttribute("data-model-name") ||
          target.getAttribute("data-tracking-context") ||
          target.getAttribute("title") ||
          target.textContent?.trim() ||
          href.split("/").pop() ||
          "ficha_tecnica";

        if (isUs || href.includes("CAP-US")) {
          trackUsPdfDownload(href, modelName.slice(0, 50));
          return;
        }

        trackFichaTecnicaClick(href, modelName.slice(0, 50));
        return;
      }
    }

    function handleDocumentSubmit(e: SubmitEvent) {
      // En Capelton US, RFQForm dispara sus propios eventos sin PII (us_rfq_email_submitted / us_video_meeting_booked)
      if (isCurrentPageUS()) return;

      const form = e.target as HTMLFormElement;
      if (!form) return;

      const formId =
        form.id ||
        form.getAttribute("name") ||
        form.getAttribute("action") ||
        "form_submission";
      if (
        formId.includes("cms") ||
        formId.includes("login") ||
        formId.includes("password")
      ) {
        return;
      }

      const isRenta = formId.toLowerCase().includes("renta");
      const department = isRenta ? "rentas" : "ventas";
      trackQuoteFormSubmit(department, formId.slice(0, 50));

      if (typeof window !== "undefined") {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({
          event: "Envío de formulario EVENTO",
        });
      }
    }

    document.addEventListener("click", handleDocumentClick, {
      capture: true,
      passive: true,
    });
    document.addEventListener("submit", handleDocumentSubmit, {
      capture: true,
      passive: true,
    });

    return () => {
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
      document.removeEventListener("submit", handleDocumentSubmit, {
        capture: true,
      });
    };
  }, []);

  return null;
}
