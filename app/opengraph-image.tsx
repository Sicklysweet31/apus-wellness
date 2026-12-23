import { shareImage, SHARE_SIZE } from "@/components/shareImage";
import { COPY } from "@/lib/copy";

export const size = SHARE_SIZE;
export const contentType = "image/png";
export const alt = COPY.ro.meta.ogTitle;

export default function OpenGraphImage() {
  return shareImage("ro");
}
