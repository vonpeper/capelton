"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Building2,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  ArrowRight,
  Layers,
  ThermometerSnowflake,
  Zap,
  Users,
  FileText,
  Download
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SciFiHeading from "@/components/SciFiHeading";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_INFO } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";
import WhyCapelton from "@/components/WhyCapelton";
import PhoneChatSimulator from "@/components/PhoneChatSimulator";

export default function NosotrosContent() {
  const { t, language } = useLanguage();

  const stats = [
    {
      value: "10 Años",
      label: t("Años de Experiencia", "Years of Experience"),
      sub: t(
        "Fabricación de soluciones móviles confiables y adaptables",
        "Manufacturing reliable and adaptable mobile solutions"
      ),
    },
    {
      value: "+300",
      label: t("Clientes al Año", "Annual Clients"),
      sub: t(
        "Resolviendo necesidades críticas de infraestructura en todo el país",
        "Resolving critical infrastructure needs across Mexico"
      ),
    },
    {
      value: "30",
      label: t("Configuraciones de Catálogo", "Catalog Configurations"),
      sub: t(
        "Oficinas, dormitorios, sanitarios, comedores y clínicas modulares",
        "Offices, dorms, restrooms, diners, and modular clinics"
      ),
    },
    {
      value: "100%",
      label: t("Cobertura Nacional", "Nationwide Coverage"),
      sub: t(
        "Envíos y logística directa de planta a toda la República Mexicana",
        "Direct factory shipping and logistics nationwide across Mexico"
      ),
    },
  ];

  const pillars = [
    {
      icon: <Layers className="w-6 h-6 text-capelton-green" />,
      title: t("Estructura de Acero de Alta Resistencia", "High-Strength Steel Frame"),
      desc: t(
        "Estructura y chasis de acero de alta resistencia con pintura automotriz y escalera antiderrapante. Chasis de acero estructural con alta rigidez en terracería.",
        "High-strength steel framing and chassis with automotive-grade protective finish and anti-slip stairs. Heavy-duty structural steel chassis with high rigidity for rough terrain."
      ),
    },
    {
      icon: <ThermometerSnowflake className="w-6 h-6 text-capelton-green" />,
      title: t("Muros Panel Sándwich de 3”", "3\" Insulated Sandwich Panels"),
      desc: t(
        "Panel sándwich de 3 pulgadas con lámina pintro y pintura al horno. Con propiedades ignífugas, aislante térmico, aislante acústico y resistente a intemperie.",
        "3-inch sandwich panels with pre-painted steel enamel facing. Flame-retardant, thermal-insulating, acoustic-dampening, and weather-resistant properties."
      ),
    },
    {
      icon: <Zap className="w-6 h-6 text-capelton-green" />,
      title: t("Pisos de Aleación Mineral SPC", "SPC Mineral Alloy Flooring"),
      desc: t(
        "Piso laminado SPC (aleación de minerales con PVC) resistente a humedad, antideslizante y de alta durabilidad para tránsito rudo en obra.",
        "Moisture-resistant SPC rigid-core mineral alloy flooring, slip-resistant and designed for heavy-duty commercial and jobsite foot traffic."
      ),
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-capelton-green" />,
      title: t("Garantía Directa de Fábrica", "Direct Factory Warranty"),
      desc: t(
        "Cobertura directa en estructura, materiales y ensambles bajo condiciones operativas reales, respaldada por nuestro equipo técnico.",
        "Direct coverage on structure, materials, and assemblies under real operating conditions, backed by our technical team."
      ),
    },
  ];

  const projects = [
    {
      title: "Campamento CFE Completo",
      location: "Presa Peñitas, Chiapas",
      type: t("Reactivación de Presa Hidroeléctrica", "Hydroelectric Dam Reactivation"),
      image: "/images/proyectos/CFE.webp",
    },
    {
      title: "SEMAR • Aeropuerto AIFA",
      location: "Aeropuerto AIFA, Edo. Méx.",
      type: t("Mando Operativo y Supervisión", "Operational Command & Supervision"),
      image: "/images/proyectos/AIFA.webp",
    },
    {
      title: "Liverpool Car Center",
      location: "Polanco, CDMX",
      type: t("Edificio Modular Comercial", "Commercial Modular Building"),
      image: "/images/proyectos/LIVERPOOL.webp",
    },
    {
      title: "Servicio Michelin",
      location: "Polanco, CDMX",
      type: t("Módulo Corporativo y Comercial", "Corporate & Commercial Workshop"),
      image: "/images/proyectos/MICHELIN.webp",
    },
    {
      title: "Poder Judicial Edoméx",
      location: "Toluca, Méx.",
      type: t("Juzgados Itinerantes", "Mobile Itinerant Courtrooms"),
      image: "/images/proyectos/JURADO.webp",
    },
    {
      title: "Secretaría de Salud (ISEM)",
      location: "Tlalnepantla, Méx.",
      type: t("Unidad Móvil de Mastografía", "Mobile Mammography Clinic"),
      image: "/images/proyectos/MASTO.webp",
    },
  ];

  return (
    <div className="bg-white text-[#1d1d1f] pt-28 sm:pt-36 pb-24">
      {/* 1. Hero Institucional */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20 sm:mb-28 text-center overflow-hidden">
        {/* Ambient Radial Pulse */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-gradient-to-b from-capelton-green/12 via-capelton-green/3 to-transparent rounded-full blur-[160px] pointer-events-none animate-pulse duration-[6000ms]" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <SciFiHeading
            lines={
              language === "en"
                ? [
                    "We build spaces",
                    "for businesses on the move."
                  ]
                : [
                    "Fabricamos espacios",
                    "para empresas en movimiento."
                  ]
            }
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1d1d1f] leading-[1.05] mb-6"
            showLaser={true}
            showHudTag={true}
            hudTag={t(
              "DISEÑO Y MANUFACTURA // CALIDAD DE PLANTA",
              "DESIGN & MANUFACTURING // FACTORY QUALITY"
            )}
            align="center"
            delay={200}
          />
          <p className="text-base sm:text-xl text-[#6e6e73] font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            {language === "en" ? (
              <>
                At <strong className="text-black font-semibold">CAPELTON</strong> we design and manufacture mobile offices and modular solutions that respond to the needs of each operation. We combine experience, manufacturing processes, and dedicated service to deliver functional, reliable, and adaptable workspaces.
              </>
            ) : (
              <>
                En <strong className="text-black font-semibold">CAPELTON</strong> diseñamos y fabricamos oficinas móviles y soluciones modulares que responden a las necesidades de cada operación. Combinamos experiencia, procesos de fabricación y atención cercana para ofrecer espacios funcionales, confiables y adaptables.
              </>
            )}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={CONTACT_INFO.ventas.waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("ventas", "nosotros_mid_cta")}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-sm hover:shadow inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 fill-white shrink-0" />
              <span>{t("WhatsApp Ventas", "WhatsApp Sales")}</span>
            </a>
            {language === "es" ? (
              <a
                href={CONTACT_INFO.rentas.waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("rentas", "nosotros_mid_cta")}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 border border-black/8 whitespace-nowrap active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-capelton-green shrink-0" />
                <span>WhatsApp Rentas</span>
              </a>
            ) : (
              <a
                href={CONTACT_INFO.ventas.waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", "nosotros_mid_cta_us")}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#1d1d1f] bg-[#f5f5f7] hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-2 border border-black/8 whitespace-nowrap active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-capelton-green shrink-0" />
                <span>Custom Builds & Export Desk</span>
              </a>
            )}
            <a
              href="/brochure-capelton.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Capelton-Brochure-Oficial.pdf"
              className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#1d1d1f] bg-white hover:bg-neutral-50 transition-all inline-flex items-center justify-center gap-2 border border-black/12 shadow-xs hover:shadow-sm group whitespace-nowrap active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-capelton-green group-hover:translate-y-0.5 transition-transform shrink-0" />
              <span>{t("Descargar Brochure", "Download Brochure")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Bento Stats Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#f5f5f7] rounded-[28px] p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-neutral-100 hover:shadow-md transition-shadow"
            >
              <span className="text-4xl sm:text-5xl font-bold text-black tracking-tight mb-4">
                {stat.value}
              </span>
              <div>
                <h3 className="text-base font-bold text-black mb-1">{stat.label}</h3>
                <p className="text-xs text-[#6e6e73] font-normal leading-relaxed">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Quiénes Somos - Relato Oficial */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-[#fbfbfd] border border-black/8 rounded-[36px] p-8 sm:p-14 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-capelton-green block mb-2">
            {t("Nuestra Esencia", "Our Essence")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-black tracking-tight mb-6">
            {t("¿Quiénes somos en CAPELTON?", "Who are we at CAPELTON?")}
          </h2>
          <div className="space-y-5 text-sm sm:text-base text-[#515154] leading-relaxed">
            {language === "en" ? (
              <>
                <p>
                  We are a <strong className="text-black font-semibold">Mexican company</strong> specialized in the design and manufacture of mobile offices and modular solutions. With <strong className="text-black font-semibold">over a decade of experience</strong> in the market, we stand out for our manufacturing processes, functional design, adaptable configurations, and dedicated customer service.
                </p>
                <p>
                  Our workspaces are <strong className="text-black font-semibold">designed to respond to each operation</strong>, combining durability, versatility, and practicality to adapt to any work environment. Whether through purchase or rental, we offer mobile solutions tailored to your site or business needs, ensuring functionality and trust in every delivery.
                </p>
                <p>
                  With manufacturing facility in <strong className="text-black font-semibold">Metepec, State of Mexico</strong>, we serve projects for <strong className="text-black font-semibold">more than 300 clients annually</strong> across construction, industry, energy, logistics, and services nationwide.
                </p>
              </>
            ) : (
              <>
                <p>
                  Somos una <strong className="text-black font-semibold">empresa mexicana</strong> especializada en el diseño y fabricación de oficinas móviles y soluciones modulares. Con <strong className="text-black font-semibold">más de una década de experiencia</strong> en el mercado, destacamos por nuestros procesos de fabricación, diseño funcional, configuraciones adaptables y atención cercana.
                </p>
                <p>
                  Nuestros espacios están <strong className="text-black font-semibold">diseñados para responder a cada operación</strong>, combinando durabilidad, versatilidad y practicidad para adaptarse a cualquier entorno de trabajo. Ya sea en venta o renta, ofrecemos soluciones móviles que se ajustan a los requerimientos de tu obra o empresa, garantizando funcionalidad y confianza en cada entrega.
                </p>
                <p>
                  Con planta de fabricación en <strong className="text-black font-semibold">Metepec, Estado de México</strong>, atendemos proyectos para <strong className="text-black font-semibold">más de 300 clientes al año</strong> en sectores como construcción, industria, energía, logística y servicios en todo el territorio nacional.
                </p>
              </>
            )}
          </div>

          {/* Callout de Descarga de Folleto Oficial */}
          <div className="mt-10 pt-8 border-t border-black/8 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white/90 rounded-2xl p-5 sm:p-6 border border-black/6 shadow-xs">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-capelton-green/10 flex items-center justify-center shrink-0 border border-capelton-green/20">
                <FileText className="w-6 h-6 text-capelton-green" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-black tracking-tight">
                  {t("Folleto Institucional y Catálogo Oficial 2026-2027", "Official 2026-2027 Corporate Brochure & Catalog")}
                </h4>
                <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                  {t(
                    "Descarga el documento de 26 páginas con especificaciones constructivas, anatomía de remolques, plantas y acabados.",
                    "Download the 26-page document detailing construction specs, trailer anatomy, floor plans, and finishes."
                  )}
                </p>
              </div>
            </div>
            <a
              href="/brochure-capelton.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Capelton-Brochure-Oficial.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-black hover:bg-capelton-green transition-all shadow-sm hover:shadow-md shrink-0 group self-start md:self-auto whitespace-nowrap active:scale-[0.98]"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform shrink-0" />
              <span>{t("Descargar Brochure (PDF)", "Download Brochure (PDF)")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Por qué Capelton (3 Pilares Fundamentales) */}
      <div className="mb-28">
        <WhyCapelton />
      </div>

      {/* 5. Los 4 Pilares de Ingeniería */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-capelton-green block mb-2">
            {t("Ingeniería de Planta", "Plant Engineering")}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-black tracking-tight">
            {t("Los pilares de manufactura Capelton", "Capelton's Manufacturing Pillars")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pil, idx) => (
            <div
              key={idx}
              className="bg-[#f5f5f7] hover:bg-white rounded-[28px] p-8 border border-neutral-100 hover:border-black/5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-xs border border-black/5">
                {pil.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-black mb-2">{pil.title}</h3>
                <p className="text-xs text-[#6e6e73] font-normal leading-relaxed">{pil.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Galería de Proyectos Reales */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-capelton-green block mb-1">
              {t("Proyectos Entregados", "Delivered Projects")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-black tracking-tight">
              {t("Presencia comprobada en territorio nacional", "Proven Presence Nationwide")}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#86868b] max-w-md">
            {t(
              "Módulos entregados a dependencias de gobierno y firmas transnacionales.",
              "Modules delivered to government agencies and transnational enterprises."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="group bg-[#f5f5f7] rounded-[28px] overflow-hidden border border-black/5 shadow-xs hover:shadow-lg transition-all"
            >
              <div className="relative w-full h-56 bg-neutral-200 overflow-hidden">
                <Image
                  src={proj.image}
                  alt={`${proj.title} - Proyecto modular entregado en ${proj.location} | Capelton México`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 bg-white/90 text-[10px] font-bold text-black px-2.5 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-capelton-green" />
                  <span>{proj.location}</span>
                </span>
              </div>
              <div className="p-6">
                <span className="text-[10px] font-bold text-capelton-green uppercase tracking-wider block mb-1">
                  {proj.type}
                </span>
                <h3 className="text-base font-bold text-black">{proj.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Asesoría y Atención a Ventas (WhatsApp) */}
      <PhoneChatSimulator />

      {/* 8. CTA Final Institucional */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#1d1d1f] text-white rounded-[36px] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-capelton-accent uppercase tracking-wider block mb-2">
              {t("Tu Proyecto en Manos Expertas", "Your Project in Expert Hands")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              {t(
                "Despliega tu espacio de trabajo donde lo necesites.",
                "Deploy your workspace wherever you need it."
              )}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
              {t(
                "Elaboramos presupuestos formales para venta o renta inmediata con logística y nivelación en obra incluida.",
                "We provide formal proposals for immediate purchase or rental with logistics and on-site placement included."
              )}
            </p>

            {/* Botones de acción limpios y minimalistas: 0 saltos de línea, información concisa */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-5">
              <a
                href={CONTACT_INFO.ventas.waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("ventas", "nosotros_bottom_cta")}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                <span>{t("WhatsApp Ventas", "WhatsApp Sales")}</span>
              </a>

              <a
                href={CONTACT_INFO.rentas.waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("rentas", "nosotros_bottom_cta")}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/25 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 text-capelton-green shrink-0" />
                <span>{t("WhatsApp Rentas", "WhatsApp Rentals")}</span>
              </a>

              <a
                href="/brochure-capelton.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Capelton-Brochure-Oficial.pdf"
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs sm:text-sm font-medium text-neutral-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap group active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-neutral-300 group-hover:text-white group-hover:translate-y-0.5 transition-transform shrink-0" />
                <span>{t("Descargar Brochure", "Download Brochure")}</span>
              </a>
            </div>

            {/* Enlace elegante de exploración de modelos */}
            <div className="flex items-center justify-center">
              <Link
                href="/#modelos"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-400 hover:text-white transition-colors group py-1"
              >
                <span>{t("Explorar Catálogo de Modelos", "Explore Model Catalog")}</span>
                <ArrowRight className="w-3.5 h-3.5 text-capelton-accent group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
