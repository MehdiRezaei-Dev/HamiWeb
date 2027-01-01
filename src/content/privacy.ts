// Privacy page content — faithful to the crawled original.
// The rebuilt site is local-only: no data leaves the browser, and the
// form hands off to WhatsApp/clipboard instead of a backend.

import type { Localized } from "./types";

export const privacy = {
  title: { fa: "سیاست حفظ حریم خصوصی", en: "Privacy policy" } as Localized,
  intro: {
    fa: "این صفحه توضیح می‌دهد داده‌های فرم همکاری روی سایت استودیو حامی چگونه پردازش می‌شود. اطلاعات تماس و نشانی در همین صفحه آمده است و پیش از انتشار عمومی، اطلاعات هویتی و الزامات قانونی باید تکمیل و بازبینی شود.",
    en: "This page explains how collaboration-form data is processed on the Studio Hami site. Contact info and address appear below; before public launch, identity details and legal requirements must be completed and reviewed.",
  },
  sections: [
    {
      h: { fa: "چه اطلاعاتی جمع‌آوری می‌کنیم؟", en: "What data do we collect?" },
      p: {
        fa: "نام، نام کسب‌وکار (اختیاری)، ایمیل یا شماره تماس، نوع خدمت، توضیح پروژه و زمان ثبت رضایت برای تماس. برای محدودسازی درخواست‌ها و جلوگیری از سوءاستفاده، یک شناسه ناخوانا از روی IP به‌صورت موقت ثبت می‌شود.",
        en: "Name, business name (optional), email or phone, service type, project description and the timestamp of consent to be contacted. A non-readable identifier derived from the IP is temporarily logged to limit requests and prevent abuse.",
      },
    },
    {
      h: { fa: "هدف و محل پردازش", en: "Purpose and processing location" },
      p: {
        fa: "داده‌ها برای بررسی درخواست‌های همکاری، پاسخ‌دادن و مدیریت آن‌ها در Cloudflare D1 نگهداری می‌شود؛ فقط افراد دارای دسترسی اداری تعریف‌شده می‌توانند درخواست‌های ثبت‌شده را ببینند.",
        en: "Data is stored in Cloudflare D1 for reviewing collaboration requests, responding and managing them; only people with defined administrative access can view submitted requests.",
      },
    },
    {
      h: { fa: "ارسال به سرویس‌های دیگر", en: "Sending data to other services" },
      p: {
        fa: "اگر اعلان وب‌هوک توسط مدیر فعال شده باشد، فقط شناسه درخواست و نوع خدمت به سرویس اعلان انتخابی ارسال می‌شود. در صورت فعال بودن Cloudflare Turnstile، مرورگر برای بررسی‌های امنیتی فرم به Cloudflare متصل می‌شود و سیاست‌های همان سرویس اعمال می‌گردد.",
        en: "If webhook notifications are enabled by the admin, only the request ID and service type are sent to the chosen notification service. If Cloudflare Turnstile is enabled, the browser contacts Cloudflare for the form's security checks and that service's policies apply.",
      },
    },
    {
      h: { fa: "نگهداری و حذف", en: "Retention and deletion" },
      p: {
        fa: "حذف درخواست‌های ذخیره‌شده در اختیار مدیر است؛ مدت نهایی نگهداری باید مطابق الزامات قانونی توسط مالک سایت تعیین شود. پیشنهاد اولیه، بازبینی و حذف داده‌های قدیمی پس از ۱۲ ماه است و تا پیکربندی دوره‌ای، حذف خودکار تضمینی وجود ندارد.",
        en: "The admin can delete stored requests; the final retention duration must be set by the site owner per local legal requirements. An initial proposal suggests reviewing and deleting old data after 12 months; there is no guaranteed automatic deletion until periodic enforcement is configured.",
      },
    },
    {
      h: { fa: "درخواست دسترسی یا حذف داده", en: "Data access or deletion requests" },
      p: {
        fa: "برای دسترسی، اصلاح یا حذف داده‌هایتان با شماره‌های تماس صفحه تماس بگیرید و در صورت ثبت درخواست، کد پیگیری را ارائه کنید.",
        en: "To access, correct or delete your data, call the numbers on the contact page and provide your tracking code if a request was registered.",
      },
    },
    {
      h: { fa: "تماس و نشانی استودیو حامی", en: "Contact and address" },
      p: {
        fa: "موبایل: 0913-687-5687 و 0913-683-2683 — تلفن ثابت: 03538303103 — نشانی: یزد، میدان نعل اسبی، جنب داروخانه حیدری. این متن یک پیش‌نویس عملیاتی است و توصیه حقوقی نیست؛ اطلاعات کسب‌وکار و الزامات قانونی باید پیش از انتشار عمومی تکمیل شود.",
        en: "Mobile: 0913-687-5687 and 0913-683-2683 — landline: 03538303103 — address: Yazd, Na'l Asbi Square, next to Heydari Pharmacy. This text is an operational draft, not legal advice; business info and legal requirements must be completed before public launch.",
      },
    },
  ],
  backHome: { fa: "بازگشت به صفحه اصلی", en: "Back to the home page" } as Localized,
  localNote: {
    fa: "در این نسخه، فرم همکاری هیچ داده‌ای را به سرور ارسال نمی‌کند؛ متن درخواست فقط برای ارسال با واتس‌اپ یا کپی‌کردن ساخته می‌شود.",
    en: "In this build, the collaboration form sends no data to a server; the request text is only composed for WhatsApp or copying.",
  } as Localized,
};
