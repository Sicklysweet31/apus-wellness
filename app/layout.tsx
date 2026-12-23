import type { Metadata } from "next";
import "./globals.css";
import "@/lib/fonts"; // here, so that every page gets the fonts, the 404 too
import { homeMetadata, SITE } from "@/lib/meta";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: "/icon.svg" },
  // Google Search Console: the APUS account's tag, plus the one Mark sent first (another account)
  verification: {
    google: ["FXMwMZe8Lcj1vNiHMc9E2XtBXpI5HsFW-5r0ysGFvVg", "WWPY2aJ4TDym79Yy4aeThYCz7he14eccqL7zJY4ipIo"],
  },
  ...homeMetadata("ro"),
};

export const viewport = {
  themeColor: "#1C2120",
};

// Empty on purpose: each language has its own <html lang>, in app/(ro)/layout.tsx and
// app/(hu)/layout.tsx (components/Site.tsx draws it), and app/not-found.tsx brings its own.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
