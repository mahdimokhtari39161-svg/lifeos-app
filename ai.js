(() => {
  "use strict";

  const API_BASE = String(window.LIFEOS_AI_API_URL || "").trim().replace(/\/+$/, "");
  const APP_STORE = "lifeos-v1";
  const $ = (id) => document.getElementById(id);

  const words = {
    fa: {
      backHome: "بازگشت به LifeOS",
      heroTitle: "از فکرهای شلوغ تا برنامه‌ی روشن",
      heroDesc: "هدفت را بنویس؛ دستیار هوشمند آن را به چند قدم واقعی و قابل انجام تبدیل می‌کند.",
      stepOne: "مرحله ۱", requestTitle: "چه کاری می‌خواهی انجام بدهی؟",
      requestLabel: "درخواست یا هدف تو",
      requestPlaceholder: "مثلاً: امروز ۳ ساعت وقت دارم؛ خرید، ورزش و آماده‌کردن یک ارائه را هم باید انجام بدهم.",
      tryExample: "مثال:", useContextTitle: "از کارها و عادت‌های LifeOS من هم استفاده کن",
      useContextDesc: "فقط عنوان کارها و عادت‌ها ارسال می‌شود؛ یادداشت‌ها و اطلاعات مالی ارسال نمی‌شوند.",
      makePlan: "✦ ساخت برنامه با هوش مصنوعی", privacyLine: "کلید AI در سرور نگهداری می‌شود. اطلاعاتت فقط با انتخاب خودت برای برنامه‌ریزی فرستاده می‌شود.",
      connectionTitle: "وضعیت اتصال هوش مصنوعی", notConfigured: "اتصال سرور AI هنوز تنظیم نشده است.",
      setupHint: "پس از استقرار API و ثبت کلید در متغیرهای محیطی سرور، آدرس API را در ai-config.js قرار بده.",
      goodPromptTitle: "برای نتیجه بهتر", tipOne: "مدت زمانی را که در اختیار داری مشخص کن.",
      tipTwo: "کارهای ضروری و مهلت‌ها را بنویس.", tipThree: "برنامه واقع‌بینانه بخواه، نه فشرده و غیرممکن.",
      stepTwo: "مرحله ۲", yourPlan: "برنامه پیشنهادی تو", addSelected: "افزودن کارهای انتخاب‌شده به LifeOS",
      reviewNote: "قبل از ذخیره، پیشنهادها را بررسی و انتخاب کن.", disclaimer: "پیشنهادهای هوش مصنوعی را پیش از اجرا بررسی کن.",
      ready: "اتصال Groq فعال است؛ آماده ساخت برنامه هستیم.", serverNoKey: "سرور روشن است، اما کلید Groq هنوز در تنظیمات Render ثبت نشده است.", healthFailed: "ارتباط با سرور برقرار نشد؛ وضعیت Render را بررسی کن.", missing: "آدرس سرور AI تنظیم نشده است. ابتدا بک‌اند را مستقر کن.",
      enterGoal: "اول درخواستت را بنویس.", loading: "در حال ساخت برنامه…", requestFailed: "ساخت برنامه انجام نشد. اتصال API را بررسی کن.",
      serverUnavailable: "سرور هوش مصنوعی در دسترس نیست یا کلید API تنظیم نشده است.",
      priorityHigh: "اولویت بالا", priorityMedium: "اولویت متوسط", priorityLow: "اولویت پایین",
      minutes: "دقیقه", saved: "کار انتخاب‌شده به فهرست کارهای LifeOS اضافه شد.",
      nothingSelected: "حداقل یک کار را انتخاب کن.", addedCount: " کار به LifeOS اضافه شد."
    },
    en: {
      backHome: "Back to LifeOS", heroTitle: "Turn a busy mind into a clear plan",
      heroDesc: "Describe your goal and let AI break it into realistic, actionable steps.",
      stepOne: "STEP 1", requestTitle: "What do you want to get done?", requestLabel: "Your request or goal",
      requestPlaceholder: "Example: I have three hours today. I need to shop, exercise, and prepare a presentation.",
      tryExample: "Try:", useContextTitle: "Use my LifeOS tasks and habits too",
      useContextDesc: "Only task and habit titles are sent. Notes and financial data are never sent.",
      makePlan: "✦ Build an AI plan", privacyLine: "Your AI key stays on the server. Your context is sent only when you opt in.",
      connectionTitle: "AI connection", notConfigured: "The AI server has not been configured yet.",
      setupHint: "Deploy the API and add its URL to ai-config.js. Keep the API key in server environment variables.",
      goodPromptTitle: "Get better results", tipOne: "Tell the assistant how much time you have.",
      tipTwo: "Include urgent tasks and deadlines.", tipThree: "Ask for a realistic plan, not an impossible schedule.",
      stepTwo: "STEP 2", yourPlan: "Your suggested plan", addSelected: "Add selected tasks to LifeOS",
      reviewNote: "Review and select suggestions before saving.", disclaimer: "Review AI suggestions before acting on them.",
      ready: "Groq is connected and ready to build a plan.", serverNoKey: "The server is online, but the Groq key has not been added in Render yet.", healthFailed: "Could not reach the API server. Check the Render service.", missing: "The AI server URL is not set. Deploy the backend first.",
      enterGoal: "Write your request first.", loading: "Building your plan…", requestFailed: "Could not build the plan. Check the API connection.",
      serverUnavailable: "The AI server is unavailable or its API key is not configured.",
      priorityHigh: "High priority", priorityMedium: "Medium priority", priorityLow: "Low priority",
      minutes: "min", saved: "Selected tasks were added to LifeOS.",
      nothingSelected: "Select at least one task.", addedCount: " tasks added to LifeOS."
    },
    ar: {
      backHome: "العودة إلى LifeOS", heroTitle: "حوّل أفكارك المزدحمة إلى خطة واضحة",
      heroDesc: "اكتب هدفك ودع الذكاء الاصطناعي يقسمه إلى خطوات واقعية.",
      stepOne: "الخطوة ١", requestTitle: "ما الذي تريد إنجازه؟", requestLabel: "طلبك أو هدفك",
      requestPlaceholder: "مثال: لدي ثلاث ساعات اليوم وأريد التسوق والرياضة والاستعداد لاجتماع.",
      tryExample: "مثال:", useContextTitle: "استخدم مهامي وعاداتي في LifeOS أيضاً",
      useContextDesc: "يتم إرسال عناوين المهام والعادات فقط. لا يتم إرسال الملاحظات أو البيانات المالية.",
      makePlan: "✦ أنشئ خطة بالذكاء الاصطناعي", privacyLine: "يبقى مفتاح AI على الخادم ولا تُرسل بياناتك إلا عند اختيارك.",
      connectionTitle: "اتصال الذكاء الاصطناعي", notConfigured: "لم يتم إعداد خادم الذكاء الاصطناعي بعد.",
      setupHint: "انشر API وأضف عنوانه إلى ai-config.js. احتفظ بالمفتاح في متغيرات الخادم.",
      goodPromptTitle: "لنتائج أفضل", tipOne: "حدد الوقت المتاح لديك.",
      tipTwo: "اكتب المهام العاجلة والمواعيد النهائية.", tipThree: "اطلب خطة واقعية.",
      stepTwo: "الخطوة ٢", yourPlan: "خطتك المقترحة", addSelected: "أضف المهام المحددة إلى LifeOS",
      reviewNote: "راجع الاقتراحات وحددها قبل الحفظ.", disclaimer: "راجع اقتراحات الذكاء الاصطناعي قبل تنفيذها.",
      ready: "اتصال Groq جاهز لإنشاء الخطة.", serverNoKey: "الخادم يعمل، لكن مفتاح Groq لم تتم إضافته في Render بعد.", healthFailed: "تعذر الاتصال بالخادم. تحقق من خدمة Render.", missing: "عنوان خادم AI غير مضبوط. انشر الخادم أولاً.",
      enterGoal: "اكتب طلبك أولاً.", loading: "جارٍ إعداد الخطة…", requestFailed: "تعذر إعداد الخطة. تحقق من اتصال API.",
      serverUnavailable: "خادم AI غير متاح أو لم يتم إعداد مفتاح API.",
      priorityHigh: "أولوية عالية", priorityMedium: "أولوية متوسطة", priorityLow: "أولوية منخفضة",
      minutes: "دقيقة", saved: "تمت إضافة المهام المحددة إلى LifeOS.",
      nothingSelected: "حدد مهمة واحدة على الأقل.", addedCount: " مهام أضيفت إلى LifeOS."
    }
  };

  function readAppState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(APP_STORE) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  const appState = readAppState();
  const language = ["fa", "en", "ar"].includes(appState.lang) ? appState.lang : "fa";
  const t = (key) => words[language][key] || words.en[key] || key;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "en" ? "ltr" : "rtl";
  $("languagePill").textContent = language.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (words[language][key]) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (words[language][key]) el.placeholder = t(key);
  });

  function setStatus(message, ready) {
    $("apiStatus").textContent = message;
    $("statusDot").classList.toggle("ready", Boolean(ready));
  }

  async function checkApiStatus() {
    if (!API_BASE) {
      setStatus(t("missing"), false);
      return;
    }
    try {
      const response = await fetch(API_BASE + "/health", { method: "GET", cache: "no-store" });
      const health = await response.json().catch(() => ({}));
      if (!response.ok || health.ok !== true) throw new Error(t("healthFailed"));
      setStatus(health.aiConfigured ? t("ready") : t("serverNoKey"), Boolean(health.aiConfigured));
    } catch (_) {
      setStatus(t("healthFailed"), false);
    }
  }
  checkApiStatus();

  function safeContext() {
    const state = readAppState();
    const tasks = Array.isArray(state.tasks) ? state.tasks : [];
    const habits = Array.isArray(state.habits) ? state.habits : [];
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("-");
    return {
      tasks: tasks.filter((item) => item && !item.done && typeof item.title === "string")
        .slice(0, 20).map((item) => ({ title: item.title.slice(0, 120), done: false })),
      habits: habits.filter((item) => item && typeof item.title === "string")
        .slice(0, 12).map((item) => ({ title: item.title.slice(0, 100), doneToday: item.doneOn === today }))
    };
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function priorityLabel(priority) {
    if (priority === "high") return t("priorityHigh");
    if (priority === "low") return t("priorityLow");
    return t("priorityMedium");
  }

  let currentTasks = [];

  function showPlan(plan) {
    const summary = typeof plan.summary === "string" ? plan.summary : "";
    currentTasks = Array.isArray(plan.tasks) ? plan.tasks.slice(0, 12) : [];
    $("planSummary").textContent = summary;
    $("suggestions").innerHTML = currentTasks.map((task, index) => {
      const priority = ["high", "medium", "low"].includes(task.priority) ? task.priority : "medium";
      const minutes = Number.isFinite(Number(task.estimated_minutes)) ? Math.max(5, Math.min(240, Number(task.estimated_minutes))) : 25;
      const note = typeof task.note === "string" ? task.note : "";
      const priorityClass = priority === "high" ? "high" : priority === "low" ? "low" : "";
      return '<label class="suggestion">' +
        '<input type="checkbox" data-suggestion-index="' + index + '" checked>' +
        '<span class="suggestion-main">' +
          '<span class="suggestion-title">' + esc(task.title || "") + '</span>' +
          (note ? '<span class="suggestion-note">' + esc(note) + '</span>' : "") +
          '<span class="suggestion-meta"><span class="meta-pill ' + priorityClass + '">' + esc(priorityLabel(priority)) + '</span>' +
          '<span class="meta-pill">' + minutes + " " + esc(t("minutes")) + '</span></span>' +
        '</span></label>';
    }).join("");

    $("resultCard").hidden = false;
    $("saveStatus").textContent = "";
    $("addTasksButton").hidden = currentTasks.length === 0;
    $("resultCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("plannerForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const goal = $("goalInput").value.trim();
    if (!goal) {
      setStatus(t("enterGoal"), false);
      return;
    }
    if (!API_BASE) {
      setStatus(t("missing"), false);
      return;
    }

    const includeContext = $("useContext").checked;
    const context = includeContext ? safeContext() : { tasks: [], habits: [] };
    const button = $("submitButton");
    button.disabled = true;
    button.querySelector("span").textContent = t("loading");
    $("saveStatus").textContent = "";
    setStatus(t("loading"), true);

    try {
      const response = await fetch(API_BASE + "/api/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify({ goal, language, context })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) throw new Error(t("serverUnavailable"));
        throw new Error(payload.error || t("requestFailed"));
      }
      if (!payload.plan || !Array.isArray(payload.plan.tasks)) throw new Error(t("requestFailed"));
      showPlan(payload.plan);
      setStatus(t("ready"), true);
    } catch (error) {
      setStatus(error && error.message ? error.message : t("requestFailed"), false);
    } finally {
      button.disabled = false;
      button.querySelector("span").textContent = t("makePlan");
    }
  });

  document.querySelectorAll("[data-example]").forEach((button) => {
    button.addEventListener("click", () => {
      $("goalInput").value = button.dataset.example || "";
      $("goalInput").focus();
    });
  });

  $("addTasksButton").addEventListener("click", () => {
    const selected = Array.from(document.querySelectorAll("[data-suggestion-index]:checked"))
      .map((input) => currentTasks[Number(input.dataset.suggestionIndex)])
      .filter((task) => task && typeof task.title === "string" && task.title.trim());
    if (!selected.length) {
      $("saveStatus").textContent = t("nothingSelected");
      return;
    }

    const state = readAppState();
    state.tasks = Array.isArray(state.tasks) ? state.tasks : [];
    const existing = new Set(state.tasks.map((task) => String(task.title || "").trim().toLowerCase()));
    const additions = selected.filter((task) => !existing.has(task.title.trim().toLowerCase()));
    additions.forEach((task, index) => {
      state.tasks.unshift({
        id: "ai-" + Date.now().toString(36) + "-" + index + "-" + Math.random().toString(36).slice(2, 7),
        title: task.title.trim().slice(0, 120),
        done: false,
        at: Date.now(),
        createdLabel: language === "fa" ? "امروز" : language === "ar" ? "اليوم" : "Today"
      });
    });
    try {
      localStorage.setItem(APP_STORE, JSON.stringify(state));
      $("saveStatus").textContent = additions.length + t("addedCount");
    } catch (_) {
      $("saveStatus").textContent = "Could not save tasks in this browser.";
    }
  });
})();