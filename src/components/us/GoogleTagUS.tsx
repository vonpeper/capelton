import React from "react";
import { GOOGLE_CONFIG } from "@/config/google";
import CookieConsentUS from "@/components/us/CookieConsentUS";

export default function GoogleTagUS() {
  const gtmId = GOOGLE_CONFIG.gtmIdUS;

  const consentBootstrapScript = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;

// 1. Google Consent Mode v2 default state (denied until user grants preference)
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'analytics_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'functionality_storage': 'granted',
  'security_storage': 'granted',
  'wait_for_update': 500
});

// 2. Restore saved consent preference immediately if already selected
try {
  var savedConsent = localStorage.getItem('capelton_us_consent_v2');
  if (savedConsent) {
    var parsedConsent = JSON.parse(savedConsent);
    gtag('consent', 'update', {
      'analytics_storage': parsedConsent.analytics_storage || 'denied',
      'ad_storage': parsedConsent.ad_storage || 'denied',
      'ad_user_data': parsedConsent.ad_user_data || 'denied',
      'ad_personalization': parsedConsent.ad_personalization || 'denied'
    });
  }
} catch (e) {}

// 3. Preserve non-PII UTM & GCLID campaign parameters across navigation
try {
  var params = new URLSearchParams(window.location.search);
  var attrKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
  var existingAttr = {};
  var rawAttr = sessionStorage.getItem('capelton_us_attribution');
  if (rawAttr) existingAttr = JSON.parse(rawAttr);
  var attrChanged = false;
  for (var i = 0; i < attrKeys.length; i++) {
    var k = attrKeys[i];
    var v = params.get(k);
    if (v && v.trim()) {
      existingAttr[k] = v.trim().slice(0, 120);
      attrChanged = true;
    }
  }
  if (attrChanged) {
    sessionStorage.setItem('capelton_us_attribution', JSON.stringify(existingAttr));
  }
} catch (e) {}

gtag('js', new Date());`;

  return (
    <>
      {/* Consent Mode v2 & UTM/GCLID bootstrap MUST run before GTM loads */}
      <script dangerouslySetInnerHTML={{ __html: consentBootstrapScript }} />
      <script
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
      />
      <CookieConsentUS />
    </>
  );
}
