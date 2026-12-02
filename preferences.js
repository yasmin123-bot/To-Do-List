(() => {
  const LANGUAGE_KEY = "dovia.language.v1";
  const THEME_KEY = "daymark.theme.v1";
  const translations = {
    "STEP 1 OF 3": "الخطوة ١ من ٣", "STEP 2 OF 3": "الخطوة ٢ من ٣", "STEP 3 OF 3": "الخطوة ٣ من ٣",
    "A LITTLE SPACE TO BEGIN": "مساحة صغيرة للبداية", "Make room for": "امنحي مساحة لـ", "what matters.": "ما يهمّك.",
    "Daily Organization • Vision • Intent • Action": "التنظيم اليومي • الرؤية • النية • العمل",
    "A calmer place to plan your day, focus on one step, and feel good about the progress you make.": "مساحة أهدأ لتخطيط يومك، والتركيز على خطوة واحدة، والاحتفاء بما تحققينه.",
    "Let’s begin": "لنبدأ", "No account needed. Your planner stays on this device.": "لا حاجة إلى حساب. تبقى خطتك على هذا الجهاز.", "ONE THING AT A TIME": "خطوة واحدة في كل مرة",
    "A NAME THAT FEELS LIKE YOU": "اسم يشبهك", "What should we call you?": "بماذا تحبين أن نناديك؟",
    "Choose a nickname for your planner and Portfolio. It’s only saved in this browser—not an account.": "اختاري اسمًا مستعارًا لمخططك وملف إنجازك. سيُحفظ في هذا المتصفح فقط، من دون إنشاء حساب.",
    "Your name or nickname": "اسمك أو اسمك المستعار", "e.g. Kooty": "مثال: كوتي", "Back": "رجوع", "Continue": "متابعة",
    "Continue without a nickname": "المتابعة من دون اسم مستعار", "YOUR LITTLE DOVIA COMPANION": "رفيقك الصغير في DOVIA",
    "Choose a character": "اختاري شخصية", "Pick one for your planner and Portfolio. You can change it later, or skip this for now.": "اختاري شخصية لمخططك وملف إنجازك. يمكنك تغييرها لاحقًا أو تخطي هذه الخطوة الآن.",
    "Choose one, or continue without a photo.": "اختاري شخصية أو تابعي من دون صورة.", "Open my planner": "افتحي مخططي", "Open DOVIA without a character": "افتحي DOVIA من دون شخصية",
    "DOVIA home": "الصفحة الرئيسية لـ DOVIA", "Main navigation": "التنقل الرئيسي", "Home": "الرئيسية", "Features": "المزايا", "About": "عن DOVIA", "FAQ": "الأسئلة الشائعة",
    "Portfolio": "ملف الإنجاز", "Your name": "اسمك", "Set your optional name": "أضيفي اسمك اختياريًا", "Set your name and character": "أضيفي اسمك وشخصيتك",
    "A LITTLE STRUCTURE, A LOT MORE EASE": "تنظيم بسيط، وراحة أكبر", "Plan smarter.": "خطّطي بذكاء.", "Achieve more.": "وحقّقي المزيد.",
    "Your all-in-one to-do list and productivity companion for a focused, balanced life. Make a plan, choose one next step, and let the rest feel lighter.": "قائمتك اليومية ورفيقك للإنتاجية من أجل حياة أكثر تركيزًا وتوازنًا. ضعي خطتك، واختاري خطوتك التالية، ودعي الباقي يصبح أيسر.",
    "Get started": "ابدئي الآن", "Learn more": "اكتشفي المزيد", "No account. No pressure. Just a little more room to focus.": "بلا حساب أو ضغط. مساحة إضافية للتركيز فحسب.",
    "DOVIA planner illustration with a task list, a focus timer, and a cup of coffee.": "رسم لمخطط DOVIA مع قائمة مهام ومؤقت للتركيز وفنجان قهوة.", "MAKE SPACE FOR WHAT MATTERS": "أفسحي المجال لما يهمّك",
    "Stay focused": "حافظي على تركيزك", "Track progress": "تابعي تقدمك", "Celebrate wins": "احتفي بإنجازاتك", "Notice your growth": "لاحظي تطورك",
    "Scroll to discover DOVIA features": "مرّري لاكتشاف مزايا DOVIA", "SCROLL TO DISCOVER": "مرّري لاكتشاف المزيد",
    "Everything you need,": "كل ما تحتاجينه،", "gently in one place.": "في مكان واحد وبكل هدوء.",
    "From a simple daily list to a focused timer and a record of your wins, DOVIA keeps the useful things close.": "من قائمة يومية بسيطة إلى مؤقت تركيز وسجل لإنجازاتك، تجمع DOVIA كل ما يفيدك في مكان قريب.",
    "A simple notebook checklist for everyday tasks": "قائمة مهام يومية في دفتر بسيط", "A list that feels lighter": "قائمة يومية أخف", "Add a task, choose its day, and keep your next step clear.": "أضيفي مهمة، وحددي يومها، واجعلي خطوتك التالية واضحة.",
    "A monthly calendar with a selected day": "تقويم شهري مع يوم محدد", "Plan ahead, softly": "خطّطي للمقبل بهدوء", "See the month at a glance and move between days with ease.": "شاهدي الشهر كاملًا وانتقلي بين الأيام بسهولة.",
    "A quiet desk with a focus timer and coffee": "مكتب هادئ مع مؤقت تركيز وقهوة", "Focus on one thing": "ركّزي على أمر واحد", "Choose a timer that fits your task, then settle into the moment.": "اختاري مدة تناسب مهمتك، ثم امنحي اللحظة تركيزك.",
    "A planner open to a page of completed tasks": "مخطط يعرض صفحة للمهام المكتملة", "Notice your progress": "لاحظي تقدمك", "Your optional Portfolio turns saved tasks into a gentle record of progress.": "يحوّل ملف الإنجاز الاختياري مهامك المحفوظة إلى سجل لطيف لتقدمك.",
    "DOVIA planner, focus timer, and coffee": "مخطط DOVIA ومؤقت تركيز وقهوة", "A space that’s yours": "مساحة تخصك", "Add a nickname and choose a character. Your planner and Portfolio stay on this device—no account needed.": "أضيفي اسمًا مستعارًا واختاري شخصية. يبقى مخططك وملف إنجازك على هذا الجهاز، من دون حساب.",
    "YOUR PLANNING SPACE": "مساحة التخطيط الخاصة بك", "Bring your day into focus.": "رتّبي يومك بوضوح.", "Choose a date, make a plan, then take it one task at a time.": "اختاري تاريخًا، وضعي خطة، ثم أنجزي مهمة واحدة في كل مرة.",
    "Daily progress": "التقدم اليومي", "SELECTED DAY'S PROGRESS": "إنجازات اليوم المحدد", "A fresh start.": "بداية جديدة.", "Add a task to begin": "أضيفي مهمة للبدء", "PLAN AHEAD": "خطّطي للمستقبل", "Calendar": "التقويم", "Today": "اليوم",
    "Previous month": "الشهر السابق", "Next month": "الشهر التالي", "Month Year": "الشهر والسنة", "Mo": "ن", "Tu": "ث", "We": "ر", "Th": "خ", "Fr": "ج", "Sa": "س", "Su": "ح",
    "Showing": "عرض", "today": "اليوم", "A dot marks a day with tasks": "تشير النقطة إلى يوم يحتوي على مهام", "YOUR LIST": "قائمتك", "Today’s tasks": "مهام اليوم", "tasks": "مهام", "task": "مهمة",
    "Add a task": "أضيفي مهمة", "What would you like to get done?": "ما المهمة التي ترغبين في إنجازها؟", "Add task": "إضافة مهمة", "Filter tasks": "تصفية المهام", "All": "الكل", "To do": "قيد التنفيذ", "Done": "مكتملة", "Clear completed": "حذف المهام المكتملة",
    "Tasks": "المهام", "Nothing planned for today": "لا توجد مهام مخططة لليوم", "Nothing planned for this day": "لا توجد مهام مخططة لهذا اليوم", "Add a task and it will appear on this date.": "أضيفي مهمة لتظهر في هذا التاريخ.", "All caught up": "أحسنتِ، لا مهام متبقية", "There are no tasks left to do on this day.": "لا توجد مهام متبقية لهذا اليوم.", "No completed tasks yet": "لا توجد مهام مكتملة بعد", "Finish a task and it will find its way here.": "أنجزي مهمة وستظهر هنا.",
    "to add": "للإضافة", "Focus to start a timer": "ابدئي التركيز لتشغيل المؤقت", "Circle to complete": "حددي الدائرة لإكمال المهمة", "Saved on this device": "محفوظ على هذا الجهاز", "A FEW HELPFUL NOTES": "ملاحظات مفيدة", "Good to know.": "معلومات تهمك.",
    "Do I need an account to use DOVIA?": "هل أحتاج إلى حساب لاستخدام DOVIA؟", "No. Your planner works right away. Adding a name or a character photo is optional.": "لا. يمكنك استخدام مخططك مباشرةً. إضافة اسم أو صورة شخصية اختيارية.",
    "Where are my tasks saved?": "أين تُحفظ مهامي؟", "Your tasks and optional profile stay in this browser on this device. You can choose a light or dark theme.": "تُحفظ مهامك وملفك الاختياري في هذا المتصفح وعلى هذا الجهاز. يمكنك اختيار المظهر الداكن أو الفاتح.",
    "What does the Portfolio show?": "ماذا يعرض ملف الإنجاز؟", "It summarizes completed tasks, your current level, daily progress, and recent wins.": "يلخص المهام المكتملة ومستواك الحالي وتقدمك اليومي وأحدث إنجازاتك.",
    "One thing at a time.": "خطوة واحدة في كل مرة.", "DAILY ORGANIZATION": "التنظيم اليومي", "A persistent Noted sticker": "ملصق Noted ثابت", "NOTED sticker: a smiling character writing in a notebook.": "ملصق NOTED لشخصية مبتسمة تكتب في دفتر.", "Dismiss message": "إغلاق الرسالة", "TODAY, YOU SHOWED UP": "لقد حضرتِ اليوم", "You did it!": "لقد أنجزتِها!", "One more win. One step ahead.": "إنجاز جديد، وخطوة أخرى إلى الأمام.", "Continue": "متابعة",
    "A LITTLE PERSONAL TOUCH": "لمسة شخصية بسيطة", "Make your space yours.": "اجعلي هذه المساحة لك.", "Your nickname and character are optional. They stay in this browser and personalize your Portfolio—no account is created.": "اسمك المستعار وشخصيتك اختياريان. يُحفظان في هذا المتصفح لتخصيص ملف إنجازك، من دون إنشاء حساب.",
    "Name or nickname": "الاسم أو الاسم المستعار", "(optional)": "(اختياري)", "Choose a character image from your device. It stays on this device.": "اختاري صورة شخصية من جهازك. ستبقى محفوظة عليه.", "Remove photo": "إزالة الصورة", "Skip for now": "تخطي الآن", "Save profile": "حفظ الملف الشخصي", "Or upload a photo": "أو حمّلي صورة", "Selected character preview": "معاينة الشخصية المختارة",
    "Return to DOVIA planner": "العودة إلى مخطط DOVIA", "Daily Organization": "التنظيم اليومي", "Vision": "الرؤية", "Intent": "النية", "Action": "العمل", "Set your name": "أضيفي اسمك", "Back to your planner": "العودة إلى مخططك", "Make space to focus.": "أفسحي مجالًا للتركيز.", "Loading your task…": "جارٍ تحميل مهمتك…", "MINUTES : SECONDS": "دقائق : ثوانٍ", "STAY WITH THIS MOMENT": "ابقَي مع هذه اللحظة", "SESSION PAUSED": "الجلسة متوقفة مؤقتًا", "SESSION COMPLETE": "اكتملت الجلسة",
    "Choose a session length to begin.": "اختاري مدة الجلسة للبدء.", "Choose focus duration": "اختاري مدة التركيز", "min": "دقيقة", "Custom duration in minutes": "مدة مخصصة بالدقائق", "Custom duration in minutes, 1 to 180": "مدة مخصصة بالدقائق، من ١ إلى ١٨٠", "Set": "تعيين", "Start focus": "ابدئي التركيز", "Pause session": "إيقاف الجلسة مؤقتًا", "Resume focus": "استئناف التركيز", "End session": "إنهاء الجلسة", "Take a breath. You only need to be here, with this one task.": "خذي نفسًا. كل ما عليك الآن هو التركيز على هذه المهمة.",
    "A QUICK PAUSE": "استراحة قصيرة", "We couldn’t find that task.": "لم نتمكن من العثور على هذه المهمة.", "Head back to your planner and choose a task to focus on.": "عودي إلى مخططك واختاري مهمة للتركيز عليها.", "Return to planner": "العودة إلى المخطط", "Small steps still move you forward.": "الخطوات الصغيرة تدفعك إلى الأمام.", "FOCUS SESSION": "جلسة تركيز", "We’ll use your name or nickname to cheer you on when you finish a focus session.": "سنستخدم اسمك أو اسمك المستعار لتشجيعك عند إنهاء جلسة التركيز.", "Cancel": "إلغاء", "Save my name": "حفظ اسمي",
    "YOUR SPACE": "مساحتك", "My portfolio": "ملف إنجازي", "My planner": "مخططي", "Small steps still": "الخطوات الصغيرة", "move you forward.": "تدفعك إلى الأمام.", "PERSONAL SPACE": "مساحة شخصية", "MY PORTFOLIO": "ملف إنجازي", "Open planner": "فتح المخطط", "Edit your nickname and character": "تعديل اسمك المستعار وشخصيتك", "Edit profile": "تعديل الملف الشخصي",
    "More": "المزيد", "Close menu": "إغلاق القائمة", "Preferences": "التفضيلات", "Language": "اللغة", "Appearance": "المظهر",
    "YOUR JOURNEY, AT A GLANCE": "رحلتك في لمحة", "Your progress,": "تقدمك،", "friend": "يا صديقتي", "A little record of what you’ve made room for. Every checked task counts.": "سجل صغير لما أنجزتِه. كل مهمة مكتملة تُحسب.", "YOUR DOVIA PROFILE": "ملفك في DOVIA", "YOUR CHARACTER": "شخصيتك", "Not selected": "لم يتم الاختيار", "Add a character photo from Edit profile to display it here.": "أضيفي صورة شخصية من تعديل الملف الشخصي لتظهر هنا.", "Progress looks good on you.": "التقدم يليق بك.", "Keep showing up in your own way.": "واصلي الحضور بطريقتك الخاصة.",
    "CURRENT LEVEL": "المستوى الحالي", "Level 1": "المستوى ١", "TASKS COMPLETED": "المهام المكتملة", "Across saved tasks": "من إجمالي المهام المحفوظة", "COMPLETION RATE": "نسبة الإنجاز", "Across all planned tasks": "من جميع المهام المخططة", "CURRENT STREAK": "التتابع الحالي", "days": "أيام", "day": "يوم", "Your next step starts today": "خطوتك التالية تبدأ اليوم", "You’re building a rhythm": "أنتِ تبنين عادة جميلة", "A GENTLE RHYTHM": "إيقاع هادئ", "Last 7 days": "آخر ٧ أيام", "0 completed": "٠ مكتملة", "Completed tasks by day": "المهام المكتملة حسب اليوم", "TODAY, SO FAR": "اليوم حتى الآن", "Your day": "يومك", "A fresh page is waiting for you.": "صفحة جديدة بانتظارك.", "Continue in your planner": "المتابعة في مخططك", "YOUR SMALL WINS": "إنجازاتك الصغيرة", "Recently completed": "اكتملت مؤخرًا", "No completed tasks yet.": "لا توجد مهام مكتملة بعد.", "Your first small win will appear here.": "سيظهر أول إنجاز صغير لك هنا.", "MILESTONES, NOT PRESSURE": "محطات بلا ضغط", "Your rewards": "مكافآتك", "Milestones are based only on tasks and completion days saved on this device.": "تعتمد المحطات على المهام وأيام الإنجاز المحفوظة على هذا الجهاز فقط.",
    "Today’s tasks": "مهام اليوم", "You made room for everything planned today. Lovely work.": "أنجزتِ كل ما خططتِ له اليوم. عمل رائع.", "A fresh page": "صفحة جديدة", "Your day is complete": "اكتمل يومك", "Open the focus timer": "فتح مؤقت التركيز", "Return to focus": "العودة إلى التركيز", "Open focus": "بدء التركيز", "Earned": "مُكتسبة", "Date unavailable": "التاريخ غير متاح",
    "First small win": "أول إنجاز صغير", "Complete your first task": "أكملي أول مهمة", "Five-day rhythm": "إيقاع خمسة أيام", "Complete a task 5 days in a row": "أكملي مهمة خمسة أيام متتالية", "A dozen done": "اثنتا عشرة مهمة", "Complete 12 saved tasks": "أكملي ١٢ مهمة محفوظة", "A week of wins": "أسبوع من الإنجاز", "Complete tasks on 7 different days": "أكملي مهامًا في ٧ أيام مختلفة",
    "Choose an image file.": "اختاري ملف صورة.", "Choose an image smaller than 12 MB.": "اختاري صورة حجمها أقل من ١٢ ميغابايت.", "The image could not be read.": "تعذرت قراءة الصورة.", "The image could not be opened.": "تعذر فتح الصورة.", "Image editing is unavailable in this browser.": "تحرير الصور غير متاح في هذا المتصفح.", "Preparing your photo…": "جارٍ تجهيز صورتك…", "Your photo is saved on this device and shown in your Portfolio.": "حُفظت صورتك على هذا الجهاز وستظهر في ملف إنجازك.", "The photo could not be saved.": "تعذر حفظ الصورة.", "The photo could not be saved. Your browser may be low on storage.": "تعذر حفظ الصورة. قد تكون مساحة التخزين في المتصفح غير كافية.", "Character photo removed.": "أُزيلت صورة الشخصية.", "Uploaded character photo": "صورة شخصية مرفوعة", "Select a character": "اختاري شخصية", "Boys characters": "شخصيات الأولاد", "Girls characters": "شخصيات البنات", "Boys": "الأولاد", "Girls": "البنات",
    "Boy with a cap": "ولد بقبعة", "Boy with glasses": "ولد بنظارة", "Boy with dark hair": "ولد بشعر داكن", "Girl in denim": "فتاة بملابس جينز", "Girl with red curls": "فتاة بشعر أحمر مجعد", "Girl in a blue jacket": "فتاة بسترة زرقاء", "Profile initial, not a character portrait": "حرف من الاسم وليس صورة شخصية",
    "Display preferences": "إعدادات العرض", "DOVIA welcome": "مرحبًا بكِ في DOVIA", "Setup progress": "تقدم الإعداد", "DOVIA benefits": "مزايا DOVIA", "DOVIA navigation": "التنقل في DOVIA", "Today's tasks completed": "المهام المنجزة اليوم", "Completed tasks over the last seven days": "المهام المكتملة خلال آخر سبعة أيام", "YOUR PERSONAL PORTFOLIO": "ملف إنجازك الشخصي", "TODAY": "اليوم", "Enter": "إدخال", "DOVIA — Plan Smarter. Achieve More.": "DOVIA — خطّطي بذكاء وحقّقي المزيد", "Focus — DOVIA": "التركيز — DOVIA", "My Portfolio — DOVIA": "ملف إنجازي — DOVIA", "Choose a day": "اختاري يومًا", "Selected day's task completion": "نسبة إنجاز مهام اليوم المحدد", "Switch language to Arabic": "التبديل إلى اللغة العربية", "Switch language to English": "التبديل إلى اللغة الإنجليزية", "Storage unavailable": "التخزين غير متاح", "Let’s make today count.": "لنجعل هذا اليوم مثمرًا.", "Look at you go.": "انظري إلى ما أنجزتِه!", "One last thing.": "بقيت خطوة واحدة.", "Keep your pace.": "واصلي على وتيرتك.", "A fresh start.": "بداية جديدة.", "Focus": "تركيز", "Focus session complete": "اكتملت جلسة التركيز", "This task is already complete.": "اكتملت هذه المهمة بالفعل.", "That task is already complete.": "اكتملت هذه المهمة بالفعل.", "Choose a task to focus on.": "اختاري مهمة للتركيز عليها.", "Return to your planner and open a focus session from one of your tasks.": "عودي إلى مخططك وابدئي جلسة تركيز من إحدى مهامك.", "It may have been removed. Head back to your planner and choose another task.": "ربما أُزيلت المهمة. عودي إلى مخططك واختاري مهمة أخرى.", "Wonderful work. Choose another task whenever you’re ready.": "عمل رائع. اختاري مهمة أخرى عندما تكونين مستعدة.", "You already have a focus session open.": "لديك جلسة تركيز مفتوحة بالفعل.", "Choose a duration from 1 to 180 minutes.": "اختاري مدة من دقيقة إلى ١٨٠ دقيقة.", "You’re doing just fine. Keep going, one breath at a time.": "أنتِ بخير. واصلي بهدوء، نفسًا بعد نفس.", "Paused. Take a breath, then return when you’re ready.": "توقفت الجلسة مؤقتًا. خذي نفسًا، ثم عودي حين تكونين مستعدة.", "Your focus session is complete. Your task is checked off.": "اكتملت جلسة التركيز ووُضعت علامة إنجاز على المهمة.", "Your task is complete.": "اكتملت مهمتك.", "No saved tasks yet": "لا توجد مهام محفوظة بعد", "No character selected": "لم تُختَر شخصية", "Your selected character photo.": "صورة الشخصية التي اخترتِها.", "No character selected yet.": "لم تختاري شخصية بعد.", "Choose an avatar, or upload a photo.": "اختاري شخصية أو حمّلي صورة.", "Your task is checked off.": "تم إنجاز مهمتك.",
  };
  const reverse = Object.create(null);
  for (const [english, arabic] of Object.entries(translations)) {
    if (!(arabic in reverse)) reverse[arabic] = english;
  }
  const enTitle = document.title;
  let currentLanguage = "en";
  let currentTheme = "dark";
  let observer;

  function language() { return currentLanguage; }
  function theme() { return currentTheme; }
  function locale() { return currentLanguage === "ar" ? "ar-EG" : "en"; }
  function translatePattern(value, lang) {
    let match;
    if (lang === "ar") {
      if ((match = value.match(/^STEP (\d) OF (\d)$/))) return `الخطوة ${"٠١٢٣٤٥٦٧٨٩"[Number(match[1])]} من ${"٠١٢٣٤٥٦٧٨٩"[Number(match[2])]}`;
      if ((match = value.match(/^(\d+) of (\d+) (tasks?|task) complete$/i))) return `${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} من ${match[2].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} ${Number(match[2]) === 1 ? "مهمة" : "مهام"} مكتملة`;
      if ((match = value.match(/^(\d+) (tasks? completed|completed tasks?)$/i))) return `${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} ${Number(match[1]) === 1 ? "مهمة مكتملة" : "مهام مكتملة"}`;
      if ((match = value.match(/^(\d+) (tasks?|task)$/i))) return `${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} ${Number(match[1]) === 1 ? "مهمة" : "مهام"}`;
      if ((match = value.match(/^Level (\d+)$/))) return `المستوى ${match[1].replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])}`;
      if ((match = value.match(/^(\d+) \/ 5 tasks to Level (\d+)$/))) return `${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} / ٥ مهام للوصول إلى المستوى ${match[2].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])}`;
      if ((match = value.match(/^From (\d+) saved (tasks?|task)$/i))) return `من ${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} ${Number(match[1]) === 1 ? "مهمة محفوظة" : "مهام محفوظة"}`;
      if ((match = value.match(/^(\d+) completed$/i))) return `${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} مكتملة`;
      if ((match = value.match(/^You did it, (.+)!$/))) return `لقد أنجزتِها يا ${match[1]}!`;
      if (value === "You did it!") return "لقد أنجزتِها!";
      if ((match = value.match(/^Task completed: [“"](.+)[”"]$/))) return `اكتملت المهمة: «${match[1]}»`;
      if ((match = value.match(/^(.+) is selected\. You can change it(?: later)?(?: in your profile)?\.?$/))) return `تم اختيار ${match[1]}. يمكنك تغييرها لاحقًا من ملفك الشخصي.`;
      if ((match = value.match(/^(.+) selected\. You can change it later in your profile\.$/))) return `تم اختيار ${match[1]}. يمكنك تغييرها لاحقًا من ملفك الشخصي.`;
      if ((match = value.match(/^(.+) is selected\. You can change it or continue\.$/))) return `تم اختيار ${match[1]}. يمكنك تغييرها أو المتابعة.`;
      if ((match = value.match(/^(.+) selected\. Your Portfolio is updated\.$/))) return `تم اختيار ${match[1]}. حُدّث ملف إنجازك.`;
      if ((match = value.match(/^(\d+) small steps? still on your list\.$/))) return `ما زال على قائمتك ${match[1]} ${Number(match[1]) === 1 ? "خطوة صغيرة" : "خطوات صغيرة"}.`;
      if ((match = value.match(/^(\d+) tasks? completed today\. Take a moment to feel proud\.$/))) return `أنجزتِ ${match[1].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} ${Number(match[1]) === 1 ? "مهمة" : "مهام"} اليوم. خذي لحظة لتفخري بنفسك.`;
      if ((match = value.match(/^Finish or pause [“"](.+)[”"] first, then start another session\.$/))) return `أنهي جلسة «${match[1]}» أو أوقفيها مؤقتًا قبل بدء جلسة أخرى.`;
      if ((match = value.match(/^Profile initial for (.+); this is not a character portrait\.$/))) return `حرف أولي من ${match[1]} وليس صورة شخصية.`;
      if ((match = value.match(/^(.+)’s selected DOVIA character, (.+)$/))) return `شخصية DOVIA المختارة لـ ${match[1]}: ${match[2]}`;
      if ((match = value.match(/^(.+): (\d+) completed tasks?$/))) return `${match[1]}: ${match[2].replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)])} مهام مكتملة`;
      if ((match = value.match(/^Tasks for (.+)$/))) return `مهام يوم ${match[1]}`;
      if ((match = value.match(/^Plan for (.+)$/))) return `خطة يوم ${match[1]}`;
      if ((match = value.match(/^YOUR LIST · (.+)$/))) return `قائمتك · ${t(match[1])}`;
      if ((match = value.match(/^([A-Z][a-z]{2}) (\d{1,2})$/))) return `${match[2]} ${({ Jan:"يناير", Feb:"فبراير", Mar:"مارس", Apr:"أبريل", May:"مايو", Jun:"يونيو", Jul:"يوليو", Aug:"أغسطس", Sep:"سبتمبر", Oct:"أكتوبر", Nov:"نوفمبر", Dec:"ديسمبر" })[match[1]] || match[1]}`;
      if ((match = value.match(/^(.+): (\d+) completed task(?:s)?$/))) return `${match[1]}: ${match[2]} مهام مكتملة`;
      if ((match = value.match(/^Selected character: (.+)$/))) return `الشخصية المختارة: ${match[1]}`;
      if ((match = value.match(/^Select (.+)$/))) return `اختاري ${match[1]}`;
      if ((match = value.match(/^Edit profile for (.+)$/))) return `تعديل ملف ${match[1]}`;
      if ((match = value.match(/^Delete task: (.+)$/))) return `حذف المهمة: ${match[1]}`;
      if ((match = value.match(/^Open the focus timer for (.+)$/))) return `فتح مؤقت التركيز لمهمة ${match[1]}`;
      if ((match = value.match(/^Open focus session for (.+)$/))) return `فتح جلسة تركيز لمهمة ${match[1]}`;
      if ((match = value.match(/^Return to focus session for (.+)$/))) return `العودة إلى جلسة التركيز لمهمة ${match[1]}`;
      if ((match = value.match(/^Mark as (done|to do): (.+)$/))) return `${match[1] === "done" ? "تحديد كمكتملة" : "إعادتها إلى قائمة المهام"}: ${match[2]}`;
      if (value === "YOUR LIST · TODAY") return "قائمتك · اليوم";
      if ((match = value.match(/^today · (.+)$/))) return `اليوم · ${match[1]}`;
      if ((match = value.match(/^Completed tasks over the last seven days: (.+)$/))) return `المهام المكتملة خلال آخر سبعة أيام: ${match[1]}`;
    } else {
      if ((match = value.match(/^الخطوة ([٠-٩]) من ([٠-٩])$/))) return `STEP ${"٠١٢٣٤٥٦٧٨٩".indexOf(match[1])} OF ${"٠١٢٣٤٥٦٧٨٩".indexOf(match[2])}`;
      if ((match = value.match(/^([٠-٩]+) من ([٠-٩]+) (مهمة|مهام) مكتملة$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} of ${match[2].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} tasks complete`;
      if ((match = value.match(/^تم اختيار (.+)\. يمكنك تغييرها لاحقًا من ملفك الشخصي\.$/))) return `${match[1]} selected. You can change it later in your profile.`;
      if ((match = value.match(/^أنجزتِ ([٠-٩]+) (مهمة|مهام) اليوم\. خذي لحظة لتفخري بنفسك\.$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} tasks completed today. Take a moment to feel proud.`;
      if ((match = value.match(/^تم اختيار (.+)\. يمكنك تغييرها أو المتابعة\.$/))) return `${match[1]} is selected. You can change it or continue.`;
      if ((match = value.match(/^تم اختيار (.+)\. حُدّث ملف إنجازك\.$/))) return `${match[1]} selected. Your Portfolio is updated.`;
      if ((match = value.match(/^الشخصية المختارة: (.+)$/))) return `Selected character: ${match[1]}`;
      if ((match = value.match(/^اختاري (.+)$/))) return `Select ${match[1]}`;
      if ((match = value.match(/^حرف أولي من (.+) وليس صورة شخصية\.$/))) return `Profile initial for ${match[1]}; this is not a character portrait.`;
      if ((match = value.match(/^شخصية DOVIA المختارة لـ (.+): (.+)$/))) return `${match[1]}'s selected DOVIA character, ${match[2]}`;
      if ((match = value.match(/^أنهي جلسة «(.+)» أو أوقفيها مؤقتًا قبل بدء جلسة أخرى\.$/))) return `Finish or pause “${match[1]}” first, then start another session.`;
      if ((match = value.match(/^ما زال على قائمتك (.+) (خطوة صغيرة|خطوات صغيرة)\.$/))) return `${match[1]} small steps still on your list.`;
      if ((match = value.match(/^([٠-٩]+) (مهمة|مهام)$/))) { const count = Number(match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))); return `${count} ${count === 1 ? "task" : "tasks"}`; }
      if ((match = value.match(/^([٠-٩]+) (مهمة مكتملة|مهام مكتملة)$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} tasks completed`;
      if ((match = value.match(/^من ([٠-٩]+) (مهمة محفوظة|مهام محفوظة)$/))) return `From ${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} saved tasks`;
      if ((match = value.match(/^([٠-٩]+) مكتملة$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} completed`;
      if ((match = value.match(/^([٠-٩]+) \/ ٥ مهام للوصول إلى المستوى ([٠-٩]+)$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} / 5 tasks to Level ${match[2].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))}`;
      if (value === "لقد أنجزتِ!") return "You did it!";
      if (value === "العودة إلى جلسة التركيز النشطة") return "Return to active focus session";
      if ((match = value.match(/^المستوى (.+)$/))) return `Level ${match[1].replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))}`;
      if ((match = value.match(/^لقد أنجزتِها يا (.+)!$/))) return `You did it, ${match[1]}!`;
      if ((match = value.match(/^اكتملت المهمة: «(.+)»$/))) return `Task completed: “${match[1]}”`;
      if ((match = value.match(/^مهام يوم (.+)$/))) return `Tasks for ${match[1]}`;
      if ((match = value.match(/^خطة يوم (.+)$/))) return `Plan for ${match[1]}`;
      if ((match = value.match(/^قائمتك · (.+)$/))) return `YOUR LIST · ${match[1] === "اليوم" ? "TODAY" : t(match[1])}`;
      if ((match = value.match(/^حذف المهمة: (.+)$/))) return `Delete task: ${match[1]}`;
      if ((match = value.match(/^فتح مؤقت التركيز لمهمة (.+)$/))) return `Open the focus timer for ${match[1]}`;
      if ((match = value.match(/^فتح جلسة تركيز لمهمة (.+)$/))) return `Open focus session for ${match[1]}`;
      if ((match = value.match(/^العودة إلى جلسة التركيز لمهمة (.+)$/))) return `Return to focus session for ${match[1]}`;
      if (value === "Return to active focus session") return "العودة إلى جلسة التركيز النشطة";
      if ((match = value.match(/^تم اختيار (.+)\. حُدّث ملف إنجازك\.$/))) return `${match[1]} selected. Your Portfolio is updated.`;
      if ((match = value.match(/^تم اختيار (.+)\. يمكنك تغييرها أو المتابعة\.$/))) return `${match[1]} is selected. You can change it or continue.`;
      if ((match = value.match(/^(.+): (\d+) مهام مكتملة$/))) return `${match[1]}: ${match[2]} completed tasks`;
      if ((match = value.match(/^([٠-٩]+) مهام مكتملة$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} tasks completed`;
      if ((match = value.match(/^([٠-٩]+) مهام$/))) return `${match[1].replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))} tasks`;
      if (value === "لقد أنجزتِها!") return "You did it!";
      if ((match = value.match(/^(تحديد كمكتملة|إعادتها إلى قائمة المهام): (.+)$/))) return `${match[1] === "تحديد كمكتملة" ? "Mark as done" : "Mark as to do"}: ${match[2]}`;
      if (value === "قائمتك · اليوم") return "YOUR LIST · TODAY";
      if ((match = value.match(/^اليوم · (.+)$/))) return `today · ${match[1]}`;
      if ((match = value.match(/^المهام المكتملة خلال آخر سبعة أيام: (.+)$/))) return `Completed tasks over the last seven days: ${match[1]}`;
      if ((match = value.match(/^تعديل ملف (.+)$/))) return `Edit profile for ${match[1]}`;
    }
    return value;
  }
  function t(value) {
    const text = String(value ?? "");
    const trimmed = text.trim();
    if (!trimmed) return text;
    if (currentLanguage === "ar") return translations[trimmed] || translatePattern(trimmed, "ar");
    return reverse[trimmed] || translatePattern(trimmed, "en");
  }
  function skipTranslation(element) {
    return element.closest("script,style,svg,[data-no-translate],.task-text,.focus-task,.recent-item__name,#headingName,#profileName") !== null;
  }
  function translateNode(node) {
    const parent = node.parentElement;
    if (!parent || skipTranslation(parent)) return;
    const raw = node.nodeValue || "";
    const trimmed = raw.trim();
    if (!trimmed) return;
    const translated = t(trimmed);
    if (translated !== trimmed) node.nodeValue = raw.replace(trimmed, translated);
  }
  function translateSubtree(root = document.body) {
    if (!root) return;
    const element = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (element && skipTranslation(element)) return;
    if (root.nodeType === Node.TEXT_NODE) { translateNode(root); return; }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || skipTranslation(parent)) return NodeFilter.FILTER_REJECT;
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    });
    while (walker.nextNode()) translateNode(walker.currentNode);
    if (root.nodeType === Node.ELEMENT_NODE) {
      for (const attribute of ["placeholder", "aria-label", "title", "alt"]) {
        if (!root.hasAttribute(attribute)) continue;
        const current = root.getAttribute(attribute);
        const next = t(current);
        if (next !== current) root.setAttribute(attribute, next);
      }
      root.querySelectorAll?.("[placeholder],[aria-label],[title],[alt]").forEach((node) => {
        if (skipTranslation(node)) return;
        for (const attribute of ["placeholder", "aria-label", "title", "alt"]) {
          if (!node.hasAttribute(attribute)) continue;
          const current = node.getAttribute(attribute);
          const next = t(current);
          if (next !== current) node.setAttribute(attribute, next);
        }
      });
    }
  }
  function updateControls() {
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.textContent = currentLanguage === "en" ? "العربية" : "English";
      button.setAttribute("aria-label", currentLanguage === "en" ? "Switch language to Arabic" : "تغيير اللغة إلى الإنجليزية");
      button.setAttribute("title", currentLanguage === "en" ? "العربية" : "English");
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const next = currentTheme === "dark" ? "light" : "dark";
      const label = currentLanguage === "ar" ? (next === "light" ? "فاتح" : "داكن") : (next === "light" ? "Light" : "Dark");
      const accessible = currentLanguage === "ar" ? `التبديل إلى المظهر ${label}` : `Switch to ${label.toLowerCase()} mode`;
      button.setAttribute("aria-label", accessible);
      button.setAttribute("title", accessible);
      const icon = button.querySelector("[data-theme-icon]");
      if (icon) icon.textContent = next === "light" ? "☼" : "☾";
      const labelNode = button.querySelector("[data-theme-label]");
      if (labelNode) labelNode.textContent = label;
    });
  }
  function updateThemeArtwork() {
    document.querySelectorAll("[data-theme-dark-src][data-theme-light-src]").forEach((image) => {
      const source = currentTheme === "light" ? image.dataset.themeLightSrc : image.dataset.themeDarkSrc;
      if (!source || image.dataset.appliedThemeSrc === source) return;
      image.dataset.appliedThemeSrc = source;
      image.src = source;
    });
  }
  function apply({ translate = true } = {}) {
    document.documentElement.dataset.theme = currentTheme;
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    const color = currentTheme === "dark" ? "#052F27" : "#F4F1E8";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = color;
    updateControls();
    updateThemeArtwork();
    if (translate) {
      if (observer) observer.disconnect();
      if (document.body) translateSubtree(document.body);
      const title = t(enTitle);
      if (title !== document.title) document.title = title;
      if (observer && document.body) observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title", "alt"] });
    }
    window.dispatchEvent(new CustomEvent("dovia:preferences-change", { detail: { language: currentLanguage, theme: currentTheme } }));
  }
  function setLanguage(next, persist = true) {
    currentLanguage = next === "ar" ? "ar" : "en";
    if (persist) { try { localStorage.setItem(LANGUAGE_KEY, currentLanguage); } catch {} }
    apply();
  }
  function setTheme(next, persist = true) {
    currentTheme = next === "light" ? "light" : "dark";
    if (persist) { try { localStorage.setItem(THEME_KEY, currentTheme); } catch {} }
    apply({ translate: false });
  }
  try {
    currentLanguage = localStorage.getItem(LANGUAGE_KEY) === "ar" ? "ar" : "en";
    currentTheme = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {}
  apply({ translate: false });
  document.addEventListener("click", (event) => {
    const languageButton = event.target.closest("[data-language-toggle]");
    if (languageButton) { setLanguage(currentLanguage === "en" ? "ar" : "en"); return; }
    if (event.target.closest("[data-theme-toggle]")) setTheme(currentTheme === "dark" ? "light" : "dark");
  });
  window.addEventListener("storage", (event) => {
    if (event.key === LANGUAGE_KEY && event.newValue) setLanguage(event.newValue, false);
    if (event.key === THEME_KEY && event.newValue) setTheme(event.newValue, false);
  });
  window.addEventListener("DOMContentLoaded", () => {
    observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData") translateNode(record.target);
        else record.addedNodes.forEach((node) => translateSubtree(node));
        if (record.type === "attributes") translateSubtree(record.target);
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title", "alt"] });
    apply();
  });
  window.DoviaPrefs = { language, theme, locale, t, setLanguage, setTheme, translate: () => translateSubtree(document.body) };
})();
