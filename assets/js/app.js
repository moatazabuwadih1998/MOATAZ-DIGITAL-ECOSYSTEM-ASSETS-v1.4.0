const translations = {
  ar: {
    skip:"تجاوز إلى المحتوى",navAbout:"من أنا",navFocus:"مجالاتي",navProjects:"المشاريع",navContact:"تواصل",sayHello:"تواصل معي",
    eyebrow:"ملف رقمي مستقل • الأردن",heroHello:"مرحباً، أنا",heroRole:"طالب ومطوّر ومصمم مهتم ببناء تجارب رقمية عملية.",
    heroDescription:"أحوّل الأفكار إلى مواقع وتطبيقات وأدوات رقمية واضحة، خفيفة، وسهلة الاستخدام، مع اهتمام بالأداء وتجربة المستخدم.",
    viewWork:"استكشف أعمالي",moreAbout:"اعرف المزيد",metaOne:"تفكير عملي",metaTwo:"تصميم واضح",metaThree:"تنفيذ خفيف",
    introStrip:"أؤمن أن أفضل الحلول هي التي تنجز المطلوب بأقل تعقيد ممكن.",aboutEyebrow:"نبذة مختصرة",aboutTitle:"أبني الأشياء الرقمية <span>بهدف واضح.</span>",
    aboutLead:"أهتم بالتقنية التي تحل مشكلة حقيقية، وبالتصميم الذي يجعل استخدامها أسهل.",
    aboutText:"أعمل على استكشاف وتطوير مشاريع الويب والتطبيقات، وأجرب أدوات الذكاء الاصطناعي، وأهتم بتفاصيل الواجهة والأداء والتوافق مع الأجهزة. أفضّل الحلول المباشرة القابلة للصيانة والتطوير.",
    focusEyebrow:"مجالات الاهتمام",focusTitle:"مساحات أعمل على تطويرها.",focusWeb:"تطوير الويب",focusWebText:"مواقع وتطبيقات ويب سريعة، متجاوبة، وقابلة للتطوير.",
    focusDesign:"التصميم وتجربة المستخدم",focusDesignText:"واجهات منظمة وتجارب استخدام مفهومة ومتسقة.",focusAI:"أدوات الذكاء الاصطناعي",focusAIText:"استكشاف الأدوات الذكية ودمجها في حلول مفيدة.",
    focusAndroid:"التطبيقات والأدوات",focusAndroidText:"منتجات رقمية عملية تراعي الأداء وسهولة الوصول.",
    projectsEyebrow:"مختارات من العمل",projectsTitle:"مشاريع وأفكار قيد التطوير.",projectsNote:"نماذج من مساحة العمل الرقمية",
    contactEyebrow:"لنبدأ محادثة",contactTitle:"لديك فكرة؟<br><span>دعنا نطوّرها.</span>",contactText:"للتعاون أو تبادل الأفكار حول مشروع رقمي، يمكنك التواصل عبر القنوات التي ستُضاف هنا.",
    contactButton:"تابعني على GitHub",privacyLink:"الخصوصية",rights:"جميع الحقوق محفوظة.",backTop:"العودة للأعلى ↑",projectStatus:"قيد التطوير"
  },
  en: {
    skip:"Skip to content",navAbout:"About",navFocus:"Focus",navProjects:"Projects",navContact:"Contact",sayHello:"Say hello",
    eyebrow:"Independent digital profile • Jordan",heroHello:"Hello, I'm",heroRole:"Student, developer, and designer focused on practical digital experiences.",
    heroDescription:"I turn ideas into clear, lightweight, and useful websites, apps, and digital tools—with attention to performance and user experience.",
    viewWork:"Explore my work",moreAbout:"More about me",metaOne:"Practical thinking",metaTwo:"Clear design",metaThree:"Lean execution",
    introStrip:"I believe the best solutions get the job done with the least necessary complexity.",aboutEyebrow:"A little about me",aboutTitle:"Building digital things <span>with purpose.</span>",
    aboutLead:"I care about technology that solves real problems and design that makes it easier to use.",
    aboutText:"I explore and develop web and app projects, experiment with AI tools, and pay attention to interface details, performance, and device compatibility. I prefer straightforward solutions that are maintainable and ready to evolve.",
    focusEyebrow:"Areas of interest",focusTitle:"Fields I'm actively exploring.",focusWeb:"Web development",focusWebText:"Fast, responsive, and maintainable websites and web apps.",
    focusDesign:"UI / UX design",focusDesignText:"Organized interfaces and clear, consistent user journeys.",focusAI:"AI tools",focusAIText:"Exploring intelligent tools and turning them into useful solutions.",
    focusAndroid:"Apps & utilities",focusAndroidText:"Practical digital products built with performance and access in mind.",
    projectsEyebrow:"Selected work",projectsTitle:"Projects and ideas in progress.",projectsNote:"A snapshot of my digital workspace",
    contactEyebrow:"Start a conversation",contactTitle:"Have an idea?<br><span>Let's build it.</span>",contactText:"For collaboration or exchanging ideas about a digital project, reach out through the channels that will be added here.",
    contactButton:"Find me on GitHub",privacyLink:"Privacy",rights:"All rights reserved.",backTop:"Back to top ↑",projectStatus:"IN PROGRESS"
  }
};

const projects = [
  {name:"TS•AI Studio",type:"AI / PWA",symbol:"✳",ar:"مساحة أدوات ذكية لمعالجة النصوص والصور، مع التركيز على الخصوصية والعمل المحلي.",en:"A smart workspace for text and image utilities, designed with privacy and local-first workflows in mind."},
  {name:"ICONATY",type:"WEB / DESIGN",symbol:"◈",ar:"منصة للبحث عن الأيقونات وتنظيمها واستكشافها ضمن تجربة استخدام بسيطة.",en:"An icon discovery platform for searching, organizing, and exploring icons through a simple interface."},
  {name:"QALAM AI",type:"AI / WRITING",symbol:"✎",ar:"مفهوم مساعد كتابة عربي لتحسين النصوص وتنظيمها مع الحفاظ على معناها.",en:"An Arabic writing assistant concept for refining and structuring text while preserving its meaning."},
  {name:"PrimePlay",type:"ANDROID / MEDIA",symbol:"▷",ar:"مشروع تطبيق أندرويد لتجربة تشغيل وسائط منظمة وخفيفة.",en:"An Android app concept for a streamlined and lightweight media playback experience."},
  {name:"QR Ai Smart",type:"UTILITY / WEB",symbol:"▦",ar:"أداة لإنشاء رموز QR وتخصيصها ضمن واجهة مباشرة وسهلة.",en:"A utility for generating and customizing QR codes through a direct, easy-to-use interface."},
  {name:"Digital Tools Ecosystem",type:"DIGITAL PRODUCTS",symbol:"⌘",ar:"رؤية لمنصة موحدة تجمع أدوات رقمية عملية في مساحة واحدة.",en:"A unified platform vision bringing practical digital tools together in one place."}
];

const languageToggle = document.querySelector("#languageToggle");
const themeToggle = document.querySelector("#themeToggle");
let language = localStorage.getItem("ma-language") || "ar";

function renderProjects() {
  const grid = document.querySelector("#projectsGrid");
  if (!grid) return;
  grid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <div class="project-top"><span class="project-symbol" aria-hidden="true">${project.symbol}</span><span class="project-status">${translations[language].projectStatus}</span></div>
      <h3>${project.name}</h3>
      <p>${project[language]}</p>
      <span class="project-type">${project.type}</span>
    </article>`).join("");
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.body.dir = document.documentElement.dir;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[next][key]) element.innerHTML = translations[next][key];
  });
  languageToggle.textContent = next === "ar" ? "EN" : "ع";
  languageToggle.setAttribute("aria-label", next === "ar" ? "Switch to English" : "التبديل إلى العربية");
  localStorage.setItem("ma-language", next);
  renderProjects();
}

languageToggle?.addEventListener("click", () => setLanguage(language === "ar" ? "en" : "ar"));
themeToggle?.addEventListener("click", () => {
  const light = document.body.classList.toggle("light");
  localStorage.setItem("ma-theme", light ? "light" : "dark");
  themeToggle.textContent = light ? "☼" : "◐";
  themeToggle.setAttribute("aria-pressed", String(light));
});

if (localStorage.getItem("ma-theme") === "light") {
  document.body.classList.add("light");
  if (themeToggle) { themeToggle.textContent = "☼"; themeToggle.setAttribute("aria-pressed", "true"); }
}
document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage(language);

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}