"use client";

import React from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/context/LanguageContext";
import { COMMERCIAL_WHATSAPP_NUMBER } from "@/lib/data";
import { trackWhatsAppClick } from "@/lib/analytics";

interface FaqItem {
  id: string;
  questionEs: string;
  questionEn: string;
  answerEs: string;
  answerEn: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "comprar-o-rentar",
    questionEs: "¿Qué me conviene más, comprar o rentar una oficina móvil?",
    questionEn: "Is it better to buy or rent a mobile office?",
    answerEs:
      "La compra puede ser conveniente para necesidades recurrentes o de largo plazo. La renta permite atender proyectos temporales sin necesidad de adquirir la unidad.",
    answerEn:
      "Buying can be advantageous for recurring or long-term operational needs. Renting allows you to handle temporary projects without purchasing the unit.",
  },
  {
    id: "distribucion-especial",
    questionEs: "¿Pueden fabricar una oficina con una distribución especial?",
    questionEn: "Can you manufacture an office with a custom interior layout?",
    answerEs:
      "Sí. Podemos desarrollar configuraciones de acuerdo con los requerimientos de tu proyecto, sujetas a una evaluación técnica y comercial.",
    answerEn:
      "Yes. We can develop custom configurations tailored to your project's requirements, subject to technical and commercial evaluation.",
  },
  {
    id: "entregas-todo-mexico",
    questionEs: "¿Realizan entregas en todo México?",
    questionEn: "Do you deliver throughout Mexico?",
    answerEs:
      "Coordinamos envíos nacionales. La disponibilidad, los costos de traslado y los tiempos de entrega se confirman en función de la ubicación del proyecto.",
    answerEn:
      "We coordinate nationwide deliveries. Unit availability, freight costs, and lead times are confirmed based on your project's location.",
  },
  {
    id: "tiempo-entrega",
    questionEs: "¿Cuánto tarda la entrega de una unidad?",
    questionEn: "How long does delivery of a unit take?",
    answerEs:
      "El tiempo depende del modelo, disponibilidad, características de personalización y destino del proyecto.",
    answerEn:
      "Delivery lead times depend on the specific model, current availability, customization requirements, and project destination.",
  },
  {
    id: "preparacion-recepcion",
    questionEs: "¿Qué necesito preparar para recibir mi oficina móvil?",
    questionEn: "What do I need to prepare on site before receiving my mobile office?",
    answerEs:
      "Las condiciones de acceso, nivelación y conexiones deberán revisarse según las características de la unidad y del sitio.",
    answerEn:
      "Site access, ground leveling, and utility connections should be reviewed based on the unit's dimensions and site conditions.",
  },
  {
    id: "garantia-capelton",
    questionEs: "¿Qué garantía tienen las unidades CAPELTON?",
    questionEn: "What warranty do CAPELTON units include?",
    answerEs:
      "La cobertura de garantía depende del producto y sus condiciones comerciales. Nuestro equipo puede proporcionarte la información correspondiente al modelo que necesitas.",
    answerEn:
      "Warranty coverage depends on the unit type and commercial terms. Our team can share full warranty details for the specific model you require.",
  },
];

export default function FaqSection() {
  const { t, language } = useLanguage();

  const advisorWaText =
    language === "en"
      ? "Hello, I have an additional question about CAPELTON mobile offices and would like to speak with an advisor."
      : "Hola, tengo una duda adicional sobre las oficinas móviles CAPELTON y me gustaría hablar con un asesor.";
  const advisorWaUrl = `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    advisorWaText
  )}`;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-white text-[#1d1d1f] relative overflow-hidden border-t border-black/5 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-capelton-green uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>{t("PREGUNTAS FRECUENTES", "FREQUENTLY ASKED QUESTIONS")}</span>
            </span>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111827] leading-[1.12] mb-3"
            >
              {t("Resolvemos tus dudas antes de cotizar.", "Answers Before You Quote.")}
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] font-normal leading-relaxed">
              {t(
                "Información clara sobre venta, renta, fabricación a la medida, envíos y garantías.",
                "Clear information on purchase, rental, custom engineering, delivery, and warranty terms."
              )}
            </p>
          </div>
        </FadeIn>

        {/* Native accessible <details> accordion (Modern Web Guidance compliant: no headings inside <summary>) */}
        <FadeIn direction="up" delay={60}>
          <div className="space-y-3 faq-accordion">
            {FAQ_ITEMS.map((item, idx) => {
              const question = language === "en" ? item.questionEn : item.questionEs;
              const answer = language === "en" ? item.answerEn : item.answerEs;

              return (
                <details
                  key={item.id}
                  open={idx === 0}
                  className="group rounded-2xl border border-black/10 open:border-capelton-green/45 bg-white open:bg-[#f8f9fa] open:shadow-sm transition-colors duration-200 overflow-hidden"
                >
                  <summary className="px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer list-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-capelton-green focus-visible:ring-inset">
                    <span className="text-sm sm:text-base font-bold text-[#111827] leading-snug text-left">
                      {question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-[#f5f5f7] group-open:bg-capelton-green text-[#515154] group-open:text-white transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
                    </span>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-[#424245] leading-relaxed">
                    <div className="pt-3 border-t border-black/6">{answer}</div>
                  </div>
                </details>
              );
            })}
          </div>
        </FadeIn>

        {/* Closing Advisor CTA */}
        <FadeIn direction="up" delay={120}>
          <div className="mt-10 text-center">
            <a
              href={advisorWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-department="ventas"
              data-tracking-context="faq_cta_asesor"
              onClick={() => trackWhatsAppClick("ventas", "faq_cta_asesor")}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all duration-300 shadow-[0_6px_22px_rgba(0,177,64,0.3)] hover:shadow-[0_8px_28px_rgba(0,177,64,0.45)]"
            >
              <MessageCircle className="w-4 h-4 fill-white shrink-0" />
              <span>{t("¿TIENES OTRA DUDA? HABLA CON UN ASESOR", "HAVE ANOTHER QUESTION? TALK TO AN ADVISOR")}</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
