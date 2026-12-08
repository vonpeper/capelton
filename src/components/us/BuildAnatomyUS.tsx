"use client";

import React from "react";
import { Hammer } from "lucide-react";
import FadeIn from "@/components/FadeIn";

interface AnatomyDetail {
  id: string;
  title: string;
  tag: string;
  description: string;
  spec: string;
}

const ANATOMY_FEATURES: AnatomyDetail[] = [
  {
    id: "chassis",
    title: "Reinforced Steel Chassis & Leveling Stands",
    tag: "Transport & Site Leveling",
    description: "Reinforced structural steel chassis with single-axle road configuration and steel leveling stands (4 on 8×20 ft; 6 on 8×28 ft).",
    spec: "Structural steel chassis + steel leveling stands",
  },
  {
    id: "walls",
    title: "3\" Insulated Steel Wall Panels",
    tag: "Pre-Painted Gloss White Finish",
    description: "3-inch insulated pre-painted steel wall panels (Gloss White) providing durable exterior protection and interior thermal insulation.",
    spec: "3\" pre-painted insulated steel panels",
  },
  {
    id: "doors",
    title: "Aluminum Entry Door & Commercial Windows",
    tag: "Published Spec Sheet Fenestration",
    description: "1 aluminum entry door across all standard units, paired with 2 aluminum awning windows on mobile offices and 3 aluminum sliding windows on the 8×8 ft booth.",
    spec: "Aluminum entry door + awning / sliding windows",
  },
  {
    id: "flooring",
    title: "SPC Rigid Core Flooring",
    tag: "Commercial Jobsite Flooring",
    description: "Stone Plastic Composite rigid core flooring engineered for daily commercial foot traffic and easy maintenance.",
    spec: "SPC rigid core flooring",
  },
  {
    id: "workstations",
    title: "Melamine-Faced MDF Workstations",
    tag: "15 mm / 0.59\" Black Workstations",
    description: "Integrated commercial workstations finished in 15 mm (0.59\") black melamine-faced MDF, paired with upholstered fabric chairs and voice/data outlets.",
    spec: "4 workstations on offices · 1 on 8×8 ft booth",
  },
  {
    id: "electrical",
    title: "120V AC / 60 Hz Electrical & Climate Control",
    tag: "LED Fixtures & A/C Included",
    description: "Pre-wired 120V AC / 60 Hz receptacles, LED lighting fixtures (5 on 8×20 ft, 6 on 8×28 ft, 2 on 8×8 ft), and air conditioning system(s) with heating available upon request.",
    spec: "120V AC / 60 Hz · 1 or 2 A/C systems by layout",
  },
];

export default function BuildAnatomyUS() {
  return (
    <section id="anatomy" className="py-16 sm:py-24 bg-white text-[#1d1d1f] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-capelton-green/10 text-capelton-green text-xs font-bold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-capelton-green animate-pulse" />
              <span>PUBLISHED TECHNICAL SPECIFICATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] leading-[1.12] mb-3">
              How We Build
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              Every standard unit is manufactured to the published specifications documented on our official US spec sheets.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ANATOMY_FEATURES.map((item, idx) => (
            <FadeIn key={item.id} direction="up" delay={idx * 60}>
              <div className="p-6 rounded-2xl bg-[#fafafa] border border-black/[0.06] hover:border-capelton-green/30 hover:bg-white hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-capelton-green bg-capelton-green/10 px-2.5 py-0.5 rounded-full">
                      {item.tag}
                    </span>
                    <Hammer className="w-3.5 h-3.5 text-neutral-400 group-hover:text-capelton-green transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#1d1d1f] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6e6e73] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.06] text-[11px] font-mono text-[#86868b] truncate">
                  {item.spec}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
