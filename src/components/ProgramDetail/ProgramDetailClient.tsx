"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { MessageSquare, Download, Check, Star, Clock, Shield, Users, Award, BookOpen, Globe } from "lucide-react";
import type { Locale } from "@/lib/i18n";

type ThemeMode = "light" | "dark";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xjywndgv";

const arabicCountries = [
  "السعودية",
  "الإمارات",
  "مصر",
  "الأردن",
  "قطر",
  "الكويت",
  "البحرين",
  "عمان",
  "لبنان",
  "سوريا",
  "العراق",
  "اليمن",
  "موريتانيا",
  "تونس",
  "المغرب",
  "الجزائر",
  "ليبيا",
  "فلسطين",
];

const specialties = [
  "إدارة الموارد البشرية",
  "إدارة المشاريع",
  "الأمن الصناعي",
  "المحاسبة والمراجعة",
  "اللغة الإنجليزية",
  "اللغة العربية",
  "التدريب والتطوير",
  "القيادة والأداء",
  "الاستشارات الإدارية",
];

const QUALITY_GUARANTEE_AR = "ضمان الجودة والمتابعة: إعادة حضور البرنامج التدريبي بالكامل مجاناً + تمديد الوصول لبنك الأسئلة والمتابعة مع المحاضر مجاناً في حال عدم التوفيق من المحاولة الأولى (بشرط الالتزام بحضور 80% على الأقل من المحاضرات وحل الاختبارات التجريبية المطلوبة).";

const QUALITY_GUARANTEE_EN = "Quality Guarantee & Follow-up: Free full program retake + extended question bank access and instructor follow-up at no extra cost if not successful on first attempt (subject to minimum 80% attendance and completion of required mock exams).";

const HAFIZ_CLAUSE_AR = "أهلية دعم «هدف»: الشهادة مدرجة ضمن قائمة الشهادات المهنية الاحترافية المدعومة من صندوق تنمية الموارد البشرية (هدف) للمواطنين السعوديين، ويُسترد التعويض بعد اجتياز الاختبار الرسمي وفق الضوابط والسقف المالي المعتمد لدى الصندوق (تُصدر الفواتير المحلية المعتمدة للتدريب داخل المملكة عبر شركائنا المرخصين).";

const HAFIZ_CLAUSE_EN = "Hadaf (HRDF) Eligibility: This certification is listed among the professional certifications supported by the Human Resources Development Fund (HRDF) for Saudi nationals. Reimbursement is granted after passing the official exam per the fund's approved controls and financial ceiling (approved local invoices for in-Kingdom training are issued via our licensed partners).";

const FLEXIBLE_PAYMENT_AR = "سداد نقدي أو تقسيط ميسّر حتى 4 دفعات بدون رسوم إضافية (تُفعَّل آلية السداد أو بوابات التقسيط المتاحة عند تأكيد التسجيل مع فريق القبول).";

const FLEXIBLE_PAYMENT_EN = "Cash payment or convenient installment plans up to 4 installments with no additional fees (payment mechanism or available installment gateways activated upon registration confirmation with admissions team).";

const ASIS_LANGUAGE_NOTE_AR = "اللغة الإنجليزية بالكامل (100% English) شرحاً ومادةً واختباراً";
const ASIS_LANGUAGE_NOTE_EN = "English only (100% English) for instruction, materials, and examination";

interface ProgramData {
  slug: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  price: string;
  badge: string;
  category: string;
  categoryAr: string;
  issuingBody: string;
  issuingBodyAr: string;
  issuingBodyDetails: string;
  issuingBodyDetailsAr: string;
  studyFormat: string;
  studyFormatAr: string;
  specializations?: string[];
  specializationsAr?: string[];
  officialExam?: string;
  officialExamAr?: string;
  eligibility?: string;
  eligibilityAr?: string;
  fees: string;
  feesAr: string;
  includesHafiz: boolean;
  includesQualityGuarantee: boolean;
  includesFlexiblePayment: boolean;
  transparencyDisclaimer?: string;
  transparencyDisclaimerAr?: string;
  pdfBrochure: string;
  whatsappMessage: string;
  whatsappMessageAr: string;
  jsonLdCourse: object;
  jsonLdFaq: object;
}

interface Props {
  program: ProgramData;
  locale: Locale;
}

export function ProgramDetailClient({ program, locale }: Props) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const isArabic = locale === "ar";

  const [applicantType, setApplicantType] = useState<"" | "فرد" | "شركة">("");
  const [companyName, setCompanyName] = useState("");
  const [traineesCount, setTraineesCount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const isCompany = applicantType === "شركة";

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.body.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.body.style.colorScheme = theme;
    localStorage.setItem("theme", theme);
  }, [theme, locale, mounted]);

  const handleWhatsAppClick = () => {
    const text = isArabic ? program.whatsappMessageAr : program.whatsappMessage;
    window.open(`https://wa.me/201061286191?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handlePdfDownload = () => {
    window.open(program.pdfBrochure, "_blank");
  };

  const handleApplicantTypeChange = (value: string) => {
    const nextType = value === "فرد" || value === "شركة" ? value : "";
    setApplicantType(nextType);
    if (nextType !== "شركة") {
      setCompanyName("");
      setTraineesCount("");
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const form = e.currentTarget;
    const rawData = new FormData(form);

    const honey = String(rawData.get("_honey") || "").trim();
    if (honey) return;

    const fullNameAr = String(rawData.get("fullNameAr") || "").trim();
    const fullNameEn = String(rawData.get("fullNameEn") || "").trim();
    const phone = String(rawData.get("phone") || "").trim();
    const gender = String(rawData.get("gender") || "").trim();
    const email = String(rawData.get("email") || "").trim();
    const country = String(rawData.get("country") || "").trim();
    const specialty = String(rawData.get("specialty") || "").trim();
    const path = String(rawData.get("path") || "").trim();

    if (
      !applicantType ||
      !fullNameAr ||
      !fullNameEn ||
      !phone ||
      !gender ||
      !email ||
      !country ||
      !specialty ||
      !path
    ) {
      setErrorMsg(isArabic ? "من فضلك املأ جميع الحقول المطلوبة." : "Please fill in all required fields.");
      return;
    }

    if (isCompany && (!companyName.trim() || !traineesCount.trim())) {
      setErrorMsg(
        isArabic ? "من فضلك أدخل اسم الشركة وعدد المتدربين." : "Please enter the company name and number of trainees."
      );
      return;
    }

    const subject =
      String(rawData.get("_subject") || "").trim() ||
      `تسجيل جديد - ${program.titleAr} - ${program.titleAr}`;

    const bodyPayload: Record<string, string> = {
      course: String(rawData.get("course") || ""),
      certificate: String(rawData.get("certificate") || ""),
      plan: String(rawData.get("plan") || ""),
      applicantType,
      fullNameAr,
      fullNameEn,
      phone,
      gender,
      email,
      country,
      specialty,
      path,
      _replyto: email,
      _subject: subject,
    };

    if (isCompany) {
      bodyPayload.companyName = companyName.trim();
      bodyPayload.traineesCount = traineesCount.trim();
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(bodyPayload),
      });

      let data: { ok?: boolean; error?: string; errors?: Array<{ message?: string }> } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (res.ok) {
        form.reset();
        setApplicantType("");
        setCompanyName("");
        setTraineesCount("");
        setShowSuccess(true);

        window.setTimeout(() => {
          window.location.href = "/";
        }, 2500);
      } else {
        const apiError =
          data?.errors?.map((err) => err.message).filter(Boolean).join(" - ") || data?.error;
        setErrorMsg(
          apiError ||
            (isArabic
              ? "حصلت مشكلة أثناء الإرسال، حاول مرة أخرى."
              : "Something went wrong while sending. Please try again.")
        );
      }
    } catch {
      setErrorMsg(
        isArabic
          ? "تعذر الاتصال بالخادم، تأكد من اتصال الإنترنت."
          : "Could not connect to server. Please check your internet connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted) return null;

  const currentLocale = isArabic ? "ar" : "en";
  const t = {
    backToHome: isArabic ? "← العودة للصفحة الرئيسية" : "← Back to home",
    programDetails: isArabic ? "تفاصيل البرنامج" : "Program Details",
    category: isArabic ? "التصنيف" : "Category",
    issuingBody: isArabic ? "الجهة المانحة" : "Awarding Body",
    studyFormat: isArabic ? "شكل الدراسة" : "Study Format",
    specializations: isArabic ? "التخصصات" : "Specializations",
    officialExam: isArabic ? "الاختبار الرسمي" : "Official Exam",
    eligibility: isArabic ? "شروط القبول" : "Eligibility",
    fees: isArabic ? "الرسوم" : "Fees",
    whatYouGet: isArabic ? "ما ستحصل عليه" : "What You Get",
    qualityGuarantee: isArabic ? "ضمان الجودة" : "Quality Guarantee",
    hafizSupport: isArabic ? "دعم هدف" : "HRDF Support",
    flexiblePayment: isArabic ? "سداد مرن" : "Flexible Payment",
    transparencyNotice: isArabic ? "تنبيه هام" : "Important Notice",
    bookViaWhatsApp: isArabic ? "احجز مقعدك عبر واتساب" : "Book Your Seat via WhatsApp",
    downloadBrochure: isArabic ? "تحميل البروشور التفصيلي PDF" : "Download Detailed Brochure PDF",
    registerNow: isArabic ? "سجل الآن" : "Register Now",
    priceFrom: isArabic ? "ابتداءً من" : "Starting from",
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)] px-4 py-16 text-[var(--color-text-primary)]">
      <style>{`
        .success-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
          z-index: 9999;
        }

        .success-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .success-card {
          background: #ffffff;
          padding: 32px 28px;
          border-radius: 16px;
          text-align: center;
          max-width: 360px;
          width: 90%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
          transform: scale(0.85);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .success-overlay.active .success-card {
          transform: scale(1);
        }

        .success-card h3 {
          margin: 16px 0 8px;
          font-size: 20px;
          color: #111827;
        }

        .success-card p {
          margin: 0;
          font-size: 14px;
          color: #6b7280;
        }

        .checkmark-wrapper {
          width: 72px;
          height: 72px;
          margin: 0 auto;
        }

        .checkmark {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          display: block;
          stroke-width: 3.5;
          stroke: #22c55e;
          stroke-miterlimit: 10;
        }

        .checkmark-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke: #22c55e;
        }

        .checkmark-check {
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke: #22c55e;
        }

        .success-overlay.active .checkmark-circle {
          animation: strokeCircle 0.55s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }

        .success-overlay.active .checkmark-check {
          animation: strokeCheck 0.35s cubic-bezier(0.65, 0, 0.45, 1) 0.45s forwards;
        }

        .success-overlay.active .checkmark {
          animation: pulseScale 0.35s ease-in-out 0.75s both;
        }

        @keyframes strokeCircle {
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes strokeCheck {
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes pulseScale {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
      `}</style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(program.jsonLdCourse) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(program.jsonLdFaq) }}
      />
      <div className="mx-auto max-w-6xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-[var(--color-primary)]/20 px-4 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
        >
          {t.backToHome}
        </Link>

        <article className="rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-6 md:p-10 shadow-xl">
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                {isArabic ? program.categoryAr : program.category}
              </span>
              <span className="inline-flex items-center rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                {program.badge}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[var(--color-text-primary)]">
              {isArabic ? program.titleAr : program.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base md:text-lg leading-8 text-[var(--color-text-secondary)]">
              {isArabic ? program.descriptionAr : program.description}
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                  <Award className="h-5 w-5 text-[var(--color-primary)]" />
                  {t.issuingBody}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {isArabic ? program.issuingBodyAr : program.issuingBody}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {isArabic ? program.issuingBodyDetailsAr : program.issuingBodyDetails}
                </p>
              </section>

              <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                  <BookOpen className="h-5 w-5 text-[var(--color-primary)]" />
                  {t.studyFormat}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {isArabic ? program.studyFormatAr : program.studyFormat}
                </p>
                {program.specializations && program.specializations.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {t.specializations}
                    </h3>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {program.specializations.map((spec, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                          <Check className="h-4 w-4 text-[var(--color-primary)] flex-shrink-0" />
                          <span>{isArabic ? program.specializationsAr?.[i] || spec : spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {program.officialExam && (
                <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                    <Shield className="h-5 w-5 text-[var(--color-primary)]" />
                    {t.officialExam}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {isArabic ? program.officialExamAr : program.officialExam}
                  </p>
                </section>
              )}

              {program.eligibility && (
                <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                    <Users className="h-5 w-5 text-[var(--color-primary)]" />
                    {t.eligibility}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                    {isArabic ? program.eligibilityAr : program.eligibility}
                  </p>
                </section>
              )}

              <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                  <Globe className="h-5 w-5 text-[var(--color-primary)]" />
                  {t.fees}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {isArabic ? program.feesAr : program.fees}
                </p>
              </section>
            </div>

            <div className="space-y-6">
              <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-primary)]/5 p-5">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--color-text-primary)]">
                  <Star className="h-5 w-5 text-[var(--color-primary)]" />
                  {t.whatYouGet}
                </h2>
                <ul className="mt-4 space-y-3">
                  {program.includesQualityGuarantee && (
                    <li className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-6 text-[var(--color-text-secondary)]">
                        {isArabic ? QUALITY_GUARANTEE_AR : QUALITY_GUARANTEE_EN}
                      </span>
                    </li>
                  )}
                  {program.includesHafiz && (
                    <li className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-6 text-[var(--color-text-secondary)]">
                        {isArabic ? HAFIZ_CLAUSE_AR : HAFIZ_CLAUSE_EN}
                      </span>
                    </li>
                  )}
                  {program.includesFlexiblePayment && (
                    <li className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[var(--color-primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-6 text-[var(--color-text-secondary)]">
                        {isArabic ? FLEXIBLE_PAYMENT_AR : FLEXIBLE_PAYMENT_EN}
                      </span>
                    </li>
                  )}
                  {program.transparencyDisclaimer && (
                    <li className="flex items-start gap-3 border-t border-[var(--color-primary)]/10 pt-3">
                      <Shield className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-6 text-amber-700 dark:text-amber-300 font-medium">
                        {isArabic ? program.transparencyDisclaimerAr : program.transparencyDisclaimer}
                      </span>
                    </li>
                  )}
                </ul>
              </section>

              <section className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppClick}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-bold text-white shadow-lg shadow-green-600/30 transition hover:bg-green-700 hover:opacity-90"
                  >
                    <MessageSquare className="h-5 w-5" />
                    {t.bookViaWhatsApp}
                  </button>
                  <button
                    type="button"
                    onClick={handlePdfDownload}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-5 py-3 font-bold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/10"
                  >
                    <Download className="h-5 w-5" />
                    {t.downloadBrochure}
                  </button>
                </div>
                <p className="mt-3 text-center text-xs text-[var(--color-text-secondary)]">
                  {isArabic
                    ? "بالضغط على واتساب سيتم فتح المحادثة مع رسالة جاهزة باسم البرنامج"
                    : "Clicking WhatsApp opens chat with prefilled message containing program name"}
                </p>
              </section>
            </div>
          </div>

          {program.transparencyDisclaimer && (
            <div className="mt-8 rounded-2xl border border-amber-200/50 bg-amber-50/50 dark:bg-amber-900/20 p-5">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-800 dark:text-amber-200">
                    {t.transparencyNotice}
                  </h3>
                  <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                    {isArabic ? program.transparencyDisclaimerAr : program.transparencyDisclaimer}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[var(--color-text-secondary)]">
              {isArabic ? program.titleAr : program.title} •{" "}
              {isArabic ? program.titleAr : program.title}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowForm(true);
                window.setTimeout(() => {
                  document.getElementById("enrollmentForm")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 50);
              }}
              className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[var(--color-primary)]/25 transition hover:opacity-90"
            >
              {isArabic ? "قدم الأن" : "Apply now"}
            </button>
          </div>
        </article>

        {showForm && (
          <div className="mt-6 rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-surface)] p-5 shadow-lg" id="enrollmentForm">
            <h2 className="mb-5 text-2xl font-bold text-[var(--color-text-primary)]">
              {isArabic ? "تسجيل الآن" : "Register now"}
            </h2>

            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              <input type="hidden" name="course" value={program.titleAr} />
              <input type="hidden" name="certificate" value={program.titleAr} />
              <input type="hidden" name="plan" value={isArabic ? "فرد / لايف أونلاين" : "Individual / Live Online"} />
              <input
                type="hidden"
                name="_subject"
                value={`تسجيل جديد - ${program.titleAr} - ${program.titleAr}`}
              />
              <input
                type="text"
                name="_honey"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "نوع المتقدم" : "Applicant type"}
                </label>
                <select
                  name="applicantType"
                  value={applicantType}
                  onChange={(e) => handleApplicantTypeChange(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">
                    {isArabic ? "اختر (فرد أو شركة)" : "Select (Individual or Company)"}
                  </option>
                  <option value="فرد">{isArabic ? "فرد" : "Individual"}</option>
                  <option value="شركة">{isArabic ? "شركة" : "Company"}</option>
                </select>
              </div>

              {isCompany && (
                <div className="grid gap-4 rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-background)]/70 p-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                      {isArabic ? "اسم الشركة" : "Company name"}
                    </label>
                    <input
                      name="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required={isCompany}
                      className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                      placeholder={isArabic ? "اكتب اسم الشركة" : "Enter company name"}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                      {isArabic ? "عدد المتدربين" : "Number of trainees"}
                    </label>
                    <input
                      name="traineesCount"
                      type="number"
                      min={1}
                      value={traineesCount}
                      onChange={(e) => setTraineesCount(e.target.value)}
                      required={isCompany}
                      className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                      placeholder={isArabic ? "مثال: 10" : "e.g. 10"}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الاسم بالعربية" : "Name in Arabic"}
                </label>
                <input
                  name="fullNameAr"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder={isArabic ? "مثل: محمد علي" : "e.g. Mohammed Ali"}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الاسم بالإنجليزية" : "Name in English"}
                </label>
                <input
                  name="fullNameEn"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder={isArabic ? "مثل: Mohammed Ali" : "e.g. Mohammed Ali"}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "رقم الهاتف (واتساب)" : "Phone number (WhatsApp)"}
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder="+966 5xxxxxxxx"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "النوع" : "Gender"}
                </label>
                <select
                  name="gender"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر النوع" : "Select gender"}</option>
                  <option value="ذكر">{isArabic ? "ذكر" : "Male"}</option>
                  <option value="أنثى">{isArabic ? "أنثى" : "Female"}</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "البريد الإلكتروني" : "Email"}
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "الدولة" : "Country"}
                </label>
                <select
                  name="country"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر الدولة" : "Select country"}</option>
                  {arabicCountries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "التخصص" : "Specialty"}
                </label>
                <select
                  name="specialty"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر التخصص" : "Select specialty"}</option>
                  {specialties.map((specialty) => (
                    <option key={specialty} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[var(--color-text-secondary)]">
                  {isArabic ? "المسار التدريبي" : "Training path"}
                </label>
                <select
                  name="path"
                  required
                  className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-3 py-2 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
                >
                  <option value="">{isArabic ? "اختر المسار" : "Select path"}</option>
                  <option value="الماجستير المهني">
                    {isArabic ? "الماجستير المهني" : "Professional master"}
                  </option>
                  <option value="الدكتوراه المهنية">
                    {isArabic ? "الدكتوراه المهنية" : "Professional doctorate"}
                  </option>
                  <option value="تأهيل لشهادات احترافية">
                    {isArabic ? "تأهيل لشهادات احترافية" : "Certification preparation"}
                  </option>
                  <option value="دورات">
                    {isArabic ? "دورات" : "Courses"}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 font-bold text-white shadow-lg shadow-[var(--color-primary)]/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting
                  ? isArabic
                    ? "جاري الإرسال..."
                    : "Submitting..."
                  : isArabic
                  ? "إرسال التسجيل"
                  : "Submit registration"}
              </button>

              {errorMsg && (
                <div
                  style={{
                    color: "#991b1b",
                    background: "#fee2e2",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    marginTop: "10px",
                    fontSize: "14px",
                  }}
                  role="alert"
                >
                  {errorMsg}
                </div>
              )}
            </form>
          </div>
        )}

        <div
          id="successModal"
          className={`success-overlay ${showSuccess ? "active" : ""}`}
          aria-live="polite"
        >
          <div className="success-card" dir={isArabic ? "rtl" : "ltr"}>
            <div className="checkmark-wrapper">
              <svg className="checkmark" viewBox="0 0 52 52">
                <circle className="checkmark-circle" cx="26" cy="26" r="24" fill="none" />
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>
            <h3>{isArabic ? "تم الإرسال بنجاح!" : "Sent Successfully!"}</h3>
            <p>
              {isArabic
                ? "شكرًا لتواصلك معنا، جاري تحويلك للصفحة الرئيسية..."
                : "Thank you for reaching out, redirecting you to the home page..."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}