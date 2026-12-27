import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // اللغات المدعومة
  locales: ['en', 'ar'],

  // اللغة الافتراضية
  defaultLocale: 'en',

  // إضافة البريفكس للغات غير الافتراضية فقط (en بدون /en، ar مع /ar)
  localePrefix: 'as-needed',

  // تعطيل التحويل التلقائي للغة حسب المتصفح لضمان فهرسة / للإنجليزية و /ar للعربية
  localeDetection: false,

  // كوكي لتذكر لغة المستخدم، مدة سنة
  localeCookie: {
    name: 'NEXT_LOCALE',
    maxAge: 60 * 60 * 24 * 365
  },

  // توليد روابط alternate تلقائياً للـ SEO
  alternateLinks: true
});
