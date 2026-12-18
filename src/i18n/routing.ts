import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({
  locales: ["pt", "es", "en", "qu"],
  defaultLocale: "pt",
  localePrefix: "always"
});
