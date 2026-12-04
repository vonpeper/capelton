"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, ShieldCheck, ArrowRight, ExternalLink, Cookie } from "lucide-react";
import { SITE_US_CONFIG } from "@/config/site-us";
import { USAFlag, MexicoFlag } from "@/components/CountryFlags";

export default function FooterUS() {
  const currentYear = new Date().getFullYear();

  const handleOpenCookiePreferences = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("capelton:open-cookie-settings"));
    }
  };

  return (
    <footer
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="bg-black text-white border-t border-white/10 pt-16 pb-12 w-full relative z-10 overflow-hidden"
    >
      {/* Top subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(0,177,64,0.12),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Focus */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Capelton US">
              <Image
                src="/images/logo-capelton-nav.webp"
                alt="Capelton US"
                width={160}
                height={26}
                className="h-7 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Factory-built mobile offices, portable booths, and modular workspaces for commercial, construction, and field operations, with initial commercial focus in Texas.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-capelton-green font-bold px-3 py-1 rounded-full bg-capelton-green/10 border border-capelton-green/30">
                <ShieldCheck className="w-3.5 h-3.5 text-capelton-green" />
                <span>Direct manufacturer structural warranty</span>
              </span>
            </div>

            <div className="pt-3 flex items-center gap-2 text-xs text-neutral-400">
              <USAFlag className="w-4 h-2.5" />
              <span>CAPELTON LLC · Initial Commercial Focus: Texas</span>
            </div>
          </div>

          {/* Col 2: Product Catalog */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Product Catalog
            </h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <Link href="/models/8x20-mobile-office" className="hover:text-capelton-green transition-colors">
                  8×20 ft Mobile Office
                </Link>
              </li>
              <li>
                <Link href="/models/8x28-mobile-office" className="hover:text-capelton-green transition-colors">
                  8×28 ft Mobile Office
                </Link>
              </li>
              <li>
                <Link href="/models/8x8-portable-booth" className="hover:text-capelton-green transition-colors">
                  8×8 ft Portable Booth
                </Link>
              </li>
              <li>
                <Link href="/models/restroom-unit" className="hover:text-capelton-green transition-colors">
                  Modular Restroom Unit (In Development)
                </Link>
              </li>
              <li>
                <Link href="/custom-builds" className="hover:text-capelton-green transition-colors">
                  Custom Modular Builds
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-capelton-green transition-colors font-medium">
                  View Full Product Catalog →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company &amp; Build
            </h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <Link href="/products" className="hover:text-capelton-green transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/how-we-build" className="hover:text-capelton-green transition-colors">
                  How We Build
                </Link>
              </li>
              <li>
                <Link href="/custom-builds" className="hover:text-capelton-green transition-colors">
                  Custom Builds
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-capelton-green transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-capelton-green transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-capelton-green transition-colors">
                  Contact &amp; RFQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Official US Contact Channel */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Sales &amp; Project Inquiries
            </h4>
            <ul className="space-y-3 text-xs text-neutral-300">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-capelton-green shrink-0" />
                <a
                  href={`mailto:${SITE_US_CONFIG.email}`}
                  className="hover:text-capelton-green transition-colors"
                >
                  <span className="font-semibold text-white">Official Email:</span>{" "}
                  {SITE_US_CONFIG.email}
                </a>
              </li>

              <li className="text-neutral-400 text-[11px] leading-relaxed">
                Submit your project details by email or schedule a video meeting in Central Time (CT) through our quote form.
              </li>

              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-black bg-capelton-green hover:bg-white transition-colors shadow-sm"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Privacy Policy, Cookie Preferences & Cross-border Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          <p>© {currentYear} {SITE_US_CONFIG.legalName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy-policy"
              className="text-neutral-400 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>

            <button
              type="button"
              onClick={handleOpenCookiePreferences}
              className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <Cookie className="w-3 h-3" />
              <span>Cookie Preferences</span>
            </button>

            <a
              href="https://capeltonmexico.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <MexicoFlag className="w-3.5 h-2" />
              <span>Capelton México (capeltonmexico.com)</span>
              <ExternalLink className="w-3 h-3 text-neutral-500" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
