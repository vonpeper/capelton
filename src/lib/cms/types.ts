export interface HeroContent {
  overline: string;
  overlineEn: string;
  headline: string;
  headlineEn: string;
  subtitle: string;
  subtitleEn: string;
  ctaPrimaryText: string;
  ctaPrimaryTextEn: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryTextEn: string;
  ctaSecondaryLink: string;
  flagshipImage: string;
  flagshipFootnote: string;
  flagshipFootnoteEn: string;
  logisticsBanner: string;
  logisticsBannerEn: string;
}

export interface ReelItemContent {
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
  instagramUrl: string;
  duration: string;
}

export interface ReelsSectionContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  subtitle: string;
  subtitleEn: string;
  reels: ReelItemContent[];
}

export interface HotspotContent {
  id: string;
  stageId: number;
  x: string;
  y: string;
  title: string;
  titleEn: string;
  badge: string;
  badgeEn: string;
  description: string;
  descriptionEn: string;
}

export interface ScrollyStageContent {
  id: number;
  src: string;
  label: string;
  labelEn: string;
  step: string;
  stepEn: string;
  title: string;
  titleEn: string;
  highlight: string;
  highlightEn: string;
  metric: string;
  metricEn: string;
  metricSub: string;
  metricSubEn: string;
  description: string;
  descriptionEn: string;
}

export interface ScrollytellingContent {
  stages: ScrollyStageContent[];
  hotspots: HotspotContent[];
}

export interface WhyCapeltonPillarContent {
  id: string;
  eyebrow: string;
  eyebrowEn: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  modalTitle: string;
  modalTitleEn: string;
  modalSubtitle: string;
  modalSubtitleEn: string;
  points: string[];
  pointsEn: string[];
  ctaText: string;
  ctaTextEn: string;
  whatsappMessage: string;
}

export interface WhyCapeltonContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  subtitle: string;
  subtitleEn: string;
  pillars: WhyCapeltonPillarContent[];
}

export interface VentaRentaCardContent {
  badge: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  features: Array<{ text: string; textEn: string }>;
  ctaText: string;
  ctaTextEn: string;
  ctaType: "ventas" | "rentas";
}

export interface VentaRentaContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  subtitle: string;
  subtitleEn: string;
  ventaCard: VentaRentaCardContent;
  rentaCard: VentaRentaCardContent;
}

export interface CategoryCardContent {
  id: string;
  name: string;
  nameEn: string;
  badge: string;
  badgeEn: string;
  tagline: string;
  taglineEn: string;
  modelsLabel: string;
  modelsLabelEn: string;
  image: string;
}

export interface CategoryGridContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  subtitle: string;
  subtitleEn: string;
  categories: CategoryCardContent[];
}

export interface ProjectItemContent {
  id: string;
  title: string;
  titleEn: string;
  location: string;
  locationEn?: string;
  category: string;
  categoryEn: string;
  image: string;
  description: string;
  descriptionEn: string;
  status?: string;
  statusEn?: string;
  need?: string;
  needEn?: string;
  solution?: string;
  solutionEn?: string;
  operation?: string;
  operationEn?: string;
}

export interface ProjectsSectionContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  subtitle: string;
  subtitleEn: string;
  projects: ProjectItemContent[];
}

export interface StatItemContent {
  value: string;
  label: string;
  labelEn: string;
  sub: string;
  subEn: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  eyebrowEn: string;
  heading: string;
  headingEn: string;
  body: string;
  bodyEn: string;
  stats: StatItemContent[];
}

export interface ContactSettingsContent {
  ventasPhone: string;
  ventasPhoneFormatted: string;
  ventasWaLink: string;
  ventasDescription: string;
  rentasPhone: string;
  rentasPhoneFormatted: string;
  rentasWaLink: string;
  rentasDescription: string;
  email: string;
  location: string;
  schedule: string;
}

export interface ModelMediaContent {
  slug: string;
  modelCode: string;
  title: string;
  category: string;
  categoryName?: string;
  images: string[];
  blueprintUrl?: string;
  technicalSheetUrl?: string;
  technicalSheetUrlEn?: string;
}

export interface CMSMasterData {
  version: string;
  lastUpdated: string;
  hero: HeroContent;
  reelsSection: ReelsSectionContent;
  scrollytelling: ScrollytellingContent;
  whyCapelton: WhyCapeltonContent;
  ventaRenta: VentaRentaContent;
  categoryGrid: CategoryGridContent;
  projectsSection: ProjectsSectionContent;
  aboutSection: AboutSectionContent;
  contactSettings: ContactSettingsContent;
  modelsMedia: Record<string, ModelMediaContent>;
}

