"use client";

import TestimonialCard from "./TestimonialCard";
import { TestimonialItem } from "@/types/testimonial";

interface Props {
  items: TestimonialItem[];
}

const TestimonialsGrid = ({ items }: Props) => {
  // Duplicate items once for seamless loop (2x = 50% each)
  const clonedItems = [...items, ...items];

  return (
    <div className="testimonial-marquee-wrapper" dir="ltr">
      <div className="testimonial-marquee-track" data-testimonial-track>
        {clonedItems.map((item, index) => (
          <TestimonialCard
            key={`${item.id}-${index}`}
            data={item}
            data-testimonial-card
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialsGrid;