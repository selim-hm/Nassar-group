import { FC } from "react";
import { heroData } from "@/content/heroData";
import { Phone, MessageCircle } from "lucide-react";
import { translations, type Locale } from "@/lib/i18n";
import { TypingText } from "./TypingText";

type Props = {
  locale: Locale;
};

const Hero: FC<Props> = ({ locale }) => {
  const isArabic = locale === "ar";
  const t = translations[locale];

  return (
    <section
      id="home"
      dir={isArabic ? "rtl" : "ltr"}
      aria-label="Hero Section"
      style={{ backgroundImage: `url('/bg/bg3.png')` }}
      className="relative w-full bg-cover bg-bottom-right bg-no-repeat"
    >
      <div className="bg-[var(--color-background)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 lg:min-h-screen lg:overflow-hidden flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
            <div
              className={`space-y-6 sm:space-y-8 ${isArabic ? "pt-16 lg:pt-20" : "pt-28 lg:pt-36"} lg:pb-10 ${isArabic ? "text-right" : "text-left"}`}
            >
              <h1 className={`font-bold leading-[1.15] text-[var(--color-text-primary)] ${isArabic ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-thuluth" : "text-xl sm:text-2xl md:text-3xl lg:text-4xl font-english font-medium"}`}>
                <TypingText key={locale} text={t.hero.heading} speed={40} delay={0} />
              </h1>

              <p className={`text-[var(--color-text-primary)]/85 leading-[1.7] max-w-xl ${isArabic ? "text-sm sm:text-base md:text-lg lg:text-xl font-arabic" : "text-xs sm:text-sm md:text-base lg:text-lg font-english font-normal"}`}>
                {t.hero.subheading}
              </p>

              <div
                className={
                  isArabic
                    ? "flex flex-col items-end gap-3 pt-4 sm:flex-row-reverse sm:justify-end"
                    : "flex flex-col sm:flex-row gap-4 pt-6"
                }
              >
                <a
                  href="tel:01061286191"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold shadow-lg shadow-[var(--color-primary)]/30 transition-all duration-300 hover:bg-[var(--color-primary)]/90"
                >
                  <Phone className="w-5 h-5" />
                  {t.cta.primaryAction}
                </a>

                <a
                  href="https://wa.me/201061286191"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold transition-all duration-300 hover:bg-[var(--color-primary)]/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.cta.secondaryAction}
                </a>
              </div>
            </div>

            <div className="relative flex justify-center items-center -mt-8 lg:-mt-12">
              <img
                src={heroData.image.src}
                alt={heroData.image.alt}
                className="h-[65vh] sm:h-[80vh] md:h-[90vh] lg:h-[95vh] w-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.18)]"
              />
              <div
                className="absolute bottom-[-8%] left-0 right-0 h-[22%] bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#07111D] dark:via-[#07111D]/80 dark:to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
