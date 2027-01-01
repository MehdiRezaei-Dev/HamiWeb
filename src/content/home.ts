// Home page content — section order preserved from the crawled original
// (ai-memory/02-ORIGINAL-SITE.md). Console stats are real studio facts.

import type { Localized } from "./types";

export const homeHero = {
  title: {
    fa: "طراحی سایت، نرم‌افزار اختصاصی و ایجنت‌های هوش مصنوعی",
    en: "Websites, custom software and AI agents",
  },
  lead: {
    fa: "استودیو حامی با دفتر مرکزی در یزد، تمام مسیر را با شما طی می‌کند: از تحلیل نیاز تا ساخت و پشتیبانی توافقی.",
    en: "Studio Hami, headquartered in Yazd, walks the whole path with you: from needs analysis to build and agreed support.",
  },
  primary: { fa: "با خدمات ما آشنا شوید", en: "Explore our services" } as Localized,
  secondary: { fa: "محصولات و پروژه‌های ما", en: "Products & projects" } as Localized,
};

export const specialties = {
  index: "01",
  title: { fa: "ما دقیقاً چه کار می‌کنیم؟", en: "What exactly do we do?" },
  items: [
    {
      index: "01",
      title: { fa: "ایجنت هوش مصنوعی و اتوماسیون", en: "AI agents & automation" },
      desc: {
        fa: "دستیارهای هوشمند، اتوماسیون کسب‌وکار و دستیار سازمانی؛ از ارزیابی مسئله تا استقرار مرحله‌ای.",
        en: "Smart assistants, business automation and organizational assistants; from problem assessment to phased deployment.",
      },
      to: "/services/ai",
    },
    {
      index: "02",
      title: { fa: "وب و نرم‌افزار", en: "Web & software" },
      desc: {
        fa: "سایت شرکتی و فروشگاهی، سیستم‌ها و توسعه محصول؛ انتخاب مسیر درست برای هر کسب‌وکار.",
        en: "Corporate and shop sites, systems and product development; choosing the right path per business.",
      },
      to: "/services/web-software",
    },
    {
      index: "03",
      title: { fa: "محتوا و شبکه‌های اجتماعی", en: "Content & social" },
      desc: {
        fa: "تولید محتوای دیجیتال، سوشال‌مدیا و طراحی بصری برای معرفی شفاف برند.",
        en: "Digital content, social media and visual design for a clear brand presentation.",
      },
      to: "/services/content",
    },
  ],
};

export const servicesGrid = {
  title: { fa: "برای کسب‌وکار شما چه می‌سازیم؟", en: "What do we build for your business?" },
};

export const about = {
  index: "02",
  title: { fa: "فکر خلاق. اجرای دقیق.", en: "Creative thinking. Precise execution." },
  p1: {
    fa: "کار را از مسئله شروع می‌کنیم، نه از ابزار. پیشنهاد ما وقتی ارزش دارد که با واقعیت کسب‌وکار شما جور باشد.",
    en: "We start from the problem, not the tool. Our proposal is worth something only when it matches your business's reality.",
  },
  p2: {
    fa: "پروژه مرحله‌ای پیش می‌رود و در هر مرحله می‌دانید چه تحویل گرفته‌اید و پشتیبانی بعدی چه شرایطی دارد.",
    en: "The project moves in phases; at each phase you know what you received and what the next support terms are.",
  },
  link: { fa: "دیدن پروژه‌ها", en: "See the projects" } as Localized,
};

export const solutions = {
  index: "03",
  title: { fa: "فناوری وقتی ارزش دارد که مسئله‌ای را حل کند.", en: "Technology matters when it solves a problem." },
  intro: {
    fa: "نمونه‌ای از تبدیل اطلاعات پراکنده به گردش‌کار منظم برای سه نوع مجموعه.",
    en: "Examples of turning scattered information into an organized workflow, for three kinds of teams.",
  },
  tabs: [
    { value: "factory", label: { fa: "کارخانه‌ها", en: "Factories" } },
    { value: "company", label: { fa: "شرکت‌ها", en: "Companies" } },
    { value: "idea", label: { fa: "ایده‌پردازان", en: "Idea owners" } },
  ] as { value: string; label: Localized }[],
  panels: [
    {
      lead: {
        fa: "دستیار جست‌وجوی اسناد فنی و قراردادها",
        en: "A search assistant for technical documents and contracts",
      },
      desc: {
        fa: "کارشناس به‌جای گشتن بین فایل‌ها، از دستیارِ متصل به مخزن اسناد پرسش می‌گیرد و پاسخ را با ارجاع به منبع می‌بیند.",
        en: "Instead of digging through files, an expert asks an assistant connected to the document repository and sees the answer with its source.",
      },
    },
    {
      lead: {
        fa: "داشبورد عملکرد از داده‌های پراکنده",
        en: "A performance dashboard from scattered data",
      },
      desc: {
        fa: "گزارش‌هایی که هر هفته با کپی‌کردن ساخته می‌شد، به داشبوردی می‌رسد که اعداد به‌روز و قابل مقایسه نشان می‌دهد.",
        en: "Reports that were assembled by hand each week become a dashboard with current, comparable figures.",
      },
    },
    {
      lead: {
        fa: "سایت محصول صنعتی که می‌فروشد",
        en: "An industrial product site that sells",
      },
      desc: {
        fa: "مشخصات فنی، کاربردها و مسیر استعلام قیمت برای محصول‌هایی که خریدارشان پیش از تماس باید دقیق بداند چه می‌خرد.",
        en: "Specs, applications and a quote path for products whose buyers must know exactly what they are getting before contacting sales.",
      },
    },
  ] as { lead: Localized; desc: Localized }[],
  cta: { fa: "مسئله شما را همین‌جا مطرح کنید", en: "Bring your problem here" } as Localized,
};

export const process = {
  index: "04",
  title: { fa: "شفاف شروع می‌کنیم. با هم پیش می‌رویم.", en: "We start transparently. We move together." },
  steps: [
    {
      title: { fa: "درک مسئله", en: "Understand the problem" },
      desc: { fa: "گفت‌وگو درباره نیاز، محدودیت‌ها و معیار موفقیت.", en: "A conversation about the need, constraints and success criteria." },
    },
    {
      title: { fa: "طراحی مسیر", en: "Design the path" },
      desc: { fa: "پیشنهاد مرحله‌ای با تحویل‌ها و زمان‌بندی روشن.", en: "A phased proposal with clear deliverables and timing." },
    },
    {
      title: { fa: "ساخت و بازخورد", en: "Build & feedback" },
      desc: { fa: "ساخت با بازبینی‌های منظم و تست با شما.", en: "Building with regular reviews and testing with you." },
    },
    {
      title: { fa: "تحویل و پشتیبانی", en: "Deliver & support" },
      desc: { fa: "تحویل، آموزش و پشتیبانی توافقی.", en: "Delivery, training and agreed support." },
    },
  ],
};

export const homeFaq = {
  title: { fa: "پرسش‌های پرتکرار", en: "Frequent questions" },
  items: [
    {
      q: { fa: "هزینه و زمان‌بندی چطور مشخص می‌شود؟", en: "How are cost and timing determined?" },
      a: { fa: "پس از بررسی نیاز و تعریف محدوده، پیشنهاد با هزینه و زمان‌بندی ارسال می‌شود.", en: "After reviewing the need and defining the scope, a proposal with cost and timing is sent." },
    },
    {
      q: { fa: "برای شروع به طرح کامل نیاز داریم؟", en: "Do we need a complete plan to start?" },
      a: { fa: "خیر؛ شروع از یک گفت‌وگوی شفاف درباره مسئله کافی است.", en: "No; starting from a clear conversation about the problem is enough." },
    },
    {
      q: { fa: "می‌توان فقط یک خدمت را سفارش داد؟", en: "Can we order just one service?" },
      a: { fa: "بله؛ همکاری می‌تواند تک‌خدمت یا ترکیبی از خدمات باشد.", en: "Yes; collaboration can be a single service or a bundle." },
    },
    {
      q: { fa: "نمونه کارها را کجا ببینیم؟", en: "Where can we see samples?" },
      a: { fa: "محصولات منتشرشده و پروژه‌های معرفی‌شده در صفحه پروژه‌ها فهرست شده‌اند.", en: "Published products and introduced projects are listed on the projects page." },
    },
    {
      q: { fa: "پشتیبانی چطور تعریف می‌شود؟", en: "How is support defined?" },
      a: { fa: "سطح و شرایط پشتیبانی در پیشنهاد پروژه مکتوب می‌شود.", en: "The level and terms of support are written into the project proposal." },
    },
  ],
};

export const blogTeaser = {
  title: { fa: "قبل از سفارش، آگاهانه تصمیم بگیرید", en: "Decide with knowledge before you order" },
};

export const contact = {
  index: "05",
  title: { fa: "چالش بعدی شما، پروژه بعدی ما.", en: "Your next challenge, our next project." },
  lead: {
    fa: "تلفن، پیام‌رسان یا فرم — هر مسیر که راحت‌تر است.",
    en: "Phone, messenger or the form — whichever path is easier.",
  },
};

export const consoleFacts = {
  // Real counts from the site itself — no invented numbers.
  title: { fa: "اختصاصات استودیو", en: "Studio facts" },
  linesTitle: { fa: "خطوط خدمت", en: "Service lines" },
  stats: [
    { value: 3, label: { fa: "حوزه تخصص", en: "Specialty areas" } },
    { value: 6, label: { fa: "خط خدمت", en: "Service lines" } },
    { value: 4, label: { fa: "گام فرایند", en: "Process steps" } },
    { value: 4, label: { fa: "راهنمای مجله", en: "Journal guides" } },
  ],
  modules: [
    { key: "web", label: { fa: "وب‌سایت", en: "Website" } },
    { key: "software", label: { fa: "نرم‌افزار", en: "Software" } },
    { key: "ai", label: { fa: "هوش مصنوعی", en: "AI" } },
    { key: "agent", label: { fa: "ایجنت", en: "Agent" } },
  ],
};

const flagshipShort = { fa: "حامی حضور", en: "Hami Hozour" } as Localized;

/* ---------- 0.10 additions: reference-style hero + work section ---------- */

export const heroV2 = {
  pill: { fa: "آماده شروع پروژه‌های جدید", en: "Available for new projects" } as Localized,
  // The accent lands on the last words of the line, in either language.
  titleAccent: { fa: "جلو می‌برد.", en: "forward." } as Localized,
  titleRest: {
    fa: "تجربه‌های دیجیتالی که کسب‌وکار شما را",
    en: "We build digital experiences that move businesses",
  } as Localized,
  lead: {
    fa: "استراتژی، طراحی و توسعه — در یک استودیو. بیایید ایده‌ی شما را به یک حضور آنلاین قدرتمند تبدیل کنیم.",
    en: "Strategy. Design. Development — all in one place. Let's turn your ideas into a powerful online presence.",
  } as Localized,
  primary: homeHero.primary,
  secondary: homeHero.secondary,
  // What the scroll of the hero reveals: the three things the studio makes.
  reveals: [
    { title: { fa: "وب‌سایت", en: "Websites" }, sub: { fa: "شرکتی و فروشگاهی", en: "Corporate and shop" } },
    { title: { fa: "نرم‌افزار اختصاصی", en: "Custom software" }, sub: { fa: "سامانه و پنل مدیریت", en: "Systems and panels" } },
    { title: { fa: "ایجنت هوش مصنوعی", en: "AI agents" }, sub: { fa: "اتوماسیون و دستیار", en: "Automation and assistants" } },
  ] as { title: Localized; sub: Localized }[],
};

export const work = {
  label: { fa: "کارهای انتخاب‌شده", en: "Selected work" } as Localized,
  title: { fa: "پروژه‌هایی که خودشان حرف می‌زنند.", en: "Projects that speak for themselves." } as Localized,
  lead: {
    fa: "نگاهی به ساخته‌های اخیر ما؛ از سامانه‌های واقعی تا مسیرهایی که برای کسب‌وکار شما می‌سازیم.",
    en: "A glimpse into our recent work; from a real shipped system to the paths we build for businesses.",
  } as Localized,
  viewAll: { fa: "دیدن همه پروژه‌ها", en: "View all projects" } as Localized,
};

export const workCards = {
  flagship: {
    tag: { fa: "سامانه و نرم‌افزار", en: "System & software" } as Localized,
    title: flagshipShort,
    subtitle: { fa: "حضور و غیاب آنلاین با GPS", en: "Online attendance with GPS" } as Localized,
    href: "https://hg.hami87.com",
    external: true,
  },
  web: {
    tag: { fa: "وب و نرم‌افزار", en: "Web & software" } as Localized,
    title: { fa: "سایت و سامانه تحت وب", en: "Websites & web systems" } as Localized,
    subtitle: { fa: "از حضور آنلاین تا پنل‌های مدیریتی", en: "From a presence to admin panels" } as Localized,
    href: "/services/web-software",
  },
  smart: {
    tag: { fa: "هوش مصنوعی", en: "AI" } as Localized,
    title: { fa: "راهکارهای هوشمند", en: "Smart solutions" } as Localized,
    subtitle: { fa: "ابزارهای AI متناسب با نیاز واقعی", en: "AI tools for real needs" } as Localized,
    href: "/services/ai",
  },
};
