"use client";

import { useEffect, useState } from "react";

export default function NetflixPreloader() {
  const [stage, setStage] = useState<"loading" | "revealing" | "done">(
    "loading"
  );

  useEffect(() => {
    let minTimer: ReturnType<typeof setTimeout>;
    let fallbackTimer: ReturnType<typeof setTimeout>;
    let doneTimer: ReturnType<typeof setTimeout>;
    let started = false;

    const lockScroll = () => {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    };

    const unlockScroll = () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };

    document.documentElement.setAttribute("data-preloader-state", "loading");
    lockScroll();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    const triggerReveal = () => {
      if (started) return;
      started = true;

      // يظهر تكوّن اللوجو لمدة 1.15 ثانية ثم يبدأ زووم نيتفلكس نحو الكاميرا
      minTimer = setTimeout(() => {
        setStage("revealing");
        document.documentElement.setAttribute(
          "data-preloader-state",
          "revealing"
        );

        // مدة حركة الزووم والتلاشي 850ms
        doneTimer = setTimeout(() => {
          setStage("done");
          document.documentElement.setAttribute(
            "data-preloader-state",
            "done"
          );
          unlockScroll();
        }, 850);
      }, 1150);
    };

    if (document.readyState === "complete") {
      triggerReveal();
    } else {
      window.addEventListener("load", triggerReveal, { once: true });
      fallbackTimer = setTimeout(triggerReveal, 4000);
    }

    return () => {
      window.removeEventListener("load", triggerReveal);
      clearTimeout(minTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(doneTimer);
      unlockScroll();
    };
  }, []);

  if (stage === "done") return null;

  const isRevealing = stage === "revealing";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل الموقع"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "#060B14",
        userSelect: "none",
        pointerEvents: isRevealing ? "none" : "auto",
        animation: isRevealing
          ? "netflixScreenFade 0.85s cubic-bezier(0.7, 0, 0.84, 0) forwards"
          : "none",
      }}
    >
      {/* إضاءة خلفية سينمائية */}
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,180,90,0.35) 0%, rgba(15,39,76,0.2) 65%, transparent 100%)",
          animation: isRevealing
            ? "netflixGlowZoom 0.85s cubic-bezier(0.7, 0, 0.84, 0) forwards"
            : "none",
        }}
      />

      {/* اللوجو الهندسي N: تكوّن أولاً ثم زووم قوي للكاميرا وتلاشي */}
      <div
        className="w-[155px] sm:w-[185px] md:w-[205px]"
        style={{
          transformOrigin: "center center",
          willChange: "transform, opacity",
          animation: isRevealing
            ? "netflixCameraZoom 0.85s cubic-bezier(0.7, 0, 0.84, 0) forwards"
            : "none",
        }}
      >
        <svg
          viewBox="0 0 360 400"
          className="h-auto w-full overflow-visible drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
          aria-hidden="true"
        >
          <polygon
            points="12,118 98,74 98,392 12,392"
            fill="#0F274C"
            style={{
              transformBox: "fill-box",
              transformOrigin: "bottom center",
              animation:
                "nfxLeftIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
            }}
          />

          <polygon
            points="98,74 262,392 178,392 98,236"
            fill="#D9B45A"
            style={{
              transformBox: "fill-box",
              transformOrigin: "top left",
              animation:
                "nfxDiagIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both",
            }}
          />

          <polygon
            points="262,48 348,4 348,392 262,392"
            fill="#0F274C"
            style={{
              transformBox: "fill-box",
              transformOrigin: "bottom center",
              animation:
                "nfxRightIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both",
            }}
          />
        </svg>
      </div>

      <style jsx>{`
        @keyframes nfxLeftIn {
          0% {
            transform: scaleY(0);
            opacity: 0;
          }
          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @keyframes nfxDiagIn {
          0% {
            transform: scale(0.15);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes nfxRightIn {
          0% {
            transform: scaleY(0);
            opacity: 0;
          }
          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @keyframes netflixCameraZoom {
          0% {
            transform: scale(1) translateZ(0);
            opacity: 1;
          }
          65% {
            opacity: 0.9;
          }
          100% {
            transform: scale(26) translateZ(0);
            opacity: 0;
          }
        }

        @keyframes netflixGlowZoom {
          0% {
            transform: scale(1);
            opacity: 0.35;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }

        @keyframes netflixScreenFade {
          0% {
            opacity: 1;
          }
          55% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}