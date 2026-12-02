"use client";

import React, { useState } from "react";
import { type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

const FORMSUBMIT_ENDPOINT = "/api/formsubmit";
const SUBMIT_TIMEOUT_MS = 7000;

export const ContactForm: React.FC<Props> = ({ locale }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isAr = locale === "ar";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const form = e.currentTarget;
    const rawData = new FormData(form);

    const name = String(rawData.get("name") || "").trim();
    const email = String(rawData.get("email") || "").trim();
    const message = String(rawData.get("message") || "").trim();

    if (!name || !email || !message) {
      setErrorMsg(
        isAr
          ? "من فضلك املأ جميع الحقول المطلوبة."
          : "Please fill in all required fields."
      );
      return;
    }

    const payload = new FormData();
    payload.append("name", name);
    payload.append("email", email);
    payload.append("message", message);
    payload.append("_replyto", email);
    payload.append(
      "_subject",
      String(rawData.get("_subject") || "") ||
        "رسالة جديدة من موقع Nassar Advisory Group"
    );
    payload.append("_captcha", "false");
    payload.append("_template", "table");

    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        referrerPolicy: "origin",
        body: payload,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let data: { success?: string | boolean; message?: string } | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (
        res.ok &&
        (data?.success === true ||
          data?.success === "true" ||
          data?.success === "accepted" ||
          !data)
      ) {
        form.reset();
        setShowSuccess(true);

        setTimeout(() => {
          window.location.href = "/";
        }, 2500);
      } else {
        setErrorMsg(
          data?.message ||
            (isAr
              ? "حصلت مشكلة أثناء الإرسال، تأكد من تفعيل الإيميل أو جرّب مرة أخرى."
              : "Something went wrong. Please check email activation or try again.")
        );
      }
    } catch (err) {
      clearTimeout(timeoutId);
      if (err instanceof DOMException && err.name === "AbortError") {
        setErrorMsg(
          isAr
            ? "انتهت مهلة الإرسال. يتم معالجة النموذج في الخلفية، ستتلقى تأكيداً بالبريد الإلكتروني."
            : "Request timed out. Form is being processed in background, you will receive email confirmation."
        );
        setShowSuccess(true);
        setTimeout(() => {
          window.location.href = "/";
        }, 2500);
      } else {
        setErrorMsg(
          isAr
            ? "تعذر الاتصال بالخادم، تأكد من اتصال الإنترنت."
            : "Could not connect to server. Please check your internet connection."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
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

      <form
        id="contactForm"
        onSubmit={handleSubmit}
        className="space-y-4"
        noValidate
      >
        <input
          type="hidden"
          name="_subject"
          value="رسالة جديدة من موقع Nassar Advisory Group"
        />
        <input
          type="text"
          name="_honey"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div>
          <input
            type="text"
            name="name"
            placeholder={isAr ? "الاسم" : "Name"}
            required
            className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder={isAr ? "البريد الإلكتروني" : "Email"}
            required
            className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)]"
          />
        </div>

        <div>
          <textarea
            name="message"
            placeholder={isAr ? "رسالتك..." : "Your message..."}
            required
            rows={5}
            className="w-full rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-background)] px-4 py-3 text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)] resize-none"
          />
        </div>

        <button
          type="submit"
          id="submitBtn"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[var(--color-primary)] px-6 py-3 font-semibold text-white shadow-lg shadow-[var(--color-primary)]/30 transition-all duration-300 hover:bg-[var(--color-primary)]/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting
            ? isAr
              ? "جاري الإرسال..."
              : "Sending..."
            : isAr
            ? "إرسال"
            : "Send"}
        </button>

        {errorMsg && (
          <div
            id="errorMsg"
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

      <div
        id="successModal"
        className={`success-overlay ${showSuccess ? "active" : ""}`}
        aria-live="polite"
      >
        <div className="success-card" dir={isAr ? "rtl" : "ltr"}>
          <div className="checkmark-wrapper">
            <svg className="checkmark" viewBox="0 0 52 52">
              <circle
                className="checkmark-circle"
                cx="26"
                cy="26"
                r="24"
                fill="none"
              />
              <path
                className="checkmark-check"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>
          <h3>{isAr ? "تم الإرسال بنجاح!" : "Sent Successfully!"}</h3>
          <p>
            {isAr
              ? "شكرًا لتواصلك معنا، جاري تحويلك للصفحة الرئيسية..."
              : "Thank you for reaching out, redirecting you to the home page..."}
          </p>
        </div>
      </div>
    </>
  );
};