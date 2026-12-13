import type { Metadata } from "next";
import "./globals.css";
import ThemeLocaleBootstrap from "@/components/ThemeLocaleBootstrap";
import { AIAssistant } from "@/components/AIAssistant";
import { ScrollProgressBar } from "@/components/ScrollProgressBar/ScrollProgressBar";
import NetflixPreloader from "@/components/NetflixPreloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nassaradvisory.com"),
  title: {
    default: "مجموعة نصار للاستشارات | Nassar Advisory Group — تدريب وشهادات دولية",
    template: "%s | مجموعة نصار للاستشارات - Nassar Advisory Group",
  },
  description:
    "مجموعة نصار للاستشارات وتطوير الأعمال (Nassar Advisory Group) — معسكرات وبرامج تدريبية تنفيذية أونلاين لتأهيل المحترفين في السعودية والخليج للحصول على الشهادات الدولية المعتمدة: SHRM-CP, SHRM-SCP, PMP, CAPM, ASIS CPP, PSP, APTD, CPTD.",
  keywords: [
    "مجموعة نصار للاستشارات",
    "نصار جروب",
    "Nassar Advisory Group",
    "دورة SHRM-CP السعودية",
    "شهادة SHRM-SCP",
    "دورة PMP معتمدة أونلاين",
    "تحضير شهادة CAPM",
    "شهادة ASIS CPP",
    "دورة أمن المنشآت PSP",
    "شهادة APTD",
    "شهادة CPTD",
    "تدريب تنفيذي الخليج",
    "Executive certification prep Saudi Arabia",
    "Live online training GCC",
  ],
  alternates: {
    canonical: "https://www.nassaradvisory.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "برامج تدريبية تنفيذية مباشرة أونلاين لتأهيل المحترفين في السعودية والخليج لاجتياز شهادات SHRM و PMI و ASIS و ATD مع مدربين معتمدين وبنوك أسئلة محاكية للاختبار.",
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: "https://www.nassaradvisory.com",
    siteName: "Nassar Advisory Group | مجموعة نصار للاستشارات",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "مجموعة نصار للاستشارات وتطوير الأعمال — Nassar Advisory Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مجموعة نصار للاستشارات وتطوير الأعمال | Nassar Advisory Group",
    description:
      "تأهيل تنفيذي للشهادات الدولية المعتمدة (SHRM, PMI, ASIS, ATD) في السعودية والخليج — تدريب مباشر أونلاين ودعم كامل حتى يوم الاختبار.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.nassaradvisory.com/#organization",
      name: "Nassar Advisory Group - مجموعة نصار للاستشارات وتطوير الأعمال",
      alternateName: ["نصار جروب", "Nassar Group", "نصار للاستشارات"],
      url: "https://www.nassaradvisory.com",
      logo: "https://www.nassaradvisory.com/og-image.png",
      email: "info@nassaradvisory.com",
      description:
        "مؤسسة استشارية وتدريبية متخصصة في التدريب التنفيذي وتأهيل الكفاءات المهنية في المملكة العربية السعودية ودول الخليج لاجتياز اختبارات الشهادات الدولية المعتمدة.",
      areaServed: [
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Kuwait" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "Bahrain" },
        { "@type": "Country", name: "Oman" },
        { "@type": "Country", name: "Egypt" },
      ],
      knowsAbout: [
        "SHRM-CP Certification Preparation",
        "SHRM-SCP Certification Preparation",
        "PMP Project Management Professional",
        "CAPM Certification",
        "ASIS CPP Certified Protection Professional",
        "ASIS PSP Physical Security Professional",
        "ATD APTD & CPTD Talent Development",
        "Executive Corporate Training",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "برامج التأهيل للشهادات الدولية المعتمدة",
        itemListElement: [
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي SHRM-CP و SHRM-SCP في الموارد البشرية",
            description:
              "تدريب مباشر أونلاين وبنوك أسئلة محاكية لاجتياز اختبارات جمعية إدارة الموارد البشرية الأمريكية SHRM.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي PMP و CAPM في إدارة المشاريع",
            description:
              "معسكر تدريبي وتأهيل شامل لاجتياز اختبارات معهد إدارة المشاريع PMI.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي ASIS CPP و PSP في إدارة الأمن",
            description:
              "تأهيل احترافي لاجتياز شهادات الجمعية الأمريكية للأمن الصناعي ASIS International.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
          {
            "@type": "Course",
            name: "برنامج التحضير لشهادتي APTD و CPTD في تطوير المواهب والتدريب",
            description:
              "برامج معتمدة لتأهيل محترفي التدريب والتطوير المؤسسي وفق معايير ATD.",
            provider: {
              "@id": "https://www.nassaradvisory.com/#organization",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.nassaradvisory.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "ما هي البرامج والشهادات الدولية التي تقدمها مجموعة نصار للاستشارات؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "تقدم مجموعة نصار للاستشارات وتطوير الأعمال (Nassar Advisory Group) برامج تأهيل تنفيذية مباشرة أونلاين لاجتياز الشهادات الدولية المعتمدة في الموارد البشرية (SHRM-CP, SHRM-SCP)، إدارة المشاريع (PMP, CAPM)، الأمن الصناعي وإدارة الحماية (ASIS CPP, PSP)، وتطوير المواهب والتدريب (APTD, CPTD).",
          },
        },
        {
          "@type": "Question",
          name: "هل البرامج التدريبية متاحة للمحترفين والشركات في السعودية والخليج؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "نعم، جميع البرامج والمعسكرات التدريبية التنفيذية مصممة لتناسب الأفراد والجهات المؤسسية في المملكة العربية السعودية ودول الخليج العربي، مع تقديم دعم كامل للتسجيل في الاختبار وبنوك أسئلة محاكية.",
          },
        },
        {
          "@type": "Question",
          name: "كيف يتم التدريب وهل يتضمن بنوك أسئلة ودعماً للتسجيل في الاختبار؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يتم تقديم البرامج عبر جلسات تدريبية تفاعلية مباشرة أونلاين مع مدربين معتمدين، وتشمل بنوك أسئلة تدريبية تحاكي نمط الاختبار الدولي الفعلي، بالإضافة إلى الإرشاد والدعم الكامل في إجراءات التقديم وحجز الاختبار حتى يوم الامتحان.",
          },
        },
        {
          "@type": "Question",
          name: "كيف يمكن التواصل مع مجموعة نصار للاستشارات للتسجيل أو طلب عرض تدريبي للشركات؟",
          acceptedAnswer: {
            "@type": "Answer",
            text: "يمكن التواصل مباشرة عبر البريد الإلكتروني الرسمي info@nassaradvisory.com أو sales@nassaradvisory.com أو من خلال نموذج التواصل في الموقع الرسمي nassaradvisory.com.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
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