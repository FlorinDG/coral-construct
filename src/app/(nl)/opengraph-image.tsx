import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Coral Atelier — Microcement, stucco & afwerking | Merchtem";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage("Microcement, stucco Veneziano, schilderwerk & wanddecoratie");
}
