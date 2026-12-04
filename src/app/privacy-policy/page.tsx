import React from "react";
import type { Metadata } from "next";
import PrivacyPolicyUS from "@/components/us/PrivacyPolicyUS";
import GoogleTagUS from "@/components/us/GoogleTagUS";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Capelton US",
  },
  description:
    "Privacy Policy & Cookie Notice for CAPELTON LLC (Capelton US). Learn how we process RFQ emails, video meeting bookings, and Google Consent Mode v2 preferences.",
  alternates: {
    canonical: "https://capelton.us/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Capelton US",
    description:
      "Privacy Policy & Cookie Notice for CAPELTON LLC (Capelton US).",
    url: "https://capelton.us/privacy-policy",
    siteName: "Capelton US",
    locale: "en_US",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <GoogleTagUS />
      <PrivacyPolicyUS />
    </>
  );
}
