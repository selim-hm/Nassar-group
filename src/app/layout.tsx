import type { Metadata } from "next";
import "./globals.css";
import ThemeLocaleBootstrap from "@/components/ThemeLocaleBootstrap";
import { AIAssistant } from "@/components/AIAssistant";
import { ScrollProgressBar } from "@/components/ScrollProgressBar/ScrollProgressBar";
import NetflixPreloader from "@/components/NetflixPreloader";

export const metadata: Metadata = {
  title: "Nassar Advisory Group | نـصــار جــروب",
  description:
    "Executive preparation for international professional certifications — SHRM, PMI, ASIS, ATD. Live online training with certified instructors, simulated question banks, and full application support through exam day.",
  openGraph: {
    title: "Nassar Advisory Group | نـصــار جــروب",
    description:
      "Executive preparation for international professional certifications — SHRM, PMI, ASIS, ATD. Live online training with certified instructors, simulated question banks, and full application support through exam day.",
    type: "website",
    locale: "ar_SA",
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