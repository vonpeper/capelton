"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const CONSENT_STORAGE_KEY = "capelton_us_consent_v2";

interface ConsentPreferences {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  updatedAt: string;
}

function applyConsentUpdate(prefs: ConsentPreferences) {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      analytics_storage: prefs.analytics_storage,
      ad_storage: prefs.ad_storage,
      ad_user_data: prefs.ad_user_data,
      ad_personalization: prefs.ad_personalization,
    });
  }

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: "consent_preferences_updated",
    analytics_storage: prefs.analytics_storage,
    ad_storage: prefs.ad_storage,
    ad_user_data: prefs.ad_user_data,
    ad_personalization: prefs.ad_personalization,
  });
}

export default function CookieConsentUS() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsGranted, setAnalyticsGranted] = useState(true);
  const [adsGranted, setAdsGranted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!raw) {
        setVisible(true);
      } else {
        const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
        setAnalyticsGranted(parsed.analytics_storage === "granted");
        setAdsGranted(parsed.ad_storage === "granted");
      }
    } catch {
      setVisible(true);
    }

    const handleOpenSettings = () => {
      setShowCustomize(true);
      setVisible(true);
    };

    window.addEventListener("capelton:open-cookie-settings", handleOpenSettings);
    return () => {
      window.removeEventListener("capelton:open-cookie-settings", handleOpenSettings);
    };
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    const prefs: ConsentPreferences = {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      updatedAt: new Date().toISOString(),
    };
    setAnalyticsGranted(true);
    setAdsGranted(true);
    applyConsentUpdate(prefs);
    setShowCustomize(false);
    setVisible(false);
  };

  const handleRejectNonEssential = () => {
    const prefs: ConsentPreferences = {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      updatedAt: new Date().toISOString(),
    };
    setAnalyticsGranted(false);
    setAdsGranted(false);
    applyConsentUpdate(prefs);
    setShowCustomize(false);
    setVisible(false);
  };

  const handleSaveCustom = () => {
    const prefs: ConsentPreferences = {
      analytics_storage: analyticsGranted ? "granted" : "denied",
      ad_storage: adsGranted ? "granted" : "denied",
      ad_user_data: adsGranted ? "granted" : "denied",
      ad_personalization: adsGranted ? "granted" : "denied",
      updatedAt: new Date().toISOString(),
    };
    applyConsentUpdate(prefs);
    setShowCustomize(false);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie & Privacy Preferences"
      className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:max-w-lg z-50"
    >
      <div className="bg-[#111418]/95 backdrop-blur-xl text-white border border-white/15 rounded-2xl p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-capelton-green">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Cookie &amp; Privacy Preferences</span>
          </div>
          {showCustomize && (
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Close cookie preferences"
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-xs text-neutral-300 leading-relaxed mb-4">
          CAPELTON LLC uses essential cookies for site functionality and optional analytics/advertising cookies (via Google Consent Mode v2) to measure campaign performance without collecting personal identifiers.{" "}
          <Link href="/privacy-policy" className="text-capelton-green hover:underline font-semibold">
            Privacy Policy
          </Link>
        </p>

        {showCustomize && (
          <div className="space-y-2.5 mb-4 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="font-semibold text-white block">Essential Cookies</span>
                <span className="text-[11px] text-neutral-400">
                  Required for RFQ submission, meeting scheduling, and consent storage.
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green shrink-0">
                Always Active
              </span>
            </div>

            <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer">
              <div>
                <span className="font-semibold text-white block">Analytics Storage</span>
                <span className="text-[11px] text-neutral-400">
                  Helps measure site traffic and PII-free quote conversion rates.
                </span>
              </div>
              <input
                type="checkbox"
                checked={analyticsGranted}
                onChange={(e) => setAnalyticsGranted(e.target.checked)}
                className="w-4 h-4 accent-[#00b140] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer">
              <div>
                <span className="font-semibold text-white block">Advertising &amp; Attribution</span>
                <span className="text-[11px] text-neutral-400">
                  Supports Google Ads campaign attribution (UTM/GCLID) and ad measurement.
                </span>
              </div>
              <input
                type="checkbox"
                checked={adsGranted}
                onChange={(e) => setAdsGranted(e.target.checked)}
                className="w-4 h-4 accent-[#00b140] cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 py-2 px-4 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-colors cursor-pointer whitespace-nowrap"
          >
            Accept All
          </button>

          <button
            type="button"
            onClick={handleRejectNonEssential}
            className="flex-1 py-2 px-4 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
          >
            Reject Non-Essential
          </button>

          {showCustomize ? (
            <button
              type="button"
              onClick={handleSaveCustom}
              className="w-full sm:w-auto py-2 px-4 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Save Choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCustomize(true)}
              className="py-2 px-3 rounded-full text-xs font-semibold text-neutral-300 hover:text-white border border-white/10 hover:border-white/25 transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
