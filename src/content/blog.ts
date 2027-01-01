// Blog content — 4 guides, faithful to the crawled original.

import type { BlogPost } from "./types";

export const blogIntro = {
  fa: "راهنمایی‌هایی برای تصمیم‌گیری آگاهانه درباره طراحی سایت، توسعه نرم‌افزار، ایجنت هوش مصنوعی و فناوری‌های کسب‌وکار؛ بدون وعده رتبه یا نتیجه تضمینی.",
  en: "Guides for making informed decisions about website design, software development, AI agents and business technology; with no promises of ranking or guaranteed results.",
};

export const blogIndexTitle = {
  fa: "مجله استودیو حامی",
  en: "Studio Hami journal",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "website-design-checklist",
    title: { fa: "قبل از سفارش طراحی سایت چه چیزهایی را مشخص کنیم؟", en: "What to define before ordering a website" },
    subtitle: {
      fa: "چک‌لیست کاربردی برای سفارش طراحی سایت شرکتی: هدف، مخاطب، محتوا، امکانات، مدیریت سایت، سئو و پشتیبانی.",
      en: "A practical checklist for ordering a corporate site: goal, audience, content, features, site management, SEO and support.",
    },
    excerpt: {
      fa: "چک‌لیست کاربردی برای سفارش طراحی سایت شرکتی: هدف، مخاطب، محتوا، امکانات، مدیریت سایت، سئو و پشتیبانی.",
      en: "A practical checklist for ordering a corporate site: goal, audience, content, features, management, SEO and support.",
    },
    sections: [
      {
        h: { fa: "هدف سایت را روشن کنید", en: "Clarify the site's goal" },
        p: { fa: "ابتدا مشخص کنید سایت برای چیست: معرفی خدمات، گرفتن درخواست مشاوره، فروش محصول یا ارائه خدمت آنلاین. این انتخاب ساختار صفحات، مسیر کاربر و هزینه را جهت می‌دهد.", en: "First decide what the site is for: presenting services, collecting consultation requests, selling products or delivering an online service. This choice shapes the page structure, the user path and the cost." },
      },
      {
        h: { fa: "مخاطب و مسیر تماس را تعریف کنید", en: "Define the audience and the contact path" },
        p: { fa: "مشخص کنید بازدیدکننده پیش از تماس به چه اطلاعاتی نیاز دارد: نمونه‌کار، قیمت، جزئیات فرایند. این اطلاعات را سر جای خود بگذارید. فرم‌های طولانی و دکمه‌های مبهم تبدیل را کم می‌کنند.", en: "Decide what a visitor needs to see before contacting you: portfolio, pricing, process details, and place it well. Long forms and vague buttons reduce conversion." },
      },
      {
        h: { fa: "محتوای ضروری را آماده کنید", en: "Prepare the essential content" },
        p: { fa: "معرفی شرکت، توضیح خدمات، اطلاعات تماس، تصاویر واقعی و پاسخ پرسش‌های پرتکرار را فهرست کنید. محتوای واقعی بهتر از متن عمومی عمل می‌کند و استفاده از تصاویر و ادعاها باید با اجازه صاحب اثر باشد.", en: "List your company intro, service descriptions, contact info, real images and answers to common questions. Authentic content outperforms generic text, and images and claims must be used with the owner's permission." },
      },
      {
        h: { fa: "مدیریت محتوا را فراموش نکنید", en: "Do not forget content management" },
        p: { fa: "پیش از قرارداد بپرسید کدام بخش‌ها را بدون توسعه‌دهنده می‌توانید ویرایش کنید: نمونه‌کارها، مقاله‌ها، شماره تماس‌ها و متن صفحه‌ها. سطح دسترسی پنل، نگهداری فایل‌ها و نسخه پشتیبان هم روشن شود.", en: "Before signing, ask which parts you can edit without a developer: portfolio, articles, phone numbers and page text. Panel access, file storage and backups should be clear too." },
      },
      {
        h: { fa: "سئو و نمایش موبایل را از ابتدا ببینید", en: "Consider SEO and mobile from the start" },
        p: { fa: "ساختار عنوان‌ها، URL تمیز، متادیتا، لینک‌سازی داخلی و سرعت موبایل باید در محدوده پروژه تعریف شود؛ اما هیچ توسعه‌دهنده‌ای نمی‌تواند رتبه مشخصی در گوگل تضمین کند.", en: "Heading structure, clean URLs, metadata, internal links and mobile speed should be part of the project scope; but no developer can guarantee a specific Google ranking." },
      },
      {
        h: { fa: "تحویل و پشتیبانی را مکتوب کنید", en: "Put delivery and support in writing" },
        p: { fa: "دامنه، هاست، مالکیت سورس‌کد، دسترسی‌ها، آموزش پنل، هزینه نگهداری و رفتار در زمان خطا را روشن کنید. پروژه خوب باید بعد از راه‌اندازی هم قابل استفاده بماند.", en: "Clarify the domain, hosting, source-code ownership, access, panel training, maintenance costs and error handling. A good project must remain usable after launch." },
      },
    ],
    related: [
      { label: { fa: "طراحی سایت", en: "Website design" }, to: "/services/web-design" },
      { label: { fa: "نرم‌افزار اختصاصی", en: "Custom software" }, to: "/services/custom-software" },
      { label: { fa: "طراحی ایجنت AI", en: "AI agent design" }, to: "/services/ai-agents" },
      { label: { fa: "نمونه‌کارها", en: "Portfolio" }, to: "/projects" },
    ],
  },
  {
    slug: "custom-software-vs-ready-made",
    title: { fa: "نرم‌افزار اختصاصی یا آماده؛ کدام برای کسب‌وکار مناسب‌تر است؟", en: "Custom or ready-made software; which fits the business?" },
    subtitle: {
      fa: "راهنمای تصمیم‌گیری درباره خرید محصول آماده، ساخت نسخه سفارشی و شروع با MVP.",
      en: "A decision guide on buying a ready product, building a custom version and starting with an MVP.",
    },
    excerpt: {
      fa: "راهنمای تصمیم‌گیری درباره خرید نرم‌افزار آماده، ساخت نرم‌افزار سفارشی و شروع با نسخه اولیه محصول.",
      en: "A decision guide on buying ready-made software, building custom software and starting with an MVP.",
    },
    sections: [
      {
        h: { fa: "مسئله را قبل از انتخاب ابزار توضیح دهید", en: "Describe the problem before choosing a tool" },
        p: { fa: "اگر نیازتان با یک محصول آماده حل می‌شود، ساخت نرم‌افزار اختصاصی لزوماً بهینه نیست. ابتدا فرایند، کاربران، خطاهای رایج و اتلاف وقت را مستند کنید.", en: "If a ready-made product solves your need, building custom software is not automatically the best move. First document the process, the users, common errors and wasted time." },
      },
      {
        h: { fa: "چه زمانی نرم‌افزار آماده مناسب‌تر است؟", en: "When is ready-made software the better fit?" },
        p: { fa: "فرایندهای استاندارد، بودجه محدود و نیاز به راه‌اندازی سریع، خرید آماده را اقتصادی‌تر می‌کند. هزینه اشتراک و پشتیبانی را هم در مقایسه وارد کنید.", en: "Standard processes, a limited budget and a need to launch fast make a ready product more economical. Include subscription and support costs in the comparison." },
      },
      {
        h: { fa: "چه زمانی نرم‌افزار اختصاصی ارزش دارد؟", en: "When is custom software worth it?" },
        p: { fa: "فرایندهای خاص سازمانی، سطوح دسترسی متفاوت یا اتصال چند سیستم داخلی، نیاز به ساخت اختصاصی را توجیه می‌کند؛ اما مسئولیت نگهداری و امنیت بیشتر می‌شود.", en: "Organization-specific processes, differentiated access levels or connecting several internal systems justify building custom; but maintenance and security responsibility grows." },
      },
      {
        h: { fa: "با یک نسخه محدود شروع کنید", en: "Start with a limited version" },
        p: { fa: "به‌جای پیاده‌سازی همه ایده‌ها، یک MVP با یک مسئله اصلی و کاربران محدود بسازید تا بازخورد واقعی مسیر توسعه را مشخص کند.", en: "Instead of implementing every idea, build an MVP around one core problem and a limited set of users, so real feedback defines the development path." },
      },
      {
        h: { fa: "چه چیزهایی را از تیم توسعه بخواهیم؟", en: "What to ask from the development team" },
        p: { fa: "نیازها، معیار پذیرش، برنامه تست، مدل دسترسی، نسخه پشتیبان، تحویل سورس و هزینه پشتیبانی را مکتوب کنید؛ معماری و قرارداد، توسعه آینده را تعیین می‌کنند.", en: "Write down the needs, acceptance criteria, test plan, access model, backups, source delivery and support cost; the architecture and the contract decide future development." },
      },
      {
        h: { fa: "قدم بعدی", en: "The next step" },
        p: { fa: "در استودیو حامی، شروع همکاری با بررسی مسئله و محدوده کار است. فرایند و محدودیت‌هایتان را مطرح کنید تا با هم ارزیابی شود.", en: "At Studio Hami, collaboration starts with reviewing the problem and the scope. Bring your process and constraints and we will evaluate them together." },
      },
    ],
    related: [
      { label: { fa: "طراحی سایت", en: "Website design" }, to: "/services/web-design" },
      { label: { fa: "نرم‌افزار اختصاصی", en: "Custom software" }, to: "/services/custom-software" },
      { label: { fa: "طراحی ایجنت AI", en: "AI agent design" }, to: "/services/ai-agents" },
      { label: { fa: "نمونه‌کارها", en: "Portfolio" }, to: "/projects" },
    ],
  },
  {
    slug: "ai-agent-for-business",
    title: { fa: "ایجنت هوش مصنوعی چیست و برای چه کسب‌وکارهایی مناسب است؟", en: "What is an AI agent, and which businesses is it for?" },
    subtitle: {
      fa: "راهنمای کاربردی تفاوت ایجنت هوش مصنوعی و چت‌بات، کاربردهای واقعی در کسب‌وکار، امنیت، هزینه و مراحل شروع پروژه.",
      en: "A practical guide to the agent-vs-chatbot difference, real business uses, security, cost and project kickoff.",
    },
    excerpt: {
      fa: "راهنمای کاربردی تفاوت ایجنت هوش مصنوعی و چت‌بات، کاربردهای واقعی AI Agent در کسب‌وکار، امنیت، هزینه و مراحل شروع پروژه.",
      en: "A practical guide to the agent-vs-chatbot difference, real uses, security, cost and kickoff steps.",
    },
    sections: [
      {
        h: { fa: "ایجنت هوش مصنوعی چیست؟", en: "What is an AI agent?" },
        p: { fa: "ایجنت سیستمی است که می‌تواند داده را بررسی کند، تصمیم‌های محدود بگیرد و با ابزارهایی که از پیش برایش مجاز شده‌اند کار کند. هر کاری به ایجنت نیاز ندارد.", en: "An agent is a system that can review data, make limited decisions and work with tools pre-authorized for it. Not every task needs an agent." },
      },
      {
        h: { fa: "تفاوت ایجنت با چت‌بات و اتوماسیون ساده", en: "Agent vs. chatbot and simple automation" },
        p: { fa: "چت‌بات فقط پاسخ می‌دهد؛ ایجنت می‌تواند چند گام را برنامه‌ریزی و اجرا کند. برای کارهای قابل پیش‌بینی، اتوماسیون مبتنی بر قاعده امن‌تر است.", en: "A chatbot only answers; an agent can plan and run multi-step actions. For predictable work, rule-based automation is safer." },
      },
      {
        h: { fa: "مثال کاربردی در پشتیبانی مشتریان", en: "A practical example in customer support" },
        p: { fa: "دسته‌بندی پیام‌های مشتری، پیش‌نویس پاسخ و ارجاع موارد حساس به کارشناس انسانی برای تأیید؛ یک نمونه واقعی از ترکیب ایجنت و نظارت.", en: "Classifying customer messages, drafting replies and routing sensitive cases to a human expert for approval; a real combination of agent and oversight." },
      },
      {
        h: { fa: "ایجنت متصل به CRM و ابزارهای کاری", en: "An agent connected to CRM and work tools" },
        p: { fa: "با APIهای امن و مجوزهای درست، ایجنت می‌تواند به داده CRM دسترسی داشته باشد. خواندن و نوشتن باید جدا شود و عملیات حساس به تأیید انسانی نیاز دارد.", en: "With secure APIs and proper permissions, an agent can access CRM data. Read and write should be separated, and critical actions need human approval." },
      },
      {
        h: { fa: "ریسک‌ها، محرمانگی و کنترل کیفیت", en: "Risks, confidentiality and quality control" },
        p: { fa: "مدل‌های زبانی ممکن است خطا کنند یا ورودی مخرب ببینند. کمترین دسترسی، جداسازی داده، کنترل هزینه و بازبینی انسانی باید از ابتدا در نظر گرفته شود.", en: "Language models can err or face malicious inputs. Least privilege, data isolation, cost control and human review must be considered from the start." },
      },
      {
        h: { fa: "از کجا شروع کنیم؟", en: "Where to start" },
        p: { fa: "یک فرایند قابل سنجش را انتخاب کنید، داده نمونه و محدودیت‌ها را تعریف کنید و سپس یک نمونه کوچک را با نرم‌افزار معمولی مقایسه کنید تا ارزش کار روشن شود.", en: "Pick one measurable process, define sample data and constraints, then compare a small prototype against ordinary software to see the value." },
      },
      {
        h: { fa: "مشاوره طراحی ایجنت اختصاصی", en: "Consultation for a custom agent" },
        p: { fa: "استودیو حامی پیش از ساخت نمونه، مسئله، یکپارچه‌سازی‌ها، امنیت و هزینه را ارزیابی می‌کند تا مسیر شفاف باشد.", en: "Studio Hami assesses the problem, integrations, security and cost before building a prototype, so the path stays clear." },
      },
    ],
    related: [
      { label: { fa: "طراحی سایت", en: "Website design" }, to: "/services/web-design" },
      { label: { fa: "نرم‌افزار اختصاصی", en: "Custom software" }, to: "/services/custom-software" },
      { label: { fa: "طراحی ایجنت AI", en: "AI agent design" }, to: "/services/ai-agents" },
      { label: { fa: "نمونه‌کارها", en: "Portfolio" }, to: "/projects" },
    ],
  },
  {
    slug: "ai-agent-vs-chatbot",
    title: { fa: "تفاوت چت‌بات، اتوماسیون و ایجنت هوش مصنوعی در عمل", en: "Chatbot, automation and AI agent in practice" },
    subtitle: {
      fa: "مقایسه چت‌بات، اتوماسیون سنتی و ایجنت AI برای انتخاب راهکار مناسب سازمان، با نمونه فرایند، نظارت انسانی و معیارهای هزینه و امنیت.",
      en: "Comparing chatbots, traditional automation and AI agents to choose the right organizational solution, with process examples, human oversight and cost/security criteria.",
    },
    excerpt: {
      fa: "مقایسه چت‌بات، اتوماسیون سنتی و ایجنت AI برای انتخاب راهکار مناسب سازمان با نمونه فرایند، کنترل انسانی و معیارهای هزینه و امنیت.",
      en: "Comparing chatbots, traditional automation and AI agents, with process examples, human oversight and cost/security criteria.",
    },
    sections: [
      {
        h: { fa: "چرا این سه مفهوم را با هم اشتباه می‌گیریم؟", en: "Why we mix these three up" },
        p: { fa: "این سه ابزار ممکن است در یک محصول کنار هم باشند اما هدف‌های متفاوتی دارند. انتخاب فناوری پیش از تعریف مسئله، پیچیدگی، هزینه و پیش‌بینی‌ناپذیری اضافه می‌کند.", en: "The three tools may appear side by side in one product but serve different goals. Choosing the technology before defining the problem adds complexity, cost and unpredictability." },
      },
      {
        h: { fa: "چت‌بات چه کاری انجام می‌دهد؟", en: "What a chatbot does" },
        p: { fa: "چت‌بات گفت‌وگو، پاسخ و راهنمایی کاربر را مدیریت می‌کند. متصل به پایگاه دانش، پرسش‌های تکراری را از میان اسناد پاسخ می‌دهد؛ اما پاسخ‌دادن به معنای اجرای عملیات سیستمی نیست.", en: "A chatbot handles conversation, answers and user guidance. Connected to a knowledge base, it answers repetitive questions from documents; but answering is not executing system actions." },
      },
      {
        h: { fa: "اتوماسیون سنتی چه زمانی بهتر است؟", en: "When traditional automation is better" },
        p: { fa: "وقتی قواعد و گام‌ها روشن است — مثل ثبت فرم و ارسال اعلان — یک گردش‌کار با شرط‌های تعریف‌شده ساده‌تر، تست‌پذیرتر و ارزان‌تر از ایجنت مبتنی بر مدل است.", en: "When rules and steps are clear — like form registration and notifications — a workflow with defined conditions is simpler, more testable and cheaper than a model-driven agent." },
      },
      {
        h: { fa: "ایجنت هوش مصنوعی چه تفاوتی ایجاد می‌کند؟", en: "What an AI agent changes" },
        p: { fa: "ایجنت با هدف محدود می‌تواند ابزارهای مورداعتماد را صدا بزند و چند گام وابسته را اجرا کند؛ مثل خلاصه‌کردن درخواست، خواندن داده CRM و آماده‌سازی پیشنهاد گام بعدی برای تأیید مدیر.", en: "With a bounded goal, an agent can call trusted tools and run several dependent steps; like summarizing a request, reading CRM data and preparing a next-action proposal for a manager's approval." },
      },
      {
        h: { fa: "مسائل امنیتی و نظارت انسانی", en: "Security and human oversight" },
        p: { fa: "مشخص کنید ایجنت چه داده‌ای می‌بیند و چه کاری می‌کند. عملیات پرریسک مثل تغییر رکوردهای مالی یا حذف داده باید تأیید صریح بگیرد؛ به‌همراه ثبت رویداد، محدودیت اجرا و امکان لغو فوری.", en: "Define what data the agent sees and what it may do. Risky operations like changing financial records or deleting data should require explicit approval, plus logging, run limits and instant revocation." },
      },
      {
        h: { fa: "چطور انتخاب کنیم؟", en: "How to choose" },
        p: { fa: "حجم تکرار، تنوع ورودی، کیفیت داده، APIهای در دسترس و هزینه خطا را بسنجید؛ مسئله قاعده‌مند با اتوماسیون ساده، نیاز گفت‌ومحور با چت‌بات و قضاوت محدود با ابزارهای مجاز با ایجنت جواب می‌دهد.", en: "Assess repetition volume, input variety, data quality, available APIs and the cost of errors; rule-based problems suit simple automation, conversational needs suit chatbots, and bounded judgment with allowed tools suits an agent." },
      },
      {
        h: { fa: "قدم بعدی برای کسب‌وکار شما", en: "The next step for your business" },
        p: { fa: "استودیو حامی با دفتر مرکزی در یزد، ارزیابی نیازهای نرم‌افزاری و هوش مصنوعی انجام می‌دهد. توضیح فرایند، داده قابل استفاده و محدودیت‌ها را برای ارزیابی اولیه آماده کنید.", en: "Studio Hami, headquartered in Yazd, assesses software and AI needs. Prepare your process description, usable data and constraints for the initial evaluation." },
      },
    ],
    related: [
      { label: { fa: "طراحی سایت", en: "Website design" }, to: "/services/web-design" },
      { label: { fa: "نرم‌افزار اختصاصی", en: "Custom software" }, to: "/services/custom-software" },
      { label: { fa: "طراحی ایجنت AI", en: "AI agent design" }, to: "/services/ai-agents" },
      { label: { fa: "نمونه‌کارها", en: "Portfolio" }, to: "/projects" },
    ],
  },
];

export function postBySlug(slug: string | undefined): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
