"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ExternalLink,
  CheckCircle2,
  Maximize2,
  MessageCircle,
  Film,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCMSContent } from "@/context/CMSContext";
import { COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";
import FadeIn from "@/components/FadeIn";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export interface VideoSpotlightItem {
  id: number;
  channel: string;
  channelEn?: string;
  code: string;
  codeEn?: string;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  quote: string;
  quoteEn: string;
  specs: string[];
  specsEn: string[];
  videoSrc: string;
  posterSrc: string;
  ctaText: string;
  ctaTextEn: string;
  whatsappMessage: string;
  whatsappMessageEn: string;
  instagramUrl?: string;
  duration: string;
}

const UPDATED_VIDEOS_DATA: VideoSpotlightItem[] = [
  {
    id: 1,
    channel: "Jalisco · Occidente",
    channelEn: "Jalisco · West Mexico",
    code: "PRESENCIA EN JALISCO",
    codeEn: "JALISCO COVERAGE",
    title: "CAPELTON en Jalisco: Venta y Renta",
    titleEn: "CAPELTON in Jalisco: Sales & Rentals",
    tagline: "Cobertura comercial regional, características constructivas y disponibilidad.",
    taglineEn: "Regional commercial service, build features, and availability.",
    quote:
      "Conoce nuestra atención comercial en Jalisco y Zona Occidente, opciones de configuración y disponibilidad para venta o renta de unidades.",
    quoteEn:
      "Explore our regional service in Jalisco & Western Mexico, modular options, and sales or rental availability.",
    specs: ["Atención Jalisco", "Venta y Renta", "Logística Regional"],
    specsEn: ["Jalisco Service", "Sale & Rental", "Regional Logistics"],
    videoSrc: "",
    posterSrc: "/images/proyectos/AIFA.webp",
    ctaText: "Consultar disponibilidad en Jalisco",
    ctaTextEn: "Check Availability in Jalisco",
    whatsappMessage:
      "Hola, vi la sección de video de Jalisco y me interesa consultar disponibilidad de oficinas móviles para venta o renta en Jalisco.",
    whatsappMessageEn:
      "Hello, I watched the Jalisco video section and would like to check mobile office sale or rental availability in Jalisco.",
    instagramUrl: "https://www.instagram.com/capelton_co/",
    duration: "Video Jalisco",
  },
  {
    id: 2,
    channel: "Unidad de 8 Metros",
    channelEn: "8-Meter Unit",
    code: "UNIDAD CM-8M",
    codeEn: "CM-8M UNIT",
    title: "Oficina móvil de 8 metros (CM-8M)",
    titleEn: "8-Meter Mobile Office (CM-8M)",
    tagline: "8.00 × 2.50 × 3.42 m · Aforo para 9 personas.",
    taglineEn: "8.00 × 2.50 × 3.42 m · Suggested capacity: 9 people.",
    quote:
      "Recorre las dimensiones exteriores oficiales, el equipamiento de serie, el medio baño privado integrado y la funcionalidad diaria de la CM-8M.",
    quoteEn:
      "Explore official exterior dimensions, standard workstations, private half-bath, and daily operational versatility of the CM-8M.",
    specs: ["8.00 × 2.50 × 3.42 m", "Medio Baño Privado", "9 Personas"],
    specsEn: ["8.00 × 2.50 × 3.42 m", "Private Half-Bath", "9 People"],
    videoSrc: "",
    posterSrc: "/images/models/cm8m.webp?v=2027",
    ctaText: "Cotizar CM-8M",
    ctaTextEn: "Quote CM-8M",
    whatsappMessage:
      "Hola, me interesa cotizar la Oficina móvil de 8 metros (CM-8M) que vi en la sección de videos de CAPELTON.",
    whatsappMessageEn:
      "Hello, I am interested in quoting the 8-Meter Mobile Office (CM-8M) from CAPELTON's video showcase.",
    instagramUrl: "https://www.instagram.com/capelton_co/",
    duration: "Unidad 8m",
  },
  {
    id: 3,
    channel: "Inversión y Compra",
    channelEn: "Ownership & ROI",
    code: "BENEFICIOS DE COMPRA",
    codeEn: "PURCHASE BENEFITS",
    title: "Compra tu oficina móvil con Alexis",
    titleEn: "Why Buy a Mobile Office with Alexis",
    tagline: "Beneficios de adquirir una unidad CAPELTON como activo de empresa.",
    taglineEn: "Long-term advantages of owning a CAPELTON mobile unit.",
    quote:
      "Descubre cómo aprovechar una oficina móvil propia a lo largo de múltiples obras y proyectos como activo reutilizable de tu operación.",
    quoteEn:
      "Learn how owning your CAPELTON mobile office provides long-term operational value across multiple project sites.",
    specs: ["Activo Propio", "Uso Multiproyecto", "Fabricación Directa"],
    specsEn: ["Company Asset", "Multi-Project Use", "Direct Factory"],
    videoSrc: "",
    posterSrc: "/images/proyectos/JURADO.webp",
    ctaText: "Cotizar compra",
    ctaTextEn: "Quote Purchase",
    whatsappMessage:
      "Hola, vi la información sobre compra de oficina móvil con Alexis y me interesa cotizar la adquisición de una unidad CAPELTON.",
    whatsappMessageEn:
      "Hello, I watched the video about buying a CAPELTON mobile office and would like to request a purchase quote.",
    instagramUrl: "https://www.instagram.com/capelton_co/",
    duration: "Video Compra",
  },
];

export default function InstagramCommsConsole() {
  const { t, language } = useLanguage();
  const { data } = useCMSContent();
  const reelsSection = data.reelsSection;

  const currentVideos: VideoSpotlightItem[] = UPDATED_VIDEOS_DATA.map((item, idx) => {
    const cmsItem = reelsSection?.reels?.[idx] as Partial<VideoSpotlightItem> | undefined;
    if (!cmsItem || !cmsItem.title) return item;
    const isLegacyTitle =
      cmsItem.title === "Proceso de fabricación" ||
      cmsItem.title === "Control de calidad y acabados" ||
      cmsItem.title === "Entrega de unidades";
    if (isLegacyTitle) return item;
    return {
      ...item,
      ...cmsItem,
      ctaText: cmsItem.ctaText || item.ctaText,
      ctaTextEn: cmsItem.ctaTextEn || item.ctaTextEn,
      whatsappMessage: cmsItem.whatsappMessage || item.whatsappMessage,
      whatsappMessageEn: cmsItem.whatsappMessageEn || item.whatsappMessageEn,
    };
  });

  // Facade pattern: mount <video> element ONLY when user activates playback to protect CWV
  const [activatedIds, setActivatedIds] = useState<Record<number, boolean>>({});
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [progresses, setProgresses] = useState<Record<number, number>>({});
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const handleActivateAndPlay = (item: VideoSpotlightItem) => {
    if (!item.videoSrc) return;

    if (!activatedIds[item.id]) {
      setActivatedIds((prev) => ({ ...prev, [item.id]: true }));
      setTimeout(() => {
        const vid = videoRefs.current[item.id];
        if (!vid) return;
        if (playingId !== null && videoRefs.current[playingId]) {
          videoRefs.current[playingId]?.pause();
        }
        vid
          .play()
          .then(() => setPlayingId(item.id))
          .catch(() => {});
      }, 60);
      return;
    }

    const currentVideo = videoRefs.current[item.id];
    if (!currentVideo) return;

    if (playingId === item.id) {
      currentVideo.pause();
      setPlayingId(null);
    } else {
      if (playingId !== null && videoRefs.current[playingId]) {
        videoRefs.current[playingId]?.pause();
      }
      currentVideo
        .play()
        .then(() => setPlayingId(item.id))
        .catch(() => {});
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    Object.values(videoRefs.current).forEach((v) => {
      if (v) v.muted = newMuted;
    });
  };

  const handleTimeUpdate = (id: number) => {
    const video = videoRefs.current[id];
    if (!video || !video.duration) return;
    setProgresses((prev) => ({ ...prev, [id]: (video.currentTime / video.duration) * 100 }));
  };

  const handleFullscreen = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    const video = videoRefs.current[id];
    if (video?.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="videos"
      className="relative py-16 sm:py-24 bg-white text-[#1d1d1f] overflow-hidden border-t border-black/6 scroll-mt-24"
    >
      <span id="en-accion" className="absolute -top-24 pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] border border-capelton-green/30 mb-3.5">
              <span className="w-2 h-2 rounded-full bg-capelton-green inline-block" />
              <span className="text-[11px] font-semibold tracking-wider text-capelton-green uppercase">
                {t("CAPELTON EN ACCIÓN", "CAPELTON IN ACTION")}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-3">
              {t("Conoce nuestras unidades y atención regional", "Explore Our Units & Regional Service")}
            </h2>

            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              {t(
                "Cobertura en Jalisco, recorrido técnico de la CM-8M y razones para invertir en tu propia oficina móvil.",
                "Jalisco regional presence, CM-8M 8-meter unit tour, and long-term ownership benefits."
              )}
            </p>
          </div>
        </FadeIn>

        {/* 3 Strategic Video Cards with Facade Loading & Direct Commercial CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {currentVideos.map((reel, idx) => {
            const hasPlayableVideo = Boolean(reel.videoSrc);
            const isActivated = !!activatedIds[reel.id] && hasPlayableVideo;
            const isThisPlaying = playingId === reel.id;
            const progress = progresses[reel.id] || 0;
            const ctaLabel = language === "en" ? reel.ctaTextEn : reel.ctaText;
            const waText = language === "en" ? reel.whatsappMessageEn : reel.whatsappMessage;
            const waHref = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
            const isUnitRender = reel.posterSrc.includes("/images/models/");

            return (
              <FadeIn key={reel.id} direction="up" delay={idx * 0.08}>
                <article className="group flex flex-col h-full bg-[#fbfbfd] rounded-2xl sm:rounded-3xl border border-black/8 hover:border-capelton-green/45 transition-all duration-300 p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between text-xs mb-3 px-1">
                    <span className="font-bold text-capelton-green text-[11px] uppercase tracking-wider">
                      {language === "en" ? (reel.codeEn || reel.code) : reel.code}
                    </span>
                    <span className="text-[11px] font-mono text-[#6e6e73]">{reel.duration}</span>
                  </div>

                  {/* 9:16 Lightweight Facade / Lazy Video Player Container */}
                  <div
                    onClick={() => handleActivateAndPlay(reel)}
                    className={`relative w-full aspect-[9/16] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm select-none ${
                      isUnitRender ? "bg-[#e7ecef]" : "bg-[#111827]"
                    } ${hasPlayableVideo ? "cursor-pointer" : "cursor-default"}`}
                  >
                    {!isActivated ? (
                      <>
                        <Image
                          src={reel.posterSrc}
                          alt={language === "en" ? reel.titleEn : reel.title}
                          fill
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 768px) 92vw, 360px"
                          className={
                            isUnitRender
                              ? "object-contain p-4 mix-blend-multiply"
                              : "object-cover object-center"
                          }
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 pointer-events-none"
                        />

                        {hasPlayableVideo ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActivateAndPlay(reel);
                            }}
                            aria-label={t(`Reproducir video: ${reel.title}`, `Play video: ${reel.titleEn}`)}
                            className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
                          >
                            <span className="w-14 h-14 rounded-full bg-white/95 text-black flex items-center justify-center shadow-lg transition-transform motion-safe:group-hover:scale-105">
                              <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                            </span>
                          </button>
                        ) : (
                          <div className="absolute inset-x-3 bottom-3 z-10 flex flex-col items-start gap-2 pointer-events-none">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                              <Film className="w-3 h-3 text-capelton-green" />
                              <span>{t("Material de video en actualización", "Video material coming soon")}</span>
                            </span>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <video
                          ref={(el) => {
                            videoRefs.current[reel.id] = el;
                          }}
                          src={reel.videoSrc}
                          poster={reel.posterSrc}
                          preload="metadata"
                          playsInline
                          loop
                          muted={isMuted}
                          onTimeUpdate={() => handleTimeUpdate(reel.id)}
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handleToggleMute}
                            aria-label={language === "en" ? (isMuted ? "Unmute audio" : "Mute audio") : (isMuted ? "Activar audio" : "Silenciar")}
                            className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white transition-colors cursor-pointer"
                          >
                            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-capelton-green" />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleFullscreen(e, reel.id)}
                            aria-label={t("Pantalla completa", "Full screen")}
                            className="p-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white transition-colors hidden sm:block cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div
                          className={`absolute inset-0 z-10 flex items-center justify-center bg-black/25 transition-opacity duration-200 ${
                            isThisPlaying ? "opacity-0 hover:opacity-100" : "opacity-100"
                          }`}
                        >
                          <div className="w-14 h-14 rounded-full bg-white/95 text-black flex items-center justify-center shadow-lg">
                            {isThisPlaying ? (
                              <Pause className="w-6 h-6 text-black fill-black" />
                            ) : (
                              <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                            )}
                          </div>
                        </div>

                        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/30 z-10">
                          <div
                            className="h-full bg-capelton-green transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Card Content & Contextual Commercial WhatsApp CTA */}
                  <div className="pt-4 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-1.5 leading-snug">
                        {t(reel.title, reel.titleEn)}
                      </h3>
                      <p className="text-xs font-semibold text-capelton-green mb-2">
                        {t(reel.tagline, reel.taglineEn)}
                      </p>
                      <p className="text-xs text-[#515154] leading-relaxed mb-3.5">
                        {t(reel.quote, reel.quoteEn)}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {(language === "en" ? reel.specsEn : reel.specs).map((spec, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-black/6 text-[11px] font-medium text-[#515154]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-capelton-green" />
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-black/6 mt-auto">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-department="ventas"
                        data-tracking-context={`video_cta_${reel.id}`}
                        onClick={() => trackWhatsAppClick("ventas", `video_cta_${reel.id}`)}
                        className="w-full py-2.5 px-4 rounded-full bg-capelton-green hover:bg-capelton-darkgreen text-white text-xs font-extrabold transition-all shadow-sm flex items-center justify-center gap-2 text-center"
                      >
                        <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                        <span>{ctaLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        {/* Social Links Bar */}
        <FadeIn direction="up" delay={0.2}>
          <div className="mt-10 text-center flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.facebook.com/capeltonmexico/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fbfbfd] hover:bg-white border border-black/10 hover:border-[#1877F2]/40 shadow-xs hover:shadow-md transition-all text-xs font-semibold text-[#1d1d1f] group"
            >
              <FacebookIcon className="w-4 h-4 text-[#1877F2] group-hover:scale-110 transition-transform" />
              <span>Facebook /capeltonmexico</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-colors" />
            </a>
            <a
              href="https://www.instagram.com/capelton_co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fbfbfd] hover:bg-white border border-black/10 hover:border-capelton-green/40 shadow-xs hover:shadow-md transition-all text-xs font-semibold text-[#1d1d1f] group"
            >
              <InstagramIcon className="w-4 h-4 text-capelton-green group-hover:scale-110 transition-transform" />
              <span>Instagram @capelton_co</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-colors" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
