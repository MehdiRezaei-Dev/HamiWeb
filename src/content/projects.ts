// Projects page content — faithful to the crawled original.
// The one published product is real: HAMI HOZOUR at hg.hami87.com.

import type { Localized } from "./types";

export const projectsHero = {
  title: { fa: "از ایده تا محصول واقعی.", en: "From an idea to a real product." },
  lead: {
    fa: "اینجا نرم‌افزارها و پروژه‌هایی را می‌بینید که استودیو حامی طراحی و توسعه داده است. هر محصولِ منتشرشده لینک مستقیم دارد تا بتوانید خودتان آن را بررسی کنید.",
    en: "Here you see the software and projects Studio Hami has designed and developed. Every published product has a direct link so you can review it yourself.",
  },
  primary: { fa: "دیدن محصولات", en: "See the products" } as Localized,
  secondary: { fa: "سفارش پروژه اختصاصی", en: "Order a custom project" } as Localized,
};

export const products = {
  label: "PRODUCTS / WEB / SOFTWARE",
  title: { fa: "نرم‌افزارهای ساخته‌شده", en: "Software we have built" },
  sub: { fa: "محصولات ما را از نزدیک ببینید", en: "See our products up close" },
  intro: {
    fa: "اینجا محصولاتی را معرفی می‌کنیم که خودمان طراحی و توسعه داده‌ایم. برای دیدن نمونه منتشرشده، روی لینک محصول بزنید.",
    en: "These are products we designed and developed ourselves. Follow the product link to see the released version.",
  },
};

export const flagship = {
  name: { fa: "حامی حضور", en: "Hami Hozour" } as Localized,
  latin: "HAMI HOZOUR",
  tag: { fa: "سامانه و نرم‌افزار", en: "System & software" } as Localized,
  desc: {
    fa: "سامانه آنلاین حضور و غیاب کارکنان با ثبت تردد مکان‌محور، مدیریت شیفت و مأموریت، گزارش‌گیری و امکان استفاده به‌صورت وب‌اپ (PWA).",
    en: "An online employee attendance system with location-based check-in, shift and mission management, reporting and a PWA web-app.",
  } as Localized,
  features: [
    { fa: "ثبت ورود و خروج با GPS", en: "GPS check-in and check-out" },
    { fa: "مدیریت شیفت و مأموریت", en: "Shift and mission management" },
    { fa: "گزارش‌گیری", en: "Reporting" },
    { fa: "نسخه موبایل و PWA", en: "Mobile version and PWA" },
  ] as Localized[],
  cta: { fa: "مشاهده سامانه حامی حضور", en: "Open the Hami Hozour system" } as Localized,
  href: "https://hg.hami87.com",
};

export const customProjects = {
  title: { fa: "پروژه‌های سفارشی", en: "Custom projects" },
  sub: { fa: "هر کسب‌وکار، یک راهکار متفاوت.", en: "Every business, a different solution." },
  note: {
    fa: "برای نمایش عمومی پروژه‌های مشتریان، فقط نمونه‌هایی را اضافه می‌کنیم که اجازه انتشار و اطلاعات قابل استناد داشته باشند.",
    en: "For public display of client projects, we only add samples we have permission to publish with verifiable information.",
  },
  cards: [
    {
      title: { fa: "سایت و سامانه تحت وب", en: "Websites & web systems" },
      desc: {
        fa: "از حضور آنلاین تا پنل‌های مدیریتی و فرایندهای سازمانی.",
        en: "From an online presence to admin panels and organizational workflows.",
      },
      linkLabel: { fa: "آشنایی با این خدمت", en: "About this service" } as Localized,
      to: "/services/web-software",
    },
    {
      title: { fa: "راهکارهای هوشمند", en: "Smart solutions" },
      desc: {
        fa: "طراحی ابزارهای هوش مصنوعی متناسب با نیاز واقعی هر مجموعه.",
        en: "Designing AI tools that match each organization's real needs.",
      },
      linkLabel: { fa: "آشنایی با این خدمت", en: "About this service" } as Localized,
      to: "/services/ai",
    },
  ],
};

export const projectsCta = {
  text: {
    fa: "برای دیدن نمونه مرتبط با کسب‌وکارتان یا سفارش پروژه آماده‌اید؟ نیازتان را توضیح بدهید تا درباره مسیر اجرا گفت‌وگو کنیم.",
    en: "Ready to see a sample that fits your business or to order a project? Describe your need and we will talk through the path.",
  },
  button: { fa: "شروع همکاری", en: "Start collaborating" } as Localized,
};
