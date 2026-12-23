import Site from "@/components/Site";

export default function RomanianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Site lang="ro">{children}</Site>;
}
