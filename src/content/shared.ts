// Chrome strings: brand, nav, footer, form, Theme Studio. The facts come
// from the crawled original (ai-memory/02-ORIGINAL-SITE.md).

import type { Localized } from "./types";

export const brand = {
  name: { fa: "استودیو حامی", en: "Studio Hami" } as Localized,
  latin: "STUDIOHAMI",
  tagline: "TECHNOLOGY MEETS CREATIVITY",
  copyright: { fa: "© 2026 استودیو حامی", en: "© 2026 Studio Hami" } as Localized,
};

export const nav = {
  skip: { fa: "رفتن به محتوای اصلی", en: "Skip to main content" } as Localized,
  services: { fa: "خدمات", en: "Services" } as Localized,
  projects: { fa: "نمونه‌کارها", en: "Projects" } as Localized,
  blog: { fa: "مجله و راهنما", en: "Journal" } as Localized,
  home: { fa: "خانه", en: "Home" } as Localized,
  cta: { fa: "ثبت درخواست پروژه", en: "Start a project" } as Localized,
  menu: { fa: "منو", en: "Menu" } as Localized,
  aria: { fa: "ناوبری اصلی", en: "Main navigation" } as Localized,
  breadcrumb: { fa: "مسیر صفحه", en: "Breadcrumb" } as Localized,
};

/** Document titles, as the original site names its pages. */
export const titles = {
  home: { fa: "استودیو حامی | طراحی سایت، نرم‌افزار و هوش مصنوعی", en: "Studio Hami | Websites, software and AI" },
  services: { fa: "خدمات طراحی سایت، نرم‌افزار و هوش مصنوعی | استودیو حامی", en: "Website, software and AI services | Studio Hami" },
  projects: { fa: "محصولات و نمونه‌کارها | استودیو حامی", en: "Products and projects | Studio Hami" },
  blog: { fa: "مجله و راهنمای دیجیتال | استودیو حامی", en: "Journal | Studio Hami" },
  privacy: { fa: "سیاست حفظ حریم خصوصی | استودیو حامی", en: "Privacy policy | Studio Hami" },
  notFound: { fa: "صفحه پیدا نشد | استودیو حامی", en: "Page not found | Studio Hami" },
} as const;

export const heroDeco = {
  strip: "WEB / SOFTWARE / AI / CONTENT",
  ai: "AI / DEVELOPMENT",
  scroll: { fa: "بیشتر درباره حامی", en: "More about Hami" } as Localized,
};

export const studio = {
  location: { fa: "یزد", en: "Yazd" } as Localized,
  address: {
    fa: "یزد، میدان نعل اسبی، جنب داروخانه حیدری",
    en: "Na'l Asbi Square, next to Heydari Pharmacy, Yazd",
  } as Localized,
  addressNote: {
    fa: "دفتر مرکزی یزد | همکاری با کسب‌وکارهای سراسر ایران",
    en: "Head office in Yazd | Working with businesses across Iran",
  } as Localized,
};

export const phones = [
  { tel: "+989136875687", display: "0913-687-5687" },
  { tel: "+989136832683", display: "0913-683-2683" },
  { tel: "+983538303103", display: "035-38303103" },
];

/** Messenger deep links are the standard ones for the first mobile number. */
export const messengers = {
  whatsapp: { label: { fa: "واتس‌اپ", en: "WhatsApp" } as Localized, href: "https://wa.me/989136875687" },
  telegram: { label: { fa: "تلگرام", en: "Telegram" } as Localized, href: "https://t.me/+989136875687" },
  eitaa: {
    fa: "ایتا: شماره را ابتدا در مخاطبین ذخیره کنید.",
    en: "Eitaa: save the number as a contact first.",
  } as Localized,
};

export const enamad = {
  label: { fa: "نماد اعتماد الکترونیکی", en: "eNamad trust seal" } as Localized,
  hint: {
    fa: "برای مشاهده و استعلام اطلاعات نماد کلیک کنید.",
    en: "Click to view and verify the seal's record.",
  } as Localized,
  href: "https://trustseal.enamad.ir/?id=8442487&Code=8442487",
};

export const footer = {
  title: { fa: "تماس با ما", en: "Contact" } as Localized,
  services: { fa: "خدمات", en: "Services" } as Localized,
  site: { fa: "سایت", en: "Site" } as Localized,
  contactPaths: { fa: "راه‌های ارتباطی و پیام‌رسان‌ها", en: "Contact channels" } as Localized,
  privacy: { fa: "حریم خصوصی", en: "Privacy" } as Localized,
  backToTop: { fa: "بازگشت به بالا", en: "Back to top" } as Localized,
  effects: { fa: "جلوه‌ها", en: "Effects" } as Localized,
  effectsHint: { fa: "صدا و حرکت پس‌زمینه", en: "Sounds and ambient motion" } as Localized,
};

export const themeStudio = {
  title: { fa: "استودیو تم", en: "Theme Studio" } as Localized,
  aria: { fa: "تنظیمات سراسری ظاهر، صدا و زبان", en: "Global appearance, sound and language settings" } as Localized,
  appearance: { fa: "پوسته", en: "Appearance" } as Localized,
  system: { fa: "سیستم", en: "System" } as Localized,
  light: { fa: "روشن", en: "Light" } as Localized,
  dark: { fa: "تیره", en: "Dark" } as Localized,
  accent: { fa: "رنگ تاکیدی", en: "Accent" } as Localized,
  glass: { fa: "شدت شیشه", en: "Glass intensity" } as Localized,
  subtle: { fa: "ظریف", en: "Subtle" } as Localized,
  standard: { fa: "استاندارد", en: "Standard" } as Localized,
  deep: { fa: "عمیق", en: "Deep" } as Localized,
  corners: { fa: "گوشه‌های نرم", en: "Squircle corners" } as Localized,
  volume: { fa: "بلندی صدا", en: "Volume" } as Localized,
  language: { fa: "زبان", en: "Language" } as Localized,
  testSound: { fa: "شنیدن یک نمونه", en: "Hear a sample" } as Localized,
  reset: { fa: "بازنشانی", en: "Reset" } as Localized,
};

export const form = {
  name: { fa: "نام", en: "Name" } as Localized,
  business: { fa: "نام کسب‌وکار", en: "Business name" } as Localized,
  optional: { fa: "اختیاری", en: "Optional" } as Localized,
  contactInfo: { fa: "شماره تماس یا ایمیل", en: "Phone or email" } as Localized,
  service: { fa: "نوع خدمت", en: "Service type" } as Localized,
  serviceOptions: [
    { value: "", label: { fa: "انتخاب کنید", en: "Choose" } },
    { value: "ai", label: { fa: "هوش مصنوعی", en: "AI" } },
    { value: "web", label: { fa: "وب و نرم‌افزار", en: "Web & software" } },
    { value: "content", label: { fa: "محتوا", en: "Content" } },
    { value: "consult", label: { fa: "مشاوره", en: "Consulting" } },
  ],
  message: { fa: "توضیح پروژه", en: "Project description" } as Localized,
  messagePh: {
    fa: "مسئله و هدفتان را در چند خط بنویسید.",
    en: "Describe your challenge and goal in a few lines.",
  } as Localized,
  consent: { fa: "با", en: "I agree to the" } as Localized,
  consentLink: { fa: "حریم خصوصی", en: "privacy policy" } as Localized,
  consentEnd: { fa: "موافقم.", en: "" } as Localized,
  submit: { fa: "ثبت درخواست", en: "Submit request" } as Localized,
  required: { fa: "این فیلد لازم است.", en: "This field is required." } as Localized,
  consentRequired: { fa: "برای ثبت درخواست، موافقت با حریم خصوصی لازم است.", en: "Consent is required to submit." } as Localized,
  note: {
    fa: "این نسخه بدون سرور است: هیچ داده‌ای ذخیره نمی‌شود. درخواست شما آماده می‌شود تا با واتس‌اپ بفرستید یا متن را کپی کنید.",
    en: "This build has no server: nothing is stored. Your request is prepared so you can send it on WhatsApp or copy the text.",
  } as Localized,
  reviewTitle: { fa: "درخواست شما آماده است", en: "Your request is ready" } as Localized,
  reviewDesc: {
    fa: "متن زیر را با واتس‌اپ بفرستید یا کپی کنید.",
    en: "Send the text below on WhatsApp or copy it.",
  } as Localized,
  sendWhatsapp: { fa: "ارسال با واتس‌اپ", en: "Send on WhatsApp" } as Localized,
  copy: { fa: "کپی متن", en: "Copy text" } as Localized,
  copied: { fa: "کپی شد", en: "Copied" } as Localized,
  back: { fa: "بازگشت", en: "Go back" } as Localized,
};

export const misc = {
  details: { fa: "جزئیات این خدمت", en: "About this service" } as Localized,
  read: { fa: "مطالعه راهنما", en: "Read the guide" } as Localized,
  allGuides: { fa: "همه راهنماها", en: "All guides" } as Localized,
  switchLanguage: { fa: "تغییر زبان به", en: "Switch language to" } as Localized,
  toLight: { fa: "تغییر به پوسته روشن", en: "Switch to the light appearance" } as Localized,
  toDark: { fa: "تغییر به پوسته تیره", en: "Switch to the dark appearance" } as Localized,
  openStudio: { fa: "استودیو تم", en: "Theme Studio" } as Localized,
  opensNew: { fa: "در پنجره جدید باز می‌شود", en: "Opens in a new window" } as Localized,
  notFoundTitle: { fa: "این صفحه روی نقشه نیست.", en: "This page is not on the map." } as Localized,
  notFoundText: {
    fa: "نشانی اشتباه است یا صفحه جابه‌جا شده. از خانه دوباره شروع کنید.",
    en: "The address is wrong or the page has moved. Start again from home.",
  } as Localized,
};

/** Window titles built from a page's own title. */
export function pageTitle(title: Localized): Localized {
  return { fa: `${title.fa} | ${brand.name.fa}`, en: `${title.en} | ${brand.name.en}` };
}

/** The status bar (rule R14). Technical labels stay short. */
export const diag = {
  open: { fa: "وضعیت سیستم", en: "System status" } as Localized,
  fps: { fa: "فریم بر ثانیه", en: "Frames per second" } as Localized,
  frame: { fa: "زمان فریم", en: "Frame time" } as Localized,
  longFrames: { fa: "فریم‌های کند", en: "Slow frames" } as Localized,
  quality: { fa: "کیفیت تصویر", en: "Visual quality" } as Localized,
  auto: { fa: "خودکار", en: "Auto" } as Localized,
  full: { fa: "کامل", en: "Full" } as Localized,
  lite: { fa: "سبک", en: "Lite" } as Localized,
  why: { fa: "دلیل", en: "Why" } as Localized,
  device: { fa: "دستگاه", en: "Device" } as Localized,
  memory: { fa: "حافظه", en: "Memory" } as Localized,
  cores: { fa: "هسته", en: "cores" } as Localized,
  network: { fa: "شبکه", en: "Network" } as Localized,
  screen: { fa: "صفحه", en: "Screen" } as Localized,
  glass: { fa: "سطوح شیشه‌ای", en: "Glass surfaces" } as Localized,
  errors: { fa: "خطاها", en: "Errors" } as Localized,
  noErrors: { fa: "هیچ خطایی ثبت نشده", en: "No errors recorded" } as Localized,
  clear: { fa: "پاک کردن", en: "Clear" } as Localized,
  copyReport: { fa: "کپی گزارش", en: "Copy report" } as Localized,
  copied: { fa: "گزارش کپی شد", en: "Report copied" } as Localized,
  close: { fa: "بستن", en: "Close" } as Localized,
  unknown: { fa: "نامشخص", en: "unknown" } as Localized,
  off: { fa: "خاموش", en: "off" } as Localized,
  qualityHint: {
    fa: "«سبک» شکل و لبه‌ی روشن شیشه را نگه می‌دارد و فقط انحنای سنگین را خاموش می‌کند. «خودکار» با دیدن کندی، خودش سبک می‌شود.",
    en: "“Lite” keeps the shape and the lit rim of the glass and only turns off the heavy bending. “Auto” switches to it by itself when it sees the frame rate drop.",
  } as Localized,
};


export const quality = {
  title: { fa: "کیفیت تصویر", en: "Visual quality" } as Localized,
  auto: { fa: "خودکار", en: "Auto" } as Localized,
  full: { fa: "کامل", en: "Full" } as Localized,
  lite: { fa: "سبک", en: "Lite" } as Localized,
  statusBar: { fa: "نوار وضعیت", en: "Status bar" } as Localized,
};
