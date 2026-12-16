(() => {
  "use strict";

  const API_BASE = String(window.LIFEOS_AI_API_URL || "").trim().replace(/\/+$/, "");
  const APP_STORE = "lifeos-v1";
  const $ = (id) => document.getElementById(id);
  const words = {
    fa: {
      backHome:"بازگشت به LifeOS",installApp:"نصب اپلیکیشن",happyTag:"حال خوب، برنامه روشن",
      heroTitle:"روزت را با حس خوب شروع کن",heroDesc:"هدفت را بنویس؛ یک برنامه واقعی و قابل انجام تحویل بگیر، قدم‌به‌قدم پیش برو و موفقیت‌های کوچک را جشن بگیر.",
      stepOne:"مرحله ۱ · شروع تازه",requestTitle:"امروز دوست داری به چه چیزی برسی؟",requestLabel:"درخواست یا هدف تو",
      requestPlaceholder:"مثلاً: امروز ۳ ساعت وقت دارم؛ می‌خواهم درس بخوانم، ورزش کنم و به کارهای شخصی برسم.",
      tryExample:"از این‌ها شروع کن:",exampleToday:"برنامه امروز",exampleHabit:"عادت تازه",exampleSort:"مرتب‌کردن ذهن",time30:"۳۰ دقیقه",time60:"۱ ساعت",time90:"۱.۵ ساعت",time120:"۲ ساعت",time180:"۳ ساعت",time240:"۴ ساعت",time300:"۵ ساعت",time480:"تمام روز",timer25:"۲۵ دقیقه",timer50:"۵۰ دقیقه",timeAvailable:"چقدر وقت داری؟",energyLevel:"انرژی امروزت چطوره؟",
      energyLow:"کم؛ برنامه سبک",energyNormal:"معمولی؛ متعادل",energyHigh:"زیاد؛ آماده پیشرفت",
      planMode:"تمرکز اصلی برنامه",modeBalanced:"متعادل؛ ترکیبی از همه‌چیز",modeWork:"کار و بهره‌وری",modeStudy:"یادگیری و مطالعه",modeWellbeing:"سلامت و حال خوب",
      useContextTitle:"از کارها و عادت‌های LifeOS من هم استفاده کن",useContextDesc:"فقط عنوان کارها و عادت‌ها ارسال می‌شود؛ یادداشت‌ها و اطلاعات مالی ارسال نمی‌شوند.",
      includeBreaks:"بین کارها استراحت کوتاه بگذار",breakDesc:"برنامه با زمان تنفس و انرژی پایدار چیده می‌شود.",
      makePlan:"✦ برنامه قشنگ امروز من را بساز",privacyLine:"کلید AI در سرور می‌ماند. اطلاعاتت فقط با انتخاب خودت برای برنامه‌ریزی فرستاده می‌شود.",
      connectionTitle:"وضعیت دستیار هوشمند",checking:"در حال بررسی اتصال…",statusHelp:"وضعیت اتصال به‌صورت خودکار بررسی می‌شود.",
      focusMode:"زمان تمرکز",focusTitle:"یک قدم، با تمرکز",focusDesc:"یک بازه کوتاه انتخاب کن و فقط روی همان کار بمان.",
      startTimer:"شروع تمرکز",pauseTimer:"مکث",resumeTimer:"ادامه",timerReady:"وقتی آماده‌ای، شروع کن 🌼",timerRunning:"عالی پیش می‌روی؛ فقط روی همین کار بمان.",timerPaused:"کمی مکث؛ هر وقت آماده بودی ادامه بده.",timerDone:"آفرین! یک جلسه تمرکز کامل شد 🎉",
      goodPromptTitle:"ترفندهای یک روز بهتر",tipOne:"مدت زمانی را که در اختیار داری مشخص کن.",tipTwo:"کارهای ضروری و مهلت‌ها را بنویس.",tipThree:"برنامه واقع‌بینانه بخواه، نه فشرده و غیرممکن.",
      stepTwo:"مرحله ۲ · وقت درخشیدن",yourPlan:"برنامه پیشنهادی تو",selectedTasks:"کارهای انتخاب‌شده",estimatedTime:"زمان تخمینی",timeBudget:"زمان در دسترس",
      chooseTasks:"قدم‌هایی که می‌خواهی انجام بدهی",selectAll:"انتخاب همه",selectNone:"هیچ‌کدام",addSelected:"افزودن کارهای انتخاب‌شده به LifeOS",
      copyPlan:"کپی برنامه",reviewNote:"قبل از ذخیره، پیشنهادها را بررسی و انتخاب کن.",disclaimer:"پیشنهادهای هوش مصنوعی را پیش از اجرا بررسی کن.",
      ready:"اتصال Groq فعال است؛ آماده ساخت برنامه هستیم.",serverNoKey:"سرور روشن است، اما کلید Groq هنوز در تنظیمات Render ثبت نشده است.",
      healthFailed:"ارتباط با سرور برقرار نشد؛ وضعیت Render را بررسی کن.",missing:"آدرس سرور AI تنظیم نشده است.",
      enterGoal:"اول درخواستت را بنویس.",loading:"در حال ساخت برنامه…",requestFailed:"ساخت برنامه انجام نشد. دوباره تلاش کن.",
      serverUnavailable:"سرور هوش مصنوعی در دسترس نیست یا کلید API تنظیم نشده است.",
      priorityHigh:"اولویت بالا",priorityMedium:"اولویت متوسط",priorityLow:"اولویت پایین",
      minutes:"دقیقه",saved:"کارهای انتخاب‌شده به فهرست LifeOS اضافه شدند.",nothingSelected:"حداقل یک کار را انتخاب کن.",
      addedCount:" کار جدید اضافه شد.",noNewTasks:"این کارها از قبل در فهرستت بودند.",copyDone:"برنامه کپی شد.",copyFailed:"کپی برنامه در این مرورگر پشتیبانی نشد.",
      yourJourney:"مسیر پیشرفت تو",recentPlans:"برنامه‌های اخیر",historyLocal:"فقط روی همین دستگاه ذخیره می‌شوند",
      noHistory:"هنوز برنامه‌ای نساخته‌ای؛ اولین برنامه‌ات را همین‌جا بساز.",historyTasks:"کار",historyMinutes:"دقیقه",
      timePrefix:"زمان در دسترس: ",energyPrefix:"انرژی: ",modePrefix:"تمرکز: ",breakOn:"با استراحت‌های کوتاه",breakOff:"بدون زمان استراحت",
      allDay:"تمام روز",focusSessions:"جلسه امروز",installHelp:"برای نصب اپ، منوی مرورگر را باز کن و گزینه افزودن به صفحه اصلی یا Install app را بزن.",
      loadedHistory:"برنامه قبلی باز شد.",budgetExceeded:"زمان برنامه از زمان در دسترس بیشتر است؛ در صورت نیاز چند کار را بردار."
    },
    en: {
      backHome:"Back to LifeOS",installApp:"Install app",happyTag:"A brighter day starts here",
      heroTitle:"Make today feel a little brighter",heroDesc:"Tell us what matters. Get a realistic plan, take it one step at a time, and celebrate the small wins.",
      stepOne:"STEP 1 · A FRESH START",requestTitle:"What would make today a good day?",requestLabel:"Your request or goal",
      requestPlaceholder:"Example: I have three hours today. I want to study, exercise, and take care of a few personal tasks.",
      tryExample:"Start with an idea:",exampleToday:"Plan my day",exampleHabit:"Build a habit",exampleSort:"Clear my mind",time30:"30 minutes",time60:"1 hour",time90:"1.5 hours",time120:"2 hours",time180:"3 hours",time240:"4 hours",time300:"5 hours",time480:"All day",timer25:"25 min",timer50:"50 min",timeAvailable:"How much time do you have?",energyLevel:"How is your energy today?",
      energyLow:"Low · Keep it light",energyNormal:"Steady · Balanced",energyHigh:"High · Ready to go",
      planMode:"Main focus",modeBalanced:"Balanced · A bit of everything",modeWork:"Work and productivity",modeStudy:"Learning and study",modeWellbeing:"Health and wellbeing",
      useContextTitle:"Use my LifeOS tasks and habits too",useContextDesc:"Only task and habit titles are sent. Notes and financial data are never sent.",
      includeBreaks:"Add short breaks between tasks",breakDesc:"Build in breathing room to help keep your energy steady.",
      makePlan:"✦ Build my lovely day plan",privacyLine:"Your AI key stays on the server. Your context is sent only when you opt in.",
      connectionTitle:"AI assistant status",checking:"Checking connection…",statusHelp:"Connection status is checked automatically.",
      focusMode:"FOCUS TIME",focusTitle:"One thing at a time",focusDesc:"Choose a short session and stay with one task.",
      startTimer:"Start focus",pauseTimer:"Pause",resumeTimer:"Resume",timerReady:"Start when you're ready 🌼",timerRunning:"You're doing great. Stay with this one thing.",timerPaused:"Take a breath. Resume whenever you're ready.",timerDone:"Beautiful work! Focus session complete 🎉",
      goodPromptTitle:"Tiny tips for a better day",tipOne:"Tell the assistant how much time you have.",tipTwo:"Include urgent tasks and deadlines.",tipThree:"Ask for a realistic plan, not an impossible schedule.",
      stepTwo:"STEP 2 · YOUR MOMENT",yourPlan:"Your suggested plan",selectedTasks:"Selected tasks",estimatedTime:"Estimated time",timeBudget:"Time available",
      chooseTasks:"Choose the steps you want to take",selectAll:"Select all",selectNone:"Clear",addSelected:"Add selected tasks to LifeOS",
      copyPlan:"Copy plan",reviewNote:"Review suggestions before saving.",disclaimer:"Review AI suggestions before acting on them.",
      ready:"Groq is connected and ready.",serverNoKey:"The server is online, but the Groq key is not configured in Render yet.",
      healthFailed:"Could not reach the API server. Check Render.",missing:"The AI server URL is not set.",
      enterGoal:"Write your request first.",loading:"Building your plan…",requestFailed:"Could not build the plan. Please try again.",
      serverUnavailable:"The AI server is unavailable or its API key is not configured.",
      priorityHigh:"High priority",priorityMedium:"Medium priority",priorityLow:"Low priority",
      minutes:"min",saved:"Selected tasks were added to LifeOS.",nothingSelected:"Select at least one task.",
      addedCount:" new tasks added.",noNewTasks:"Those tasks are already on your list.",copyDone:"Plan copied.",copyFailed:"Clipboard access is not available in this browser.",
      yourJourney:"YOUR PROGRESS",recentPlans:"Recent plans",historyLocal:"Saved only on this device",
      noHistory:"No plans yet. Create your first one above.",historyTasks:"tasks",historyMinutes:"min",
      timePrefix:"Available time: ",energyPrefix:"Energy: ",modePrefix:"Focus: ",breakOn:"with short breaks",breakOff:"without scheduled breaks",
      allDay:"All day",focusSessions:"Today's sessions",installHelp:"Open your browser menu and choose Install app or Add to Home Screen.",
      loadedHistory:"Previous plan loaded.",budgetExceeded:"The plan is longer than your available time. Unselect a few tasks if needed."
    },
    ar: {
      backHome:"العودة إلى LifeOS",installApp:"تثبيت التطبيق",happyTag:"يوم أجمل يبدأ هنا",
      heroTitle:"ابدأ يومك بطاقة أجمل",heroDesc:"اكتب ما يهمك، واحصل على خطة واقعية، وتقدم خطوة بخطوة واحتفل بإنجازاتك الصغيرة.",
      stepOne:"الخطوة ١ · بداية جديدة",requestTitle:"ما الذي يجعل يومك أفضل؟",requestLabel:"طلبك أو هدفك",
      requestPlaceholder:"مثال: لدي ثلاث ساعات اليوم وأريد الدراسة والرياضة وإنجاز بعض المهام الشخصية.",
      tryExample:"ابدأ بفكرة:",exampleToday:"خطة اليوم",exampleHabit:"عادة جديدة",exampleSort:"ترتيب الأفكار",time30:"٣٠ دقيقة",time60:"ساعة",time90:"ساعة ونصف",time120:"ساعتان",time180:"٣ ساعات",time240:"٤ ساعات",time300:"٥ ساعات",time480:"طوال اليوم",timer25:"٢٥ دقيقة",timer50:"٥٠ دقيقة",timeAvailable:"كم من الوقت لديك؟",energyLevel:"كيف طاقتك اليوم؟",
      energyLow:"منخفضة · خطة خفيفة",energyNormal:"عادية · متوازنة",energyHigh:"عالية · مستعد للإنجاز",
      planMode:"التركيز الأساسي",modeBalanced:"متوازن · مزيج من كل شيء",modeWork:"العمل والإنتاجية",modeStudy:"التعلم والدراسة",modeWellbeing:"الصحة والعافية",
      useContextTitle:"استخدم مهامي وعاداتي في LifeOS أيضاً",useContextDesc:"يتم إرسال عناوين المهام والعادات فقط. لا يتم إرسال الملاحظات أو البيانات المالية.",
      includeBreaks:"أضف استراحات قصيرة بين المهام",breakDesc:"اترك وقتاً للتنفس للحفاظ على طاقتك.",
      makePlan:"✦ أنشئ خطة يومي الجميل",privacyLine:"يبقى مفتاح AI على الخادم ولا تُرسل بياناتك إلا عند اختيارك.",
      connectionTitle:"حالة المساعد الذكي",checking:"جارٍ التحقق من الاتصال…",statusHelp:"يتم التحقق من الاتصال تلقائياً.",
      focusMode:"وقت التركيز",focusTitle:"شيء واحد في كل مرة",focusDesc:"اختر جلسة قصيرة وركز على مهمة واحدة.",
      startTimer:"ابدأ التركيز",pauseTimer:"إيقاف مؤقت",resumeTimer:"متابعة",timerReady:"ابدأ عندما تكون مستعداً 🌼",timerRunning:"أحسنت! ركز على هذه المهمة.",timerPaused:"خذ نفساً، وتابع عندما تكون مستعداً.",timerDone:"أحسنت! اكتملت جلسة التركيز 🎉",
      goodPromptTitle:"نصائح ليوم أفضل",tipOne:"حدد الوقت المتاح لديك.",tipTwo:"اكتب المهام العاجلة والمواعيد.",tipThree:"اطلب خطة واقعية.",
      stepTwo:"الخطوة ٢ · لحظتك",yourPlan:"خطتك المقترحة",selectedTasks:"المهام المحددة",estimatedTime:"الوقت المتوقع",timeBudget:"الوقت المتاح",
      chooseTasks:"اختر الخطوات التي تريد تنفيذها",selectAll:"تحديد الكل",selectNone:"إلغاء التحديد",addSelected:"أضف المهام المحددة إلى LifeOS",
      copyPlan:"نسخ الخطة",reviewNote:"راجع الاقتراحات قبل الحفظ.",disclaimer:"راجع اقتراحات الذكاء الاصطناعي قبل تنفيذها.",
      ready:"اتصال Groq جاهز.",serverNoKey:"الخادم يعمل، لكن مفتاح Groq غير مضبوط في Render بعد.",
      healthFailed:"تعذر الاتصال بالخادم. تحقق من Render.",missing:"عنوان خادم AI غير مضبوط.",
      enterGoal:"اكتب طلبك أولاً.",loading:"جارٍ إعداد الخطة…",requestFailed:"تعذر إعداد الخطة. حاول مرة أخرى.",
      serverUnavailable:"خادم AI غير متاح أو لم يتم إعداد مفتاح API.",
      priorityHigh:"أولوية عالية",priorityMedium:"أولوية متوسطة",priorityLow:"أولوية منخفضة",
      minutes:"دقيقة",saved:"تمت إضافة المهام المحددة إلى LifeOS.",nothingSelected:"حدد مهمة واحدة على الأقل.",
      addedCount:" مهام جديدة أضيفت.",noNewTasks:"هذه المهام موجودة بالفعل في قائمتك.",copyDone:"تم نسخ الخطة.",copyFailed:"النسخ غير متاح في هذا المتصفح.",
      yourJourney:"تقدمك",recentPlans:"الخطط الأخيرة",historyLocal:"محفوظة على هذا الجهاز فقط",
      noHistory:"لا توجد خطط بعد. أنشئ خطتك الأولى أعلاه.",historyTasks:"مهام",historyMinutes:"دقيقة",
      timePrefix:"الوقت المتاح: ",energyPrefix:"الطاقة: ",modePrefix:"التركيز: ",breakOn:"مع استراحات قصيرة",breakOff:"دون استراحات مجدولة",
      allDay:"طوال اليوم",focusSessions:"جلسات اليوم",installHelp:"افتح قائمة المتصفح واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.",
      loadedHistory:"تم فتح الخطة السابقة.",budgetExceeded:"مدة الخطة أطول من الوقت المتاح. ألغِ تحديد بعض المهام عند الحاجة."
    }
  };

  function readAppState(){
    try{
      const parsed=JSON.parse(localStorage.getItem(APP_STORE)||"{}");
      return parsed&&typeof parsed==="object"?parsed:{};
    }catch(_){return {};}
  }
  function saveAppState(state){
    try{localStorage.setItem(APP_STORE,JSON.stringify(state));return true;}catch(_){return false;}
  }
  const appState=readAppState();
  const language=["fa","en","ar"].includes(appState.lang)?appState.lang:"fa";
  const t=(key)=>words[language][key]||words.en[key]||key;
  document.documentElement.lang=language;
  document.documentElement.dir=language==="en"?"ltr":"rtl";

  document.querySelectorAll("[data-i18n]").forEach((el)=>{
    const key=el.dataset.i18n;
    if(words[language][key])el.textContent=t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el)=>{
    const key=el.dataset.i18nPlaceholder;
    if(words[language][key])el.placeholder=t(key);
  });
  $("languagePill").textContent=language.toUpperCase();

  function setStatus(message,ready){
    $("apiStatus").textContent=message;
    $("statusDot").classList.toggle("ready",Boolean(ready));
  }
  async function checkApiStatus(){
    if(!API_BASE){setStatus(t("missing"),false);return;}
    try{
      const response=await fetch(API_BASE+"/health",{method:"GET",cache:"no-store"});
      const health=await response.json().catch(()=>({}));
      if(!response.ok||health.ok!==true)throw new Error(t("healthFailed"));
      setStatus(health.aiConfigured?t("ready"):t("serverNoKey"),Boolean(health.aiConfigured));
    }catch(_){setStatus(t("healthFailed"),false);}
  }
  checkApiStatus();

  function safeContext(){
    const state=readAppState();
    const tasks=Array.isArray(state.tasks)?state.tasks:[];
    const habits=Array.isArray(state.habits)?state.habits:[];
    const now=new Date();
    const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
    return {
      tasks:tasks.filter((item)=>item&&!item.done&&typeof item.title==="string").slice(0,20).map((item)=>({title:item.title.slice(0,120),done:false})),
      habits:habits.filter((item)=>item&&typeof item.title==="string").slice(0,12).map((item)=>({title:item.title.slice(0,100),doneToday:item.doneOn===today}))
    };
  }
  function esc(value){
    return String(value==null?"":value).replace(/[&<>"']/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  function priorityLabel(priority){
    if(priority==="high")return t("priorityHigh");
    if(priority==="low")return t("priorityLow");
    return t("priorityMedium");
  }
  function estimate(task){
    const value=Number(task&&task.estimated_minutes);
    return Number.isFinite(value)?Math.max(5,Math.min(240,value)):25;
  }
  function energyLabel(value){
    const map={low:t("energyLow"),normal:t("energyNormal"),high:t("energyHigh")};
    return map[value]||map.normal;
  }
  function modeLabel(value){
    const map={balanced:t("modeBalanced"),work:t("modeWork"),study:t("modeStudy"),wellbeing:t("modeWellbeing")};
    return map[value]||map.balanced;
  }
  function formatTimeBudget(value){
    const n=Number(value)||180;
    if(n===480)return t("allDay");
    if(n>=60&&n%60===0)return (n/60)+" "+(language==="fa"?"ساعت":language==="ar"?"ساعة":"hours");
    if(n>60)return Math.floor(n/60)+"h "+(n%60)+"m";
    return n+" "+t("minutes");
  }

  let currentTasks=[];
  let currentSummary="";
  let currentGoal="";
  function historyItems(){
    const state=readAppState();
    return Array.isArray(state.aiPlans)?state.aiPlans.slice(0,6):[];
  }
  function savePlanHistory(plan,goal){
    const state=readAppState();
    const items=Array.isArray(state.aiPlans)?state.aiPlans:[];
    const record={
      id:"plan-"+Date.now().toString(36),
      at:Date.now(),
      goal:String(goal||"").slice(0,500),
      summary:String(plan.summary||"").slice(0,900),
      tasks:(Array.isArray(plan.tasks)?plan.tasks:[]).slice(0,12).map((task)=>({
        title:String(task.title||"").slice(0,120),
        priority:["high","medium","low"].includes(task.priority)?task.priority:"medium",
        estimated_minutes:estimate(task),
        note:String(task.note||"").slice(0,250)
      }))
    };
    state.aiPlans=[record,...items.filter((item)=>item&&item.goal!==record.goal)].slice(0,6);
    saveAppState(state);
    renderHistory();
  }
  function renderHistory(){
    const items=historyItems();
    const root=$("historyList");
    if(!items.length){root.innerHTML='<div class="history-empty">'+esc(t("noHistory"))+'</div>';return;}
    root.innerHTML=items.map((item,index)=>{
      const date=new Intl.DateTimeFormat(language==="fa"?"fa-IR":language==="ar"?"ar":"en",{month:"short",day:"numeric"}).format(new Date(item.at||Date.now()));
      return '<button class="history-item" type="button" data-history-index="'+index+'"><strong>'+esc(item.goal||item.summary||"LifeOS plan")+'</strong><small>'+esc(date)+" · "+(Array.isArray(item.tasks)?item.tasks.length:0)+" "+esc(t("historyTasks"))+'</small></button>';
    }).join("");
  }
  function updatePlanMetrics(){
    const selected=Array.from(document.querySelectorAll("[data-suggestion-index]:checked"));
    const minutes=selected.reduce((sum,input)=>sum+estimate(currentTasks[Number(input.dataset.suggestionIndex)]||{}),0);
    const total=currentTasks.length;
    $("selectedCount").textContent=String(selected.length);
    $("totalEstimate").textContent=minutes+" "+t("minutes");
    $("budgetValue").textContent=formatTimeBudget($("availableTime").value);
    $("selectionProgress").style.width=(total?Math.round(selected.length/total*100):0)+"%";
    $("addTasksButton").disabled=selected.length===0;
    $("addTasksButton").style.opacity=selected.length===0?".55":"1";
    $("selectionProgress").parentElement.setAttribute("aria-label",selected.length+" / "+total);
  }
  function showPlan(plan,remember){
    const summary=typeof plan.summary==="string"?plan.summary:"";
    currentTasks=(Array.isArray(plan.tasks)?plan.tasks:[]).filter((task)=>task&&typeof task.title==="string"&&task.title.trim()).slice(0,12);
    currentSummary=summary;
    $("planSummary").textContent=summary;
    $("suggestions").innerHTML=currentTasks.map((task,index)=>{
      const priority=["high","medium","low"].includes(task.priority)?task.priority:"medium";
      const mins=estimate(task);
      const note=typeof task.note==="string"?task.note:"";
      const priorityClass=priority==="high"?"high":priority==="low"?"low":"";
      return '<label class="suggestion"><input type="checkbox" data-suggestion-index="'+index+'" checked><span class="suggestion-main"><span class="suggestion-title">'+esc(task.title)+'</span>'+
        (note?'<span class="suggestion-note">'+esc(note)+'</span>':"")+
        '<span class="suggestion-meta"><span class="meta-pill '+priorityClass+'">'+esc(priorityLabel(priority))+'</span><span class="meta-pill">'+mins+" "+esc(t("minutes"))+'</span></span></span></label>';
    }).join("");
    $("resultCard").hidden=false;
    $("saveStatus").textContent="";
    $("resultCard").scrollIntoView({behavior:"smooth",block:"start"});
    updatePlanMetrics();
    if(remember!==false)savePlanHistory({summary:summary,tasks:currentTasks},currentGoal);
  }
  function setTimerMessage(key){$("timerMessage").textContent=t(key);}
  function dayStamp(){
    const d=new Date();
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  }
  function updateFocusCount(){
    const state=readAppState();
    const list=Array.isArray(state.focusSessions)?state.focusSessions:[];
    const count=list.filter((item)=>item&&item.day===dayStamp()).length;
    $("focusCount").textContent=String(count)+" · "+t("focusSessions");
  }
  let timerInterval=null;
  let timerDuration=25*60;
  let timerRemaining=timerDuration;
  function paintTimer(){
    const mins=Math.floor(timerRemaining/60);
    const secs=timerRemaining%60;
    $("timerDisplay").textContent=String(mins).padStart(2,"0")+":"+String(secs).padStart(2,"0");
  }
  function stopTimer(){
    if(timerInterval){clearInterval(timerInterval);timerInterval=null;}
    $("timerStartButton").textContent=t("resumeTimer");
  }
  function recordFocusSession(){
    const state=readAppState();
    const list=Array.isArray(state.focusSessions)?state.focusSessions:[];
    list.unshift({day:dayStamp(),at:Date.now(),minutes:timerDuration/60});
    state.focusSessions=list.slice(0,100);
    saveAppState(state);
    updateFocusCount();
    setTimerMessage("timerDone");
  }
  function resetTimer(){
    if(timerInterval){clearInterval(timerInterval);timerInterval=null;}
    timerDuration=Number($("timerPreset").value)*60;
    timerRemaining=timerDuration;
    paintTimer();
    $("timerStartButton").textContent=t("startTimer");
    setTimerMessage("timerReady");
  }
  $("timerPreset").addEventListener("change",resetTimer);
  $("timerStartButton").addEventListener("click",()=>{
    if(timerInterval){stopTimer();setTimerMessage("timerPaused");return;}
    if(timerRemaining<=0)resetTimer();
    $("timerStartButton").textContent=t("pauseTimer");
    setTimerMessage("timerRunning");
    timerInterval=setInterval(()=>{
      timerRemaining=Math.max(0,timerRemaining-1);
      paintTimer();
      if(timerRemaining<=0){
        clearInterval(timerInterval);
        timerInterval=null;
        $("timerStartButton").textContent=t("startTimer");
        recordFocusSession();
      }
    },1000);
  });
  $("timerResetButton").addEventListener("click",resetTimer);
  paintTimer();
  updateFocusCount();

  $("plannerForm").addEventListener("submit",async(event)=>{
    event.preventDefault();
    const rawGoal=$("goalInput").value.trim();
    if(!rawGoal){setStatus(t("enterGoal"),false);$("goalInput").focus();return;}
    if(!API_BASE){setStatus(t("missing"),false);return;}
    currentGoal=rawGoal;
    const available=Number($("availableTime").value)||180;
    const energy=$("energyLevel").value;
    const mode=$("planMode").value;
    const breaks=$("includeBreaks").checked;
    const modeText=modeLabel(mode);
    const energyText=energyLabel(energy);
    let constraints;
    if(language==="fa"){
      constraints="\n\nترجیحات برنامه‌ریزی: حداکثر "+available+" دقیقه زمان دارم؛ سطح انرژی من "+energyText+" است؛ تمرکز اصلی "+modeText+" است؛ "+(breaks?"بین کارها استراحت کوتاه بگذار.":"استراحت زمان‌بندی‌شده لازم نیست.")+" برنامه را واقع‌بینانه نگه دار و از زمان موجود بیشتر استفاده نکن.";
    }else if(language==="ar"){
      constraints="\n\nتفضيلات التخطيط: لدي "+available+" دقيقة كحد أقصى؛ مستوى طاقتي "+energyText+"؛ التركيز الأساسي "+modeText+"؛ "+(breaks?"أضف استراحات قصيرة بين المهام.":"لا حاجة إلى استراحات مجدولة.")+" اجعل الخطة واقعية ولا تتجاوز الوقت المتاح.";
    }else{
      constraints="\n\nPlanning preferences: I have at most "+available+" minutes; my energy is "+energyText; constraints+="; main focus: "+modeText+"; "+(breaks?"include short breaks between tasks.":"do not schedule breaks.")+" Keep the plan realistic and within the available time.";
    }
    const includeContext=$("useContext").checked;
    const context=includeContext?safeContext():{tasks:[],habits:[]};
    const button=$("submitButton");
    button.disabled=true;
    button.querySelector("span").textContent=t("loading");
    $("saveStatus").textContent="";
    setStatus(t("loading"),true);
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),60000);
    try{
      const response=await fetch(API_BASE+"/api/ai/plan",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        credentials:"omit",
        signal:controller.signal,
        body:JSON.stringify({goal:rawGoal+constraints,language:language,context:context})
      });
      const payload=await response.json().catch(()=>({}));
      if(!response.ok){
        if(response.status===503)throw new Error(t("serverUnavailable"));
        throw new Error(payload.error||t("requestFailed"));
      }
      if(!payload.plan||!Array.isArray(payload.plan.tasks))throw new Error(t("requestFailed"));
      showPlan(payload.plan,true);
      setStatus(t("ready"),true);
    }catch(error){
      setStatus(error&&error.name==="AbortError"?t("requestFailed"):(error&&error.message?error.message:t("requestFailed")),false);
    }finally{
      clearTimeout(timeout);
      button.disabled=false;
      button.querySelector("span").textContent=t("makePlan");
    }
  });

  const examplePrompts={
    today:{
      fa:"امروز ۳ ساعت وقت دارم. باید خرید کنم، ورزش کنم و برای جلسه فردا آماده شوم.",
      en:"I have three hours today. I need to shop, exercise, and prepare for tomorrow's meeting.",
      ar:"لدي ثلاث ساعات اليوم. أحتاج إلى التسوق وممارسة الرياضة والاستعداد لاجتماع الغد."
    },
    habit:{
      fa:"می‌خواهم در ۳۰ روز زبان انگلیسی را منظم تمرین کنم. یک برنامه سبک و قابل ادامه پیشنهاد بده.",
      en:"I want to practice English consistently for 30 days. Suggest a light, sustainable plan.",
      ar:"أريد ممارسة اللغة الإنجليزية بانتظام لمدة ٣٠ يوماً. اقترح خطة خفيفة قابلة للاستمرار."
    },
    sort:{
      fa:"کارهایم زیاد شده و نمی‌دانم از کجا شروع کنم. کمک کن اولویت‌بندی کنم.",
      en:"I have too many tasks and don't know where to start. Help me prioritize.",
      ar:"لدي الكثير من المهام ولا أعرف من أين أبدأ. ساعدني في ترتيب الأولويات."
    }
  };
  document.querySelectorAll("[data-example]").forEach((button)=>{
    button.addEventListener("click",()=>{
      const key=button.dataset.example;
      $("goalInput").value=(examplePrompts[key]&&examplePrompts[key][language])||"";
      $("goalInput").focus();
    });
  });
  $("suggestions").addEventListener("change",(event)=>{
    if(event.target.matches("[data-suggestion-index]"))updatePlanMetrics();
  });
  $("selectAllButton").addEventListener("click",()=>{
    document.querySelectorAll("[data-suggestion-index]").forEach((input)=>{input.checked=true;});
    updatePlanMetrics();
  });
  $("selectNoneButton").addEventListener("click",()=>{
    document.querySelectorAll("[data-suggestion-index]").forEach((input)=>{input.checked=false;});
    updatePlanMetrics();
  });
  $("availableTime").addEventListener("change",()=>{
    if(!$("resultCard").hidden)updatePlanMetrics();
  });

  $("addTasksButton").addEventListener("click",()=>{
    const selected=Array.from(document.querySelectorAll("[data-suggestion-index]:checked"))
      .map((input)=>currentTasks[Number(input.dataset.suggestionIndex)])
      .filter((task)=>task&&typeof task.title==="string"&&task.title.trim());
    if(!selected.length){$("saveStatus").textContent=t("nothingSelected");return;}
    const state=readAppState();
    state.tasks=Array.isArray(state.tasks)?state.tasks:[];
    const existing=new Set(state.tasks.map((task)=>String(task.title||"").trim().toLowerCase()));
    const additions=selected.filter((task)=>!existing.has(task.title.trim().toLowerCase()));
    additions.forEach((task,index)=>{
      state.tasks.unshift({
        id:"ai-"+Date.now().toString(36)+"-"+index+"-"+Math.random().toString(36).slice(2,7),
        title:task.title.trim().slice(0,120),
        done:false,
        at:Date.now(),
        createdLabel:language==="fa"?"امروز":language==="ar"?"اليوم":"Today",
        aiGenerated:true,
        priority:["high","medium","low"].includes(task.priority)?task.priority:"medium",
        estimatedMinutes:estimate(task),
        note:String(task.note||"").slice(0,250)
      });
    });
    if(!saveAppState(state)){$("saveStatus").textContent=t("requestFailed");return;}
    $("saveStatus").textContent=additions.length?String(additions.length)+t("addedCount"):t("noNewTasks");
  });

  function planText(){
    const selected=Array.from(document.querySelectorAll("[data-suggestion-index]:checked"))
      .map((input)=>currentTasks[Number(input.dataset.suggestionIndex)])
      .filter(Boolean);
    return [currentSummary,...selected.map((task,index)=>(index+1)+". "+task.title+" — "+estimate(task)+" "+t("minutes")+" — "+priorityLabel(task.priority))].filter(Boolean).join("\n\n");
  }
  $("copyPlanButton").addEventListener("click",async()=>{
    const text=planText();
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(text);
      else{
        const temp=document.createElement("textarea");temp.value=text;temp.style.position="fixed";temp.style.opacity="0";document.body.appendChild(temp);temp.select();
        const ok=document.execCommand("copy");temp.remove();if(!ok)throw new Error("copy");
      }
      $("saveStatus").textContent=t("copyDone");
    }catch(_){$("saveStatus").textContent=t("copyFailed");}
  });

  $("historyList").addEventListener("click",(event)=>{
    const button=event.target.closest("[data-history-index]");
    if(!button)return;
    const item=historyItems()[Number(button.dataset.historyIndex)];
    if(!item)return;
    currentGoal=item.goal||"";
    $("goalInput").value=currentGoal;
    showPlan({summary:item.summary,tasks:item.tasks||[]},false);
    $("saveStatus").textContent=t("loadedHistory");
  });

  let installPromptEvent=null;
  window.addEventListener("beforeinstallprompt",(event)=>{
    event.preventDefault();
    installPromptEvent=event;
  });
  $("installButton").addEventListener("click",async()=>{
    if(installPromptEvent){
      installPromptEvent.prompt();
      await installPromptEvent.userChoice.catch(()=>null);
      installPromptEvent=null;
    }else{
      window.alert(t("installHelp"));
    }
  });
  window.addEventListener("appinstalled",()=>{$("installButton").hidden=true;});
  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){
    window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  }
  renderHistory();
})();