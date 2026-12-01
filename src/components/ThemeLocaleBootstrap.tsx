"use client";

import { useEffect } from "react";

type Locale = "en" | "ar";
type ThemeMode = "light" | "dark";

export default function ThemeLocaleBootstrap() {
  useEffect(() => {
    const savedLocale = localStorage.getItem("locale");
    const savedTheme = localStorage.getItem("theme");

    const locale: Locale =
      savedLocale === "ar" || savedLocale === "en" ? savedLocale : "ar";

    const theme: ThemeMode =
      savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";

    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.body.dir = locale === "ar" ? "rtl" : "ltr";
    document.body.style.colorScheme = theme;

    window.localStorage.setItem("locale", locale);
    window.localStorage.setItem("theme", theme);
  }, []);

  return null;
}
