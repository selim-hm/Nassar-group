"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialsGrid from "./TestimonialsGrid";
import { translations, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

const Testimonials = ({ locale }: Props) => {
  const t = translations[locale];
  const testimonialItems = [
    {
      id: "1",
      name: t.testimonials.items[0].name,
      message: t.testimonials.items[0].message,
      rating: 5,
    },
    {
      id: "2",
      name: t.testimonials.items[1].name,
      message: t.testimonials.items[1].message,
      rating: 5,
    },
    {
      id: "3",
      name: t.testimonials.items[2].name,
      message: t.testimonials.items[2].message,
      rating: 5,
    },
    {
      id: "4",
      name: t.testimonials.items[3].name,
      message: t.testimonials.items[3].message,
      rating: 5,
    },
    {
      id: "5",
      name: t.testimonials.items[4].name,
      message: t.testimonials.items[4].message,
      rating: 5,
    },
  ];

  return (
    <section
      className="w-full py-20 bg-[var(--color-background)]"
      aria-labelledby="testimonials"
      id="testimonials"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)]">
            {t.testimonials.heading}
          </h2>
          <p className="mt-2 max-w-xl text-[var(--color-text-secondary)]">
            {t.testimonials.subheading}
          </p>
        </div>

        <TestimonialsGrid items={testimonialItems} />
      </div>
    </section>
  );
};

export default Testimonials;