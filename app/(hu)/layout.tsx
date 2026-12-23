import Site from "@/components/Site";
import { homeMetadata } from "@/lib/meta";

export const metadata = homeMetadata("hu");

export default function HungarianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Site lang="hu">{children}</Site>;
}
