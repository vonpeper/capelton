"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { USAFlag } from "@/components/CountryFlags";

export default function NavbarUS() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isUsPrefixed = Boolean(pathname?.startsWith("/us"));
  const getRoute = (path: string) => {
    if (path === "/" || path === "/us") return isUsPrefixed ? "/us" : "/";
    return isUsPrefixed ? `/us${path}` : path;
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: getRoute("/") },
    { label: "Products", href: getRoute("/products") },
    { label: "How We Build", href: getRoute("/how-we-build") },
    { label: "Custom Builds", href: getRoute("/custom-builds") },
    { label: "Projects", href: getRoute("/projects") },
    { label: "About Us", href: getRoute("/about") },
    { label: "Contact", href: getRoute("/contact") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
          : "bg-white/80 backdrop-blur-md border-b border-black/[0.05]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
          {/* Brand Logo & US Indicator */}
          <div className="flex items-center gap-2 shrink-0">
            <Link href={getRoute("/")} className="flex items-center group" aria-label="Capelton US Home">
              <Image
                src="/images/logo-capelton-nav.webp"
                alt="Capelton US"
                width={130}
                height={22}
                priority
                className="h-5 sm:h-5.5 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-black/5 text-neutral-600 border border-black/10 shrink-0">
              <USAFlag className="w-3 h-2" />
              <span>US</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-xs xl:text-[13px] font-medium text-neutral-600">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-black transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Primary RFQ CTA - Highlighted in Capelton Green */}
            <Link
              href={getRoute("/contact")}
              className="h-9 px-4 sm:px-4.5 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-[#009435] transition-all duration-200 shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="whitespace-nowrap">Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>

            {/* US Market Badge */}
            <div className="hidden sm:inline-flex items-center px-2.5 py-1 bg-black/[0.04] rounded-full border border-black/8 text-[11px] font-semibold text-neutral-700 shrink-0">
              <span className="inline-flex items-center gap-1.5 font-bold text-neutral-800">
                <USAFlag className="w-3.5 h-2" />
                <span>Texas · US</span>
              </span>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-1.5 rounded-lg text-neutral-900 hover:bg-black/5 transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-black/[0.08] py-4 space-y-3 animate-in fade-in duration-200">
            <div className="flex flex-col space-y-1 text-sm font-medium text-neutral-800">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-black/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-black/[0.08] space-y-2">
              <Link
                href={getRoute("/contact")}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-full text-xs font-bold text-center text-white bg-capelton-green hover:bg-[#009435] transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="pt-2 flex items-center justify-center gap-2 text-xs text-neutral-500">
                <span className="font-semibold text-neutral-700 flex items-center gap-1.5">
                  <USAFlag className="w-3.5 h-2" /> CAPELTON LLC · Texas Operations
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
