import type { Locale } from "./config";

/**
 * Text for the client-side error boundary. Kept separate from the main dictionaries because
 * error.tsx is a Client Component and the dictionaries are server-only.
 * Record<Locale, …> makes TypeScript fail if a language is missing.
 */
export const errorMessages: Record<Locale, { title: string; text: string; retry: string; home: string; urgent: string }> = {
  en: {
    title: "Something went wrong",
    text: "This page could not be displayed. Your information has not been sent anywhere. You can try again or go to another page.",
    retry: "Try again",
    home: "Go to the homepage",
    urgent: "Need help now? Go to SOS Relief",
  },
  ar: {
    title: "حدث خطأ ما",
    text: "تعذّر عرض هذه الصفحة. لم تُرسل معلوماتك إلى أي مكان. يمكنك المحاولة مرة أخرى أو الانتقال إلى صفحة أخرى.",
    retry: "حاول مرة أخرى",
    home: "انتقل إلى الصفحة الرئيسية",
    urgent: "هل تحتاج إلى مساعدة الآن؟ انتقل إلى الدعم الفوري",
  },
};
