// Services content — all 6 service lines, faithful to the crawled original
// (ai-memory/03-STRINGS.md). Persian from the site; English a faithful,
// calm rendering with no added claims.

import type { Service } from "./types";

export const services: Service[] = [
  {
    slug: "web-design",
    order: 1,
    icon: "Globe",
    title: {
      fa: "طراحی سایت حرفه‌ای و شرکتی",
      en: "Professional & corporate websites",
    },
    short: {
      fa: "سایتی که خدمات شما را شفاف ارائه کند و راه تماس مشتری را ساده کند؛ برای کسب‌وکارهای سراسر ایران.",
      en: "A site that presents your services clearly and makes contacting you simple; for businesses across Iran.",
    },
    hero: {
      fa: "طراحی سایت حرفه‌ای و شرکتی برای کسب‌وکارهای سراسر ایران",
      en: "Professional and corporate website design for businesses across Iran",
    },
    intro: {
      fa: "یک سایت خوب فقط ویترین نیست؛ باید خدمات را واضح معرفی کند و تماس مشتری را ساده کند. استودیو حامی با دفتر مرکزی در یزد، برای کسب‌وکارهای سراسر ایران سایت طراحی می‌کند.",
      en: "A good site is more than a showcase: it should present services clearly and make contacting you simple. Studio Hami, headquartered in Yazd, designs websites for businesses across Iran.",
    },
    solutions: [
      {
        title: { fa: "معماری اطلاعات و تجربه کاربری", en: "Information architecture & UX" },
        desc: {
          fa: "صفحات، منوها و مسیرهای تماس بر اساس مخاطب، خدمات و هدف کسب‌وکار طراحی می‌شود.",
          en: "Pages, menus and contact paths designed around your audience, services and business goals.",
        },
      },
      {
        title: { fa: "نمایش موبایل", en: "Mobile display" },
        desc: {
          fa: "چیدمان و محتوا برای اندازه‌های مختلف صفحه و تعامل لمسی بهینه می‌شود.",
          en: "Layout and content optimized for different screens and touch interaction.",
        },
      },
      {
        title: { fa: "محتوای قابل مدیریت", en: "Manageable content" },
        desc: {
          fa: "در صورت نیاز، پنل مدیریت برای ویرایش خدمات، نمونه‌کارها و اطلاعات تماس تعریف می‌شود.",
          en: "Where needed, an admin panel for editing services, portfolio and contact info.",
        },
      },
      {
        title: { fa: "سئو فنی پایه", en: "Basic technical SEO" },
        desc: {
          fa: "عنوان‌بندی معنادار، URL تمیز، متادیتا، لینک‌سازی داخلی و رعایت اصول دسترس‌پذیری.",
          en: "Meaningful headings, clean URLs, metadata, internal links and accessibility principles.",
        },
      },
    ],
    process: [
      { fa: "شناخت کسب‌وکار، مخاطب و هدف سایت", en: "Understand the business, audience and site goal" },
      { fa: "تعریف صفحات، محتوا و طرح اولیه", en: "Define pages, content and the initial design" },
      { fa: "توسعه، بازبینی موبایل و تست فرم‌ها", en: "Development, mobile review and form testing" },
      { fa: "راه‌اندازی، آموزش و توافق پشتیبانی", en: "Launch, training and a support agreement" },
    ],
    faqs: [
      {
        q: { fa: "برای شروع باید در یزد باشیم؟", en: "Do we need to be in Yazd to start?" },
        a: { fa: "خیر؛ پروژه‌ها برای کسب‌وکارهای سراسر ایران انجام می‌شود.", en: "No; projects are done for businesses across Iran." },
      },
      {
        q: { fa: "هزینه طراحی چقدر است؟", en: "How much does design cost?" },
        a: { fa: "بستگی به نوع سایت، تعداد صفحات و امکانات دارد و پس از ارزیابی نیاز مشخص می‌شود.", en: "It depends on the site type, number of pages and features; it is set after a needs assessment." },
      },
      {
        q: { fa: "سایت در صفحه اول گوگل قرار می‌گیرد؟", en: "Will the site rank on Google's first page?" },
        a: { fa: "ساختار خوب به دیده‌شدن کمک می‌کند، اما تضمین رتبه‌ای وجود ندارد.", en: "Good structure helps visibility, but no ranking can be guaranteed." },
      },
    ],
  },
  {
    slug: "custom-software",
    order: 2,
    icon: "AppWindow",
    title: {
      fa: "نرم‌افزار اختصاصی و وب‌اپلیکیشن",
      en: "Custom software & web apps",
    },
    short: {
      fa: "وقتی ابزار آماده جواب نیاز شما را نمی‌دهد؛ سامانه‌ای متناسب با فرایندها، دسترسی‌ها و داده سازمان.",
      en: "When off-the-shelf tools do not fit: a system shaped around your workflows, access levels and data.",
    },
    hero: {
      fa: "توسعه نرم‌افزار اختصاصی بر اساس نیاز واقعی سازمان شما",
      en: "Custom software built on your organization's real needs",
    },
    intro: {
      fa: "وقتی ابزارهای آماده با فرایندهای شما جور نمی‌شوند، نرم‌افزار اختصاصی می‌تواند کارها را منظم کند. کار با شناخت کاربران، داده، سطوح دسترسی و محدودیت‌های پروژه شروع می‌شود و همکاری به شهر خاصی محدود نیست.",
      en: "When ready-made tools do not match your workflows, custom software can organize the work. We start by understanding users, data, access levels and project constraints; collaboration is not limited to a specific city.",
    },
    solutions: [
      {
        title: { fa: "سامانه‌های مدیریتی و سازمانی", en: "Management & organizational systems" },
        desc: {
          fa: "مدیریت گردش‌کار، ثبت داده، گزارش‌گیری و سطوح دسترسی بر اساس نقش.",
          en: "Workflow management, data entry, reporting and role-based access levels.",
        },
      },
      {
        title: { fa: "وب‌اپلیکیشن و پنل اختصاصی", en: "Web apps & custom panels" },
        desc: {
          fa: "نرم‌افزار تحت وب که برای کاربران و فرایندهای خاص همان سازمان ساخته می‌شود.",
          en: "Web-based software built for the organization's specific users and processes.",
        },
      },
      {
        title: { fa: "نسخه اولیه محصول (MVP)", en: "Product MVP" },
        desc: {
          fa: "شروع با امکانات ضروری برای آزمودن ایده، گرفتن بازخورد و تصمیم درباره ادامه توسعه.",
          en: "Start with essential features to test the idea, gather feedback and decide on further development.",
        },
      },
      {
        title: { fa: "یکپارچه‌سازی و نگهداری", en: "Integration & maintenance" },
        desc: {
          fa: "یکپارچه‌سازی‌های فنی ممکن، به‌همراه برنامه نگهداری، تست و رشد آینده.",
          en: "Technically feasible integrations plus a plan for maintenance, testing and future growth.",
        },
      },
    ],
    process: [
      { fa: "تحلیل فرایندها و نیاز کاربران", en: "Analyze processes and user needs" },
      { fa: "تعریف دامنه، داده و معماری فنی", en: "Define scope, data and technical architecture" },
      { fa: "توسعه مرحله‌ای، تست و بازخورد", en: "Phased development, testing and feedback" },
      { fa: "تحویل مستندات و برنامه پشتیبانی", en: "Deliver documentation and a support plan" },
    ],
    faqs: [
      {
        q: { fa: "چطور بفهمیم نرم‌افزار اختصاصی لازم داریم؟", en: "How do we know we need custom software?" },
        a: { fa: "امکانات و هزینه کل نرم‌افزارهای آماده را با نیازهای خاص کسب‌وکار مقایسه کنید.", en: "Compare ready-made software's features and total cost against the business's specific needs." },
      },
      {
        q: { fa: "امکان شروع با یک نسخه ساده وجود دارد؟", en: "Can we start with a simple version?" },
        a: { fa: "بله؛ با یک MVP محدود و قابل ارزیابی شروع می‌شود و بعد درباره ادامه توسعه تصمیم گرفته می‌شود.", en: "Yes; start with a limited, evaluable MVP and decide on continued development afterwards." },
      },
      {
        q: { fa: "امکان همکاری خارج از یزد هست؟", en: "Do you work outside Yazd?" },
        a: { fa: "بله، استودیو حامی روی پروژه‌های مناسب در سراسر ایران کار می‌کند.", en: "Yes, Studio Hami works on suitable projects across Iran." },
      },
    ],
  },
  {
    slug: "ai",
    order: 3,
    icon: "BrainCircuit",
    title: {
      fa: "هوش مصنوعی و اتوماسیون",
      en: "AI & automation",
    },
    short: {
      fa: "دستیار سازمانی، اتوماسیون فرایند و تحلیل داده؛ پس از ارزیابی مسئله و کیفیت داده.",
      en: "Organizational assistants, process automation and data analysis; after assessing the problem and data quality.",
    },
    hero: {
      fa: "خدمات هوش مصنوعی برای کسب‌وکارها؛ از دستیار تا اتوماسیون",
      en: "AI services for businesses; from assistant to automation",
    },
    intro: {
      fa: "پیش از ساختن هر چیز، مسئله و کیفیت داده ارزیابی می‌شود. اگر کار چندمرحله‌ای لازم باشد، طراحی ایجنت هوش مصنوعی جداگانه بررسی می‌شود.",
      en: "Before anything is built, the problem and data quality are assessed. If multi-step work is needed, AI agent design is evaluated separately.",
    },
    solutions: [
      {
        title: { fa: "دستیار سازمانی", en: "Organizational assistant" },
        desc: {
          fa: "دستیاری که از میان اسناد خود سازمان جست‌وجو و پاسخ می‌دهد؛ با کنترل دسترسی.",
          en: "An assistant that searches and answers from the organization's own documents, with access control.",
        },
      },
      {
        title: { fa: "اتوماسیون فرایند", en: "Process automation" },
        desc: {
          fa: "شناسایی گام‌های قابل اتوماسیون در کارهای تکراری؛ همراه با طراحی نظارت انسانی.",
          en: "Identifying automatable steps in repetitive tasks, including human-oversight design.",
        },
      },
      {
        title: { fa: "تحلیل داده", en: "Data analysis" },
        desc: {
          fa: "ارزیابی کیفیت و در دسترس‌بودن داده، تعریف سنجه‌ها و تولید گزارش عملی.",
          en: "Evaluating data quality and availability, defining metrics and producing practical reports.",
        },
      },
    ],
    process: [
      { fa: "شناخت فرایند و محدودیت‌های کسب‌وکار", en: "Understand the process and business constraints" },
      { fa: "ارزیابی داده، امنیت و امکان‌سنجی", en: "Assess data, security and feasibility" },
      { fa: "ساخت نمونه محدود و سنجش دقت", en: "Build a limited prototype and measure accuracy" },
      { fa: "استقرار مرحله‌ای با پایش خروجی", en: "Phased deployment with output monitoring" },
    ],
    faqs: [
      {
        q: { fa: "برای شروع به داده زیادی نیاز داریم؟", en: "Do we need a lot of data to start?" },
        a: { fa: "به مسئله بستگی دارد؛ جلسه کشف نیاز، داده‌های لازم را روشن می‌کند.", en: "It depends on the problem; the discovery session clarifies what data is needed." },
      },
      {
        q: { fa: "خروجی هوش مصنوعی همیشه دقیق است؟", en: "Is AI output always accurate?" },
        a: { fa: "خیر؛ کنترل کیفیت و بازبینی انسانی باید متناسب با سطح ریسک خروجی تعریف شود.", en: "No; quality control and human review should match the output's risk level." },
      },
    ],
    learnMore: [
      { label: { fa: "ایجنت هوش مصنوعی چیست؟", en: "What is an AI agent?" }, to: "/blog/ai-agent-for-business" },
      { label: { fa: "تفاوت چت‌بات و ایجنت AI", en: "Chatbot vs. AI agent" }, to: "/blog/ai-agent-vs-chatbot" },
    ],
  },
  {
    slug: "ai-agents",
    order: 4,
    icon: "Bot",
    title: {
      fa: "طراحی ایجنت هوش مصنوعی",
      en: "AI agent design",
    },
    short: {
      fa: "ایجنت‌هایی که فراتر از چت‌بات، با مجوز مشخص از ابزارها و APIها استفاده می‌کنند و بخشی از فرایند را پیش می‌برند.",
      en: "Agents that go beyond chatbots: with defined permissions they use tools and APIs to advance part of a process.",
    },
    hero: {
      fa: "طراحی و توسعه ایجنت هوش مصنوعی (AI Agent) برای کسب‌وکار",
      en: "Designing and developing AI agents for business",
    },
    intro: {
      fa: "ایجنت بیش از چت‌بات است؛ با مجوز مشخص، از منابع مجاز اطلاعات می‌گیرد، با ابزار و API کار می‌کند و بخشی از فرایند را پیش می‌برد. استودیو حامی ابتدا مسئله، دسترسی‌ها و ریسک‌ها را می‌سنجد.",
      en: "An agent goes beyond a chatbot: with defined permissions it fetches information from allowed sources, works with tools and APIs, and advances part of a process. Studio Hami first assesses the problem, access and risk.",
    },
    solutions: [
      {
        title: { fa: "ایجنت پشتیبانی و پیگیری درخواست‌ها", en: "Support & request-tracking agent" },
        desc: {
          fa: "دسته‌بندی ورودی‌ها، پیشنهاد پاسخ بر پایه دانش تأییدشده و ارجاع موارد حساس به کارشناس؛ بدون تضمین پاسخ درست در همه حالت‌ها.",
          en: "Classifies incoming requests, drafts replies from approved knowledge and routes sensitive cases to an expert; no guarantee of a correct answer in every case.",
        },
      },
      {
        title: { fa: "عامل هوشمند متصل به ابزارهای سازمان", en: "Agent connected to your tools" },
        desc: {
          fa: "بررسی اتصال به CRM، تیکتینگ، تقویم یا APIهای مجاز؛ عملیات فقط در چارچوب نقش‌ها و تأییدهای تعریف‌شده.",
          en: "Connection to CRM, ticketing, calendar or allowed APIs; operations stay within defined roles and approvals.",
        },
      },
      {
        title: { fa: "ایجنت پردازش اسناد و داده", en: "Document & data agent" },
        desc: {
          fa: "استخراج اطلاعات از اسناد، جست‌وجو در منابع سازمان و گزارش اولیه با امکان بازبینی و ارجاع به منبع اصلی.",
          en: "Extracts information from documents, searches organizational sources and drafts reports that stay reviewable and traceable to the original source.",
        },
      },
      {
        title: { fa: "اتوماسیون چندمرحله‌ای با نظارت انسانی", en: "Multi-step automation with human oversight" },
        desc: {
          fa: "هماهنگی چند مرحله از ورودی تا خروجی، همراه با ثبت رخداد، کنترل خطا و تأیید انسانی پیش از اقدامات حساس.",
          en: "Coordinates several steps from input to output, with event logging, error control and human approval before sensitive actions.",
        },
      },
    ],
    process: [
      { fa: "تعریف وظیفه واقعی و معیار موفقیت ایجنت", en: "Define the agent's real task and success criteria" },
      { fa: "بررسی منابع داده، دسترسی، امنیت و هزینه", en: "Assess data sources, access, security and cost" },
      { fa: "ساخت نمونه محدود و آزمایش سناریوهای موفق و ناموفق", en: "Build a limited prototype; test success and failure scenarios" },
      { fa: "اتصال کنترل‌شده به ابزارها، ثبت رویداد و ارزیابی مستمر", en: "Controlled tool integration, event logging and continuous evaluation" },
    ],
    faqs: [
      {
        q: { fa: "تفاوت ایجنت با چت‌بات چیست؟", en: "How is an agent different from a chatbot?" },
        a: { fa: "چت‌بات برای گفت‌وگو طراحی شده؛ ایجنت در صورت مجوز می‌تواند از ابزارها استفاده کند و وظیفه را اجرا کند. همه چت‌بات‌ها ایجنت نیستند و هر مسئله‌ای هم ایجنت نمی‌خواهد.", en: "A chatbot is built for conversation; an agent, when permitted, can use tools and carry out the task. Not every chatbot is an agent, and not every problem needs one." },
      },
      {
        q: { fa: "اتصال به CRM یا سایت فعلی ممکن است؟", en: "Can it connect to our CRM or current site?" },
        a: { fa: "در صورت وجود API یا اتصال امن و مجاز بررسی می‌شود؛ دسترسی‌ها و مسئولیت عملیات باید پیش از اجرا مشخص شوند.", en: "It is evaluated if an API or a secure, permitted connection exists; access and responsibility must be defined before running." },
      },
      {
        q: { fa: "امنیت و خطا چطور مدیریت می‌شود؟", en: "How are security and errors handled?" },
        a: { fa: "اصل کمترین دسترسی، حفاظت داده حساس، ثبت رویداد، محدودیت عملیات و تأیید انسانی؛ هیچ مدلی بدون خطا نیست.", en: "Least-privilege access, protecting sensitive data, event logging, operation limits and human approval; no model is error-free." },
      },
      {
        q: { fa: "هزینه ساخت چقدر است؟", en: "What does building one cost?" },
        a: { fa: "وابسته به تعداد ابزارها، حجم مصرف مدل، کیفیت داده، امنیت، پیچیدگی و پشتیبانی؛ معمولاً با نمونه محدود شروع می‌شود.", en: "It depends on the number of tools, model usage, data quality, security, complexity and support; it usually starts with a limited prototype." },
      },
      {
        q: { fa: "ایجنت برای کارهای تکراری مناسب است؟", en: "Is an agent right for repetitive work?" },
        a: { fa: "بله، اگر فرایند روشن، داده در دسترس و معیار پذیرش مشخص باشد؛ گاهی اتوماسیون ساده ارزان‌تر و مطمئن‌تر از مدل زبانی است.", en: "Yes, when the process is clear, data is available and acceptance criteria are defined; sometimes simple automation is cheaper and more reliable than a language model." },
      },
    ],
    learnMore: [
      { label: { fa: "ایجنت هوش مصنوعی چیست؟", en: "What is an AI agent?" }, to: "/blog/ai-agent-for-business" },
      { label: { fa: "تفاوت چت‌بات و ایجنت AI", en: "Chatbot vs. AI agent" }, to: "/blog/ai-agent-vs-chatbot" },
    ],
  },
  {
    slug: "content",
    order: 5,
    icon: "AudioLines",
    title: {
      fa: "تولید محتوا و سوشال‌مدیا",
      en: "Content & social media",
    },
    short: {
      fa: "محتوای هدفمند برای مخاطب مشخص؛ از شناخت برند تا برنامه‌ریزی، تولید و ارزیابی بازخورد.",
      en: "Purposeful content for a defined audience; from brand understanding to planning, production and feedback evaluation.",
    },
    hero: {
      fa: "محتوای هدفمند برای معرفی بهتر ارزش برند",
      en: "Purposeful content that presents your brand's value",
    },
    intro: {
      fa: "محتوا باید برای مخاطبی مشخص و با هدفی روشن ساخته شود. از شناخت برند تا برنامه‌ریزی، طراحی و ارزیابی بازخورد همراه شما هستیم.",
      en: "Content should be made for a defined audience with a clear purpose. From brand understanding to planning, design and evaluating feedback, we work alongside you.",
    },
    solutions: [
      {
        title: { fa: "استراتژی محتوا", en: "Content strategy" },
        desc: {
          fa: "شناخت مخاطب، انتخاب کانال و موضوع‌های هم‌راستا با مسیر تصمیم مشتری.",
          en: "Knowing the audience, choosing channels and topics aligned with the customer's decision path.",
        },
      },
      {
        title: { fa: "طراحی و تولید محتوای دیجیتال", en: "Digital content design & production" },
        desc: {
          fa: "هماهنگی متن، تصویر و هویت برند برای معرفی شفاف‌تر محصولات و خدمات.",
          en: "Coordinating text, visuals and brand identity so products and services read clearly.",
        },
      },
      {
        title: { fa: "برنامه‌ریزی شبکه‌های اجتماعی", en: "Social media planning" },
        desc: {
          fa: "تقویم انتشار، تعریف شاخص‌های عملکرد و بازبینی بر اساس داده در دسترس.",
          en: "A publishing calendar, defined KPIs and review based on available data.",
        },
      },
    ],
    process: [
      { fa: "شناخت برند و مخاطب", en: "Understand the brand and audience" },
      { fa: "تعریف پیام‌ها و تقویم محتوا", en: "Define messages and the content calendar" },
      { fa: "تولید و بازبینی محتوا", en: "Produce and review content" },
      { fa: "انتشار و تحلیل بازخورد", en: "Publish and analyze feedback" },
    ],
    faqs: [
      {
        q: { fa: "فقط طراحی محتوا هم قابل سفارش است؟", en: "Can we order only content design?" },
        a: { fa: "بله؛ دامنه همکاری می‌تواند یک خدمت مستقل یا ترکیبی از چند خدمت باشد.", en: "Yes; the collaboration scope can be a single standalone service or a bundle." },
      },
      {
        q: { fa: "بازدید یا فروش تضمین می‌شود؟", en: "Are views or sales guaranteed?" },
        a: { fa: "خیر؛ خروجی‌ها و معیارهای ارزیابی در ابتدا روشن می‌شود، اما نتیجه کسب‌وکاری به عوامل متعدد بستگی دارد.", en: "No; deliverables and evaluation metrics are clarified at the start, but business results depend on many factors." },
      },
    ],
  },
  {
    slug: "web-software",
    order: 6,
    icon: "Code2",
    title: {
      fa: "وب یا نرم‌افزار؛ انتخاب مسیر",
      en: "Web or software; choosing a path",
    },
    short: {
      fa: "طراحی سایت و توسعه نرم‌افزار نزدیک اما متفاوت‌اند؛ این راهنما تفاوت‌ها را برای انتخاب درست روشن می‌کند.",
      en: "Website design and software development are close but different; this guide clarifies the difference for the right choice.",
    },
    hero: {
      fa: "کدام مسیر دیجیتال برای کسب‌وکار شما مناسب است؟",
      en: "Which digital path fits your business?",
    },
    intro: {
      fa: "طراحی سایت و توسعه نرم‌افزار نزدیک هم‌اند اما یک چیز نیستند. این صفحه تفاوت‌ها را بررسی می‌کند تا مسیر درست انتخاب شود.",
      en: "Website design and software development are close, but they are not the same thing. This page reviews the differences so the right path gets chosen.",
    },
    solutions: [
      {
        title: { fa: "طراحی سایت شرکتی و فروشگاهی", en: "Corporate & shop websites" },
        desc: {
          fa: "ساختار اطلاعات، محتوای قابل فهم، نمایش موبایل و مسیر ارتباط یا سفارش.",
          en: "Information structure, understandable content, mobile display and a contact or ordering path.",
        },
      },
      {
        title: { fa: "نرم‌افزار اختصاصی", en: "Custom software" },
        desc: {
          fa: "پنل‌ها و ابزارهای فرایندهای خاص با سطح دسترسی، کنترل داده و قابلیت نگهداری.",
          en: "Panels and tools for specific processes, with access levels, data control and maintainability.",
        },
      },
      {
        title: { fa: "نسخه اولیه محصول و SaaS", en: "Product MVP & SaaS" },
        desc: {
          fa: "تعریف محدوده MVP برای اعتبارسنجی ایده و معماری متناسب با رشد آینده.",
          en: "Defining the MVP scope to validate the idea, with architecture that fits future growth.",
        },
      },
    ],
    process: [
      { fa: "تحلیل نیازها و کاربران", en: "Analyze needs and users" },
      { fa: "طراحی تجربه و معماری فنی", en: "Design the experience and technical architecture" },
      { fa: "پیاده‌سازی و تست مرحله‌ای", en: "Implement and test in phases" },
      { fa: "تحویل، آموزش و تعریف پشتیبانی", en: "Deliver, train and define support" },
    ],
    faqs: [
      {
        q: { fa: "سایت برای سئو آماده می‌شود؟", en: "Is the site prepared for SEO?" },
        a: { fa: "ساختار فنی، عنوان‌ها، داده ساختاریافته و نکات سئو در محدوده پروژه قابل تعریف است؛ رتبه مشخصی تضمین نمی‌شود.", en: "Technical structure, headings, structured data and SEO points are definable within the project scope; no specific ranking is guaranteed." },
      },
      {
        q: { fa: "بعد از تحویل امکان توسعه هست؟", en: "Can it be extended after delivery?" },
        a: { fa: "به انتخاب معماری و محدوده قرارداد بستگی دارد و از مرحله طراحی بررسی می‌شود.", en: "It depends on the chosen architecture and contract scope, and is reviewed from the design stage." },
      },
    ],
  },
];

export function serviceBySlug(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug);
}
