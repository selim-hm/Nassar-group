"use client";

import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  const [isRtl, setIsRtl] = useState(false);

  useEffect(() => {
    setIsRtl(document.documentElement.dir === "rtl" || document.documentElement.lang === "ar");
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? scrollTop / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, ratio)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      dir={isRtl ? "rtl" : "ltr"}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        className="absolute top-0 h-full bg-[var(--color-primary)] transition-[width] duration-150 ease-out"
        style={{
          insetInlineStart: 0,
          width: `${progress * 100}%`,
          boxShadow:
            "0 0 8px color-mix(in srgb, var(--color-primary) 60%, transparent)",
        }}
      />
    </div>
  );
}