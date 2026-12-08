"use client";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="جاري التحميل"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#071122] select-none"
    >
      {/* إضاءة خلفية ناعمة مستوحاة من أسلوب نتفلكس */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-[110px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(217,180,90,0.45) 0%, rgba(11,29,58,0.1) 70%)",
          animation: "nfxGlow 2.4s cubic-bezier(0.77, 0, 0.2, 0.99) infinite alternate",
        }}
      />

      {/* حاوية حرف N المطابقة للوجو */}
      <div className="nfx-stage relative h-[156px] w-[124px] sm:h-[184px] sm:w-[146px]">
        {/* العمود الأيسر الكحلي */}
        <span
          className="nfx-left-bar absolute bottom-0 left-0 h-[126px] w-[30px] sm:h-[148px] sm:w-[36px] bg-[#0F274C]"
          style={{
            clipPath: "polygon(0 18%, 100% 0%, 100% 100%, 0 100%)",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.45)",
            animation: "nfxLeftBar 1.6s cubic-bezier(0.77, 0, 0.2, 0.99) infinite alternate",
          }}
        />

        {/* الشريط القطري الذهبي الرابط */}
        <span
          className="nfx-diagonal absolute top-[18px] left-[28px] sm:top-[21px] sm:left-[33px] h-[30px] w-[112px] sm:h-[36px] sm:w-[132px] origin-top-left bg-[#D9B45A]"
          style={{
            transform: "rotate(49.5deg)",
            boxShadow: "0 10px 24px rgba(217, 180, 90, 0.22)",
            animation: "nfxDiagonal 1.6s cubic-bezier(0.77, 0, 0.2, 0.99) infinite alternate",
          }}
        />

        {/* العمود الأيمن الكحلي الأطول */}
        <span
          className="nfx-right-bar absolute bottom-0 right-0 h-[154px] w-[30px] sm:h-[182px] sm:w-[36px] bg-[#0F274C]"
          style={{
            clipPath: "polygon(0 16%, 100% 0%, 100% 100%, 0 100%)",
            boxShadow: "0 14px 32px rgba(0, 0, 0, 0.55)",
            animation: "nfxRightBar 1.6s cubic-bezier(0.77, 0, 0.2, 0.99) infinite alternate",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes nfxLeftBar {
          0% {
            transform: scaleY(0.15) translateY(18px);
            opacity: 0.35;
          }
          45% {
            transform: scaleY(1) translateY(0);
            opacity: 1;
          }
          100% {
            transform: scale(1.04);
            opacity: 1;
          }
        }

        @keyframes nfxDiagonal {
          0% {
            transform: rotate(49.5deg) scaleX(0);
            opacity: 0.2;
          }
          35% {
            transform: rotate(49.5deg) scaleX(0);
            opacity: 0.8;
          }
          75% {
            transform: rotate(49.5deg) scaleX(1);
            opacity: 1;
          }
          100% {
            transform: rotate(49.5deg) scale(1.03);
            opacity: 1;
          }
        }

        @keyframes nfxRightBar {
          0% {
            transform: scaleY(0.15) translateY(20px);
            opacity: 0.35;
          }
          55% {
            transform: scaleY(0.35) translateY(14px);
            opacity: 0.6;
          }
          90%,
          100% {
            transform: scaleY(1) translateY(0) scaleX(1.04);
            opacity: 1;
          }
        }

        @keyframes nfxGlow {
          0% {
            transform: scale(0.85);
            opacity: 0.2;
          }
          100% {
            transform: scale(1.25);
            opacity: 0.45;
          }
        }
      `}</style>
    </div>
  );
}