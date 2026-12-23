import { shareImage, SHARE_SIZE } from "@/components/shareImage";
import { COPY } from "@/lib/copy";

export const size = SHARE_SIZE;
export const contentType = "image/png";
export const alt = COPY.hu.meta.ogTitle;

export default function OpenGraphImageHungarian() {
  return shareImage("hu");
}
