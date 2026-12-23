import { shareImage } from "@/components/shareImage";
import { COPY } from "@/lib/copy";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = COPY.hu.meta.ogTitle;

export default function OpenGraphImageHungarian() {
  return shareImage("hu");
}
