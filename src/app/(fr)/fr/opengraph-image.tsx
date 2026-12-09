import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Coral Atelier — Béton ciré, stucco & finition | Merchtem";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage("Béton ciré, stucco Veneziano, peinture & décoration murale");
}
