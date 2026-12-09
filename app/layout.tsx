import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXUS | نبني برمجيات بمعايير المستقبل",
  description:
    "NEXUS شركة تقنية تبني مواقع وتطبيقات ويب، ألعاباً، وحلول ذكاء اصطناعي، بهوية داكنة واحدة وتجربة عربية RTL كاملة.",
  keywords: ["NEXUS", "تطوير ويب", "Next.js", "صناعة الألعاب", "الذكاء الاصطناعي", "RTL"],
  openGraph: {
    title: "NEXUS | نبني برمجيات بمعايير المستقبل",
    description:
      "ويب وتطبيقات، ألعاب، وحلول ذكاء اصطناعي: هوية واحدة داكنة وتجربة عربية RTL كاملة.",
    locale: "ar_EG",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04060c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-svh antialiased">{children}</body>
    </html>
  );
}
