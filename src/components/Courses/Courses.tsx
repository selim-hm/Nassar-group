"use client";

import { FC, useCallback, useState } from "react";
import { BookOpen, MessageSquare, Filter } from "lucide-react";
import { programsCategories, ProgramCard } from "@/content/programsData";
import { translations, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

const Courses: FC<Props> = ({ locale }) => {
  const t = translations[locale];
  const isArabic = locale === "ar";
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const allPrograms = programsCategories.flatMap((cat) => cat.programs);
  const categories = ["all", ...programsCategories.map((cat) => cat.id)];

  const filteredPrograms = activeFilter === "all"
    ? allPrograms
    : allPrograms.filter((p) => {
        const cat = programsCategories.find((c) => c.programs.some((prog) => prog.slug === p.slug));
        return cat?.id === activeFilter;
      });

  const handleWhatsAppClick = useCallback((programTitle: string) => {
    const text = isArabic
      ? `أريد حجز مقعد في ${programTitle}`
      : `I want to book a seat in ${programTitle}`;
    window.open(`https://wa.me/201061286191?text=${encodeURIComponent(text)}`, "_blank");
  }, [isArabic]);

  const handlePdfDownload = useCallback((pdfUrl: string) => {
    window.open(pdfUrl, "_blank");
  }, []);

  const getCategoryLabel = (id: string) => {
    if (id === "all") return isArabic ? "الكل" : "All";
    const cat = programsCategories.find((c) => c.id === id);
    return cat ? (isArabic ? cat.nameAr : cat.name) : id;
  };

  return (
    <section
      id="courses"
      className="w-full py-20 bg-[var(--color-background)]"
      aria-labelledby="courses"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)]">
            {t.courses.heading}
          </h2>
          {t.courses.subheading && (
            <p className="mt-3 text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              {t.courses.subheading}
            </p>
          )}
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((catId) => (
            <button
              key={catId}
              type="button"
              onClick={() => setActiveFilter(catId)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                activeFilter === catId
                  ? "bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/30"
                  : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-primary)]/10 hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
              }`}
            >
              {catId !== "all" && <Filter className="h-4 w-4" />}
              {getCategoryLabel(catId)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPrograms.map((program: ProgramCard) => {
            const title = locale === "ar" ? program.titleAr : program.title;
            const description = locale === "ar" ? program.descriptionAr : program.description;
            const price = locale === "ar" ? program.priceAr : program.price;

            const CardContent = (
              <>
                <div className="absolute top-0 right-0 h-full w-1 md:w-3 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full group-hover:bg-[var(--color-primary)]" />

                <div className="relative z-10 flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center transition-colors duration-500 group-hover:bg-white/20">
                    <BookOpen className="w-6 h-6 text-white transition-colors duration-500 group-hover:text-white" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg md:text-xl font-bold text-[var(--color-text-primary)] group-hover:text-white transition-colors">
                        {title}
                      </h3>
                      {program.isNew && (
                        <span className="inline-flex items-center rounded-full bg-[var(--color-accent)]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                          {isArabic ? "جديد" : "New"}
                        </span>
                      )}
                    </div>

                    <p className="text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)] group-hover:text-white transition-colors">
                      {description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-primary)] group-hover:text-white transition-colors">
                    {program.badge}
                  </span>
                  <span className="text-right text-xs font-semibold tracking-wide text-[var(--color-primary)] group-hover:text-white transition-colors">
                    {t.courses.availableNow}
                  </span>
                </div>

                <div className="relative mt-6 pt-4 border-t border-[var(--color-primary)]/10 space-y-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleWhatsAppClick(title);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold transition-all duration-300 hover:bg-[var(--color-primary)]/90 hover:shadow-lg hover:shadow-[var(--color-primary)]/30 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <MessageSquare className="w-4 h-4 transition-transform hover:translate-x-1" />
                    {t.ui.bookNow}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handlePdfDownload(program.pdfBrochure);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] text-[var(--color-primary)] text-sm font-semibold transition-all duration-300 hover:bg-[var(--color-primary)]/10"
                  >
                    <MessageSquare className="w-4 h-4" />
                    {t.ui.downloadBrochure}
                  </button>
                </div>
              </>
            );

            return (
              <div
                key={program.slug}
                className="group relative bg-[var(--color-surface)] rounded-2xl shadow-md border border-[var(--color-primary)]/10 p-6 md:p-7 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-xl"
                onClick={() => window.location.href = program.route}
              >
                {CardContent}
              </div>
            );
          })}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[var(--color-text-secondary)]">
              {isArabic ? "لا توجد برامج في هذا التصنيف" : "No programs in this category"}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;