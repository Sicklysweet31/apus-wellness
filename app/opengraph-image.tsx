import { shareImage } from "@/components/shareImage";
import { COPY } from "@/lib/copy";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = COPY.ro.meta.ogTitle;

export default function OpenGraphImage() {
  return shareImage("ro");
}
