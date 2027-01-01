
const translations = {
  ar: {
    brand: "مِداد",
    home: "الرئيسية",
    tools: "الأدوات",
    about: "عن مِداد",
    heroTag: "مساحتك الإبداعية للكتابة",
    heroTitle: 'حوّل أفكارك إلى <span>محتوى يستحق أن يُقرأ.</span>',
    heroText: "استوديو ذكي يساعدك على كتابة السكريبتات وصناعة الأفكار وتجهيز محتوى احترافي بسهولة.",
    heroButton: "اكتشف الأدوات",
    toolsTag: "اكتشف إمكانيات مِداد",
    toolsTitle: "كل أدواتك الإبداعية في مكان واحد",
    toolsText: "اختر الأداة المناسبة وابدأ في تحويل أفكارك إلى محتوى.",
    popular: "الأكثر استخدامًا",
    scriptTitle: "كاتب السكريبت",
    scriptText: "حوّل فكرتك إلى سكريبت فيديو منظم وجاهز للتقديم.",
    hookTitle: "صانع الـ Hook",
    hookText: "أنشئ افتتاحيات تجذب الانتباه من أول ثانية.",
    ideasTitle: "مولّد الأفكار",
    ideasText: "اكتشف أفكار محتوى جديدة تناسب مجالك.",
    titlesTitle: "مولّد العناوين",
    titlesText: "اكتب عناوين واضحة وجذابة لمحتواك.",
    captionTitle: "صانع الكابشن",
    captionText: "جهّز منشورات وكابشنات مناسبة لمنصات التواصل.",
    rewriteTitle: "تحسين النصوص",
    rewriteText: "أعد صياغة كتاباتك وحسّن أسلوبها ووضوحها.",
    tryTool: "جرّب الأداة ←",
    aboutTag: "عن مِداد",
    aboutTitle: "فكرتك هي البداية، ومِداد يساعدك في الباقي.",
    aboutText: "مكان واحد يجمع أدوات الكتابة وصناعة المحتوى، لتقضي وقتًا أقل في التحضير ووقتًا أكثر في الإبداع.",
    footerText: "جزء من عائلة رَف الإبداعية.",
    enterDetails: "أدخل التفاصيل",
    topic: "موضوع المحتوى",
    topicPlaceholder: "اكتب فكرتك هنا...",
    platform: "المنصة",
    youtube: "YouTube",
    tiktok: "TikTok",
    instagram: "Instagram",
    facebook: "Facebook",
    tone: "أسلوب الكتابة",
    professional: "احترافي",
    casual: "بسيط وودود",
    exciting: "حماسي",
    educational: "تعليمي",
    length: "طول المحتوى",
    short: "قصير",
    medium: "متوسط",
    long: "طويل",
    generate: "إنشاء المحتوى",
    result: "النتيجة",
    resultPlaceholder: "ستظهر النتيجة هنا...",
    copy: "نسخ النتيجة",
    copied: "تم النسخ!",
    required: "من فضلك اكتب موضوع المحتوى أولًا.",
    comingSoon: "الأداة جاهزة للتصميم، وسيتم تفعيل الذكاء الاصطناعي عند ربط الخدمة.",
    back: "إغلاق"
  },

  en: {
    brand: "Medad",
    home: "Home",
    tools: "Tools",
    about: "About",
    heroTag: "Your creative writing space",
    heroTitle: 'Turn your ideas into <span>content worth reading.</span>',
    heroText: "A smart studio that helps you write scripts, generate ideas, and create professional content with ease.",
    heroButton: "Explore Tools",
    toolsTag: "Discover Medad",
    toolsTitle: "All your creative tools in one place",
    toolsText: "Choose the right tool and start turning your ideas into content.",
    popular: "Most Popular",
    scriptTitle: "Script Writer",
    scriptText: "Turn your idea into a structured video script.",
    hookTitle: "Hook Maker",
    hookText: "Create attention-grabbing openings from the first second.",
    ideasTitle: "Idea Generator",
    ideasText: "Discover fresh content ideas for your niche.",
    titlesTitle: "Title Generator",
    titlesText: "Write clear and engaging titles for your content.",
    captionTitle: "Caption Maker",
    captionText: "Create social media posts and captions.",
    rewriteTitle: "Text Improver",
    rewriteText: "Rewrite your text and improve its style and clarity.",
    tryTool: "Try Tool →",
    aboutTag: "About Medad",
    aboutTitle: "Your idea is the beginning. Medad helps with the rest.",
    aboutText: "One place for writing and content creation tools, so you spend less time preparing and more time creating.",
    footerText: "Part of the Raff creative family.",
    enterDetails: "Enter Details",
    topic: "Content Topic",
    topicPlaceholder: "Write your idea here...",
    platform: "Platform",
    youtube: "YouTube",
    tiktok: "TikTok",
    instagram: "Instagram",
    facebook: "Facebook",
    tone: "Writing Style",
    professional: "Professional",
    casual: "Friendly & Casual",
    exciting: "Exciting",
    educational: "Educational",
    length: "Content Length",
    short: "Short",
    medium: "Medium",
    long: "Long",
    generate: "Generate Content",
    result: "Result",
    resultPlaceholder: "Your result will appear here...",
    copy: "Copy Result",
    copied: "Copied!",
    required: "Please enter a content topic first.",
    comingSoon: "The tool interface is ready. AI generation will be activated once your service is connected.",
    back: "Close"
  }
};

let currentLanguage = localStorage.getItem("medad_language") || "ar";
let activeTool = null;

const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");
const modal = document.getElementById("toolModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

const toolNames = {
  script: "scriptTitle",
  hook: "hookTitle",
  ideas: "ideasTitle",
  titles: "titlesTitle",
  caption: "captionTitle",
  rewrite: "rewriteTitle"
};

const toolDescriptions = {
  script: "scriptText",
  hook: "hookText",
  ideas: "ideasText",
  titles: "titlesText",
  caption: "captionText",
  rewrite: "rewriteText"
};

function t(key) {
  return translations[currentLanguage][key] || key;
}

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("medad_language", language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-t]").forEach(element => {
    const key = element.dataset.t;

    if (translations[language][key]) {
      element.innerHTML = translations[language][key];
    }
  });

  document.querySelectorAll("[data-ph]").forEach(element => {
    const key = element.dataset.ph;

    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  languageToggle.textContent = language === "ar" ? "EN" : "AR";

  if (activeTool && modal.classList.contains("active")) {
    openTool(activeTool);
  }
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("active");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active");
  });
});

document.querySelectorAll(".tool-link").forEach(button => {
  button.addEventListener("click", () => {
    openTool(button.dataset.tool);
  });
});

function openTool(tool) {
  activeTool = tool;

  const title = t(toolNames[tool]);
  const description = t(toolDescriptions[tool]);

  modalContent.innerHTML = `
    <span class="section-tag">${t("enterDetails")}</span>
    <h2>${title}</h2>
    <p>${description}</p>

    <form id="toolForm" class="tool-form">
      <label for="topic">${t("topic")}</label>
      <textarea id="topic" placeholder="${t("topicPlaceholder")}" required></textarea>

      <label for="platform">${t("platform")}</label>
      <select id="platform">
        <option value="YouTube">${t("youtube")}</option>
        <option value="TikTok">${t("tiktok")}</option>
        <option value="Instagram">${t("instagram")}</option>
        <option value="Facebook">${t("facebook")}</option>
      </select>

      <label for="tone">${t("tone")}</label>
      <select id="tone">
        <option value="professional">${t("professional")}</option>
        <option value="casual">${t("casual")}</option>
        <option value="exciting">${t("exciting")}</option>
        <option value="educational">${t("educational")}</option>
      </select>

      <label for="length">${t("length")}</label>
      <select id="length">
        <option value="short">${t("short")}</option>
        <option value="medium" selected>${t("medium")}</option>
        <option value="long">${t("long")}</option>
      </select>

      <button type="submit" class="primary-btn generate-btn">
        ${t("generate")}
      </button>
    </form>

    <div class="result-box" id="resultBox">
      <h3>${t("result")}</h3>
      <div class="result-content" id="resultContent">${t("resultPlaceholder")}</div>
      <button type="button" class="tool-link" id="copyResult">${t("copy")}</button>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  document.getElementById("toolForm").addEventListener("submit", handleGenerate);
  document.getElementById("copyResult").addEventListener("click", copyResult);
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
  activeTool = null;
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

async function handleGenerate(event) {
  event.preventDefault();

  const topic = document.getElementById("topic").value.trim();
  const platform = document.getElementById("platform").value;
  const tone = document.getElementById("tone").value;
  const length = document.getElementById("length").value;

  if (!topic) {
    alert(t("required"));
    return;
  }

  const resultContent = document.getElementById("resultContent");

  resultContent.textContent = t("comingSoon");

  /*
    هنا سيتم ربط خدمة الذكاء الاصطناعي الخاصة بك لاحقًا.

    مهم:
    لا تضع مفتاح API سريًا داخل هذا الملف.
    الأفضل أن يتم الاتصال بخدمة AI من خلال API route
    أو Backend آمن على Vercel.
  */

  console.log({
    tool: activeTool,
    topic,
    platform,
    tone,
    length,
    language: currentLanguage
  });
}

async function copyResult() {
  const result = document.getElementById("resultContent").textContent;

  try {
    await navigator.clipboard.writeText(result);

    const button = document.getElementById("copyResult");
    button.textContent = t("copied");

    setTimeout(() => {
      button.textContent = t("copy");
    }, 1600);
  } catch {
    alert("Copy is not available in this browser.");
  }
}

setLanguage(currentLanguage);

