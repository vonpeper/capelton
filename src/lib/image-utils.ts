/**
 * Utility to convert an image URL to its thumbnail equivalent safely.
 * Avoids duplicate "-thumb-thumb" extensions and handles query params.
 */
export function toThumbUrl(url: string | null | undefined): string {
  if (!url) return "";
  // If already a thumbnail, mobile, or responsive variant, return as is
  if (url.includes("-thumb.") || url.includes("-mobile.") || url.includes("-720w.")) {
    return url;
  }
  // Replace .png, .jpg, .jpeg, .webp with -thumb.webp, preserving any query string (?v=...)
  return url.replace(/\.(png|jpe?g|webp)(\?.*)?$/i, (_match, _ext, query) => {
    return `-thumb.webp${query || ""}`;
  });
}
