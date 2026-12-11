export interface ProductModel {
  id: number;
  slug: string;
  title: string;
  titleEn?: string;
  modelCode: string;
  category: string;
  categoryName: string;
  originalUrl: string;
  dimensions: string;
  weight: string;
  loadCapacity: string;
  peopleCapacity: string;
  features: string[];
  images: string[];
  realPhotos?: string[];
  technicalSheetUrl: string;
  blueprintUrl?: string;
  tagline: string;
  taglineEn?: string;
  isFlagship?: boolean;
  modality?: "venta_y_renta" | "solo_venta";
}

export interface Category {
  id: string;
  slug?: string;
  name: string;
  nameEn?: string;
  tagline: string;
  taglineEn?: string;
  modelsCount: number;
  image?: string;
  corteImage?: string;
  modelSlugs: string[];
}
