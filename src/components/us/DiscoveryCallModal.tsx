"use client";

import React from "react";
import Link from "next/link";
import { X, Video, ArrowRight, Mail } from "lucide-react";
import { SITE_US_CONFIG } from "@/config/site-us";

interface DiscoveryCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscoveryCallModal({ isOpen, onClose }: DiscoveryCallModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#0d1117] text-white border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-capelton-green mb-2">
          <Video className="w-4 h-4" />
          <span>Video Consultation · Central Time (CT)</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
          Request a Quote or Book a Video Meeting
        </h3>
        <p className="text-xs text-neutral-300 mb-6 leading-relaxed">
          Complete our RFQ form to submit your project details via email or reserve an available Central Time (CT) video meeting directly with our team.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/contact"
            onClick={onClose}
            className="w-full py-3 rounded-full text-xs font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all flex items-center justify-center gap-2"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={`mailto:${SITE_US_CONFIG.email}`}
            className="w-full py-3 rounded-full text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-capelton-green" />
            <span>{SITE_US_CONFIG.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
