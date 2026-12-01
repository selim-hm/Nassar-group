import { Phone, MessageCircle } from "lucide-react";
import { translations, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

const Cta = ({ locale }: Props) => {
  const t = translations[locale];

  return (
    <section
      style={{ backgroundImage: `url('/bg/bg1.jpg')` }}
      className="relative bg-cover bg-center bg-no-repeat min-h-[600px] md:min-h-[700px]"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#1f3c55] via-[#1f3c55]/70 to-[#1f3c55]/40" />
      <div className="relative min-h-full flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl mx-auto text-center mt-32 md:mt-48">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f0fdfa]">
            {t.ctaSection.heading}
          </h2>

          <p className="mt-4 text-lg text-[#ffe27d]">
            {t.ctaSection.subheading}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:01061286191"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold bg-[#fbbf24] text-black hover:opacity-90 transition"
            >
              <Phone className="w-5 h-5" />
              {t.cta.primaryAction}
            </a>

            <a
              href="https://wa.me/201061286191"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border-2 border-[#fbbf24] text-[#fbbf24] hover:bg-[#fbbf24] hover:text-black transition"
            >
              <MessageCircle className="w-5 h-5" />
              {t.cta.secondaryAction}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
