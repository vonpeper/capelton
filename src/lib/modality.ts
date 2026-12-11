import { ProductModel } from "@/lib/types";

export type AcquisitionModality = "venta_y_renta" | "solo_venta";

const RENTABLE_OFFICE_SLUGS = new Set([
  "cm3m",
  "cm4m",
  "cm6m",
  "cm8m",
  "cm10m",
  "cm12m",
]);

/**
 * Determines official Mexico acquisition modality ("Venta y Renta" vs "Solo Venta").
 * CAPELTON rents standard towable mobile offices and security booths;
 * dormitorios, sanitarios, comedores, minibodegas, consultorios, and oversized flagship builds are factory direct Sale Only.
 */
export function getModelModality(
  model: Pick<ProductModel, "slug" | "category"> & { modality?: AcquisitionModality }
): AcquisitionModality {
  if (model.modality === "venta_y_renta" || model.modality === "solo_venta") {
    return model.modality;
  }

  if (model.category === "casetas") {
    return "venta_y_renta";
  }

  if (model.category === "oficinas" && RENTABLE_OFFICE_SLUGS.has(model.slug)) {
    return "venta_y_renta";
  }

  return "solo_venta";
}

export function isModelRentable(
  model: Pick<ProductModel, "slug" | "category"> & { modality?: AcquisitionModality }
): boolean {
  return getModelModality(model) === "venta_y_renta";
}
