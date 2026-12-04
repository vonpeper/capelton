"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import AnalyticsTracker from "@/components/AnalyticsTracker";

const MexicoShell = dynamic(() => import("@/components/MexicoShell"), {
  ssr: true,
});

const US_ROUTE_PREFIXES = [
  "/us",
  "/models",
  "/products",
  "/how-we-build",
  "/custom-builds",
  "/projects",
  "/about",
  "/contact",
  "/our-company",
  "/privacy",
  "/privacy-policy",
];

function isUsRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return US_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

interface AppShellProps {
  children: React.ReactNode;
  isNoIndex: boolean;
}

export default function AppShell({ children, isNoIndex }: AppShellProps) {
  const pathname = usePathname();

  if (isUsRoute(pathname)) {
    return (
      <>
        <AnalyticsTracker />
        <div className="relative flex flex-col min-h-screen overflow-x-clip w-full max-w-full">
          {children}
        </div>
      </>
    );
  }

  return (
    <>
      <AnalyticsTracker />
      <MexicoShell isNoIndex={isNoIndex}>{children}</MexicoShell>
    </>
  );
}
