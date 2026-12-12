import type { Metadata } from "next";
import "./globals.css";
import ThemeLocaleBootstrap from "@/components/ThemeLocaleBootstrap";
import { AIAssistant } from "@/components/AIAssistant";
import { ScrollProgressBar } from "@/components/ScrollProgressBar/ScrollProgressBar";
import NetflixPreloader from "@/components/NetflixPreloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nassaradvisory.com"),
  title: "Nassar Advisory Group | نـصــار جــروب",
  description:
    "مجموعة نصار للاستشارات وتطوير الأعمال — Executive preparation for international professional certifications (SHRM, PMI, ASIS, ATD), live online training with certified instructors, simulated question banks, and full application support through exam day.",
  openGraph: {
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "مجموعة نصار للاستشارات وتطوير الأعمال — Executive preparation for international professional certifications (SHRM, PMI, ASIS, ATD), live online training with certified instructors, simulated question banks, and full application support through exam day.",
    type: "website",
    locale: "ar_SA",
    url: "https://www.nassaradvisory.com",
    siteName: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Group",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "مجموعة نصار للاستشارات وتطوير الأعمال — Nassar Group Consulting & Business Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "مجموعة نصار للاستشارات وتطوير الأعمال — Executive preparation for international professional certifications (SHRM, PMI, ASIS, ATD), live online training with certified instructors, simulated question banks, and full application support through exam day.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-[var(--color-background)] text-[var(--color-text-primary)]">
        <NetflixPreloader />
        <div data-site-reveal>
          <ThemeLocaleBootstrap />
          <ScrollProgressBar />
          {children}
          <AIAssistant />
        </div>
      </body>
    </html>
  );
}