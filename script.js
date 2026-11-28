(function () {
  "use strict";
  var root = document.documentElement;

  /* Тіл ауыстыру: қазақша / орысша / ағылшынша */
  var TR = {"Жұлдызай": ["Жулдызай", "Zhuldyzai"], "Басты бет": ["Главная", "Home"], "Мен туралы": ["Обо мне", "About me"], "Дағдылар": ["Навыки", "Skills"], "Портфолио": ["Портфолио", "Portfolio"], "Байланыс": ["Контакты", "Contact"], "Жауапты, белсенді, мақсатшыл": ["Ответственная, активная, целеустремлённая", "Responsible, active, goal-driven"], "Мен — жауапты, белсенді, ізденімпаз және мақсатшыл студентпін. Жаңа мүмкіндіктерге ашықпын, қызығушылық танытқан істерімді уақытылы әрі нәтижелі орындауға тырысамын. Адамдармен тез тіл табысып, командада жұмыс істей аламын.": ["Я ответственная, активная, любознательная и целеустремлённая студентка. Открыта новым возможностям, стараюсь выполнять интересующие меня дела вовремя и результативно. Быстро нахожу общий язык с людьми и умею работать в команде.", "I am a responsible, active, curious and goal-driven student. I am open to new opportunities and try to complete the things I care about on time and with good results. I connect with people quickly and work well in a team."], "Қазіргі уақытта «Глюкоза» ҰБТ-ға дайындық курсында география пәні бойынша куратор қызметін атқарып, ұйымдастырушылық және коммуникациялық дағдыларымды дамытып келемін. Қоғамдық жұмыстар мен волонтерлік қызметке белсенді қатысамын.": ["Сейчас я работаю куратором по географии на подготовительных курсах к ЕНТ «Глюкоза» и развиваю организаторские и коммуникативные навыки. Активно участвую в общественной работе и волонтёрской деятельности.", "I currently work as a geography curator at the “Glyukoza” UNT preparation course, developing my organizational and communication skills. I take an active part in community work and volunteering."], "Білімі": ["Образование", "Education"], "Мамандығы: Туризм және қонақжайлылық": ["Специальность: Туризм и гостеприимство", "Major: Tourism and Hospitality"], "Курс: 1-курс": ["Курс: 1-й курс", "Year: 1st year"], "Білім деңгейі: жоғары білім (оқу үстінде)": ["Уровень: высшее образование (в процессе обучения)", "Level: higher education (in progress)"], "Жұмыс тәжірибесі": ["Опыт работы", "Work experience"], "Қызметім": ["Моя деятельность", "What I do"], "География пәні бойынша куратор": ["Куратор по географии", "Geography curator"], "«Глюкоза» ҰБТ-ға дайындық курсы · қазіргі уақытта": ["Подготовительные курсы к ЕНТ «Глюкоза» · по настоящее время", "“Glyukoza” UNT preparation course · currently"], "География пәнінен ҰБТ-ға дайындалатын оқушылармен жұмыс істеймін. Бұл қызмет коммуникациялық, ұйымдастырушылық және көшбасшылық қабілеттерімді дамытуға көмектесіп жатыр.": ["Работаю со школьниками, которые готовятся к ЕНТ по географии. Эта работа помогает развивать коммуникативные, организаторские и лидерские качества.", "I work with students preparing for the UNT in geography. This role helps me develop my communication, organizational and leadership skills."], "Қызығушылықтар": ["Интересы", "Interests"], "Не қызықтырады": ["Что мне интересно", "What interests me"], "Саяхат және халықаралық туризм": ["Путешествия и международный туризм", "Travel and international tourism"], "Әртүрлі елдердің мәдениеті мен дәстүрлерін зерттеу": ["Изучение культуры и традиций разных стран", "Exploring the cultures and traditions of different countries"], "Көшбасшылық және тұлғалық даму": ["Лидерство и личностное развитие", "Leadership and personal growth"], "Ұйымдастырушылық жұмыстар": ["Организаторская работа", "Organizing events and projects"], "Шет тілдерін үйрену": ["Изучение иностранных языков", "Learning foreign languages"], "Халықаралық білім беру бағдарламалары": ["Международные образовательные программы", "International education programs"], "Болашақ мақсаттарым": ["Мои цели на будущее", "My future goals"], "Қайда бара жатырмын": ["Куда я иду", "Where I am heading"], "Басты мақсатым — халықаралық туризм саласында кәсіби маман болып қалыптасу. Болашақта туристік агенттіктерде немесе халықаралық авиациялық компанияларда жұмыс істеп, тәжірибе жинағым келеді.": ["Моя главная цель — стать профессионалом в сфере международного туризма. В будущем хочу набираться опыта в туристических агентствах или международных авиакомпаниях.", "My main goal is to become a professional in international tourism. In the future I would like to gain experience at travel agencies or international airlines."], "Erasmus+ және академиялық мобильділік бағдарламалары арқылы шетелде білім алу": ["Учёба за рубежом по программам Erasmus+ и академической мобильности", "Studying abroad through Erasmus+ and academic mobility programs"], "Work and Travel бағдарламасына қатысу": ["Участие в программе Work and Travel", "Taking part in the Work and Travel program"], "Duolingo арқылы ағылшын тілін жетілдіру": ["Совершенствование английского языка через Duolingo", "Improving my English with Duolingo"], "Халықаралық тәжірибе жинап, кәсіби байланыстар орнату": ["Накопление международного опыта и установление профессиональных связей", "Gaining international experience and building professional connections"], "Болашақта жеке бизнесімді қалыптастыру және дамыту": ["Создание и развитие собственного бизнеса в будущем", "Building and growing my own business in the future"], "© 2026 Қалдарбек Жұлдызай · Narxoz University": ["© 2026 Калдарбек Жулдызай · Narxoz University", "© 2026 Zhuldyzai Kaldarbek · Narxoz University"], "Сайт жасанды интеллект көмегімен әзірленді": ["Сайт создан с помощью искусственного интеллекта", "Website built with the help of artificial intelligence"], "Жазыңыз, сөйлесейік": ["Напишите, давайте поговорим", "Get in touch"], "Көшіру": ["Копировать", "Copy"], "Телефон": ["Телефон", "Phone"], "Университет": ["Университет", "University"], "Мамандығы": ["Специальность", "Major"], "Туризм және қонақжайлылық": ["Туризм и гостеприимство", "Tourism and Hospitality"], "Хабарлама жазу": ["Написать сообщение", "Send a message"], "Атыңыз": ["Ваше имя", "Your name"], "Электрондық пошта": ["Электронная почта", "Email"], "Хабарлама": ["Сообщение", "Message"], "Жіберу": ["Отправить", "Send"], "Демонстрациялық форма: деректер серверге жіберілмейді.": ["Демонстрационная форма: данные на сервер не отправляются.", "Demo form: no data is sent to a server."], "Жеке сайт-портфолио": ["Личный сайт-портфолио", "Personal portfolio website"], "Сәлем, мен": ["Привет, я", "Hi, I am"], "Narxoz University-дің «Туризм және қонақжайлылық» мамандығының 1-курс студентімін. Халықаралық туризм саласында кәсіби маман болуды мақсат етемін.": ["Я студентка 1 курса специальности «Туризм и гостеприимство» Narxoz University. Моя цель — стать профессионалом в сфере международного туризма.", "I am a first-year student of Tourism and Hospitality at Narxoz University. My goal is to become a professional in international tourism."], "Түйіндемені жүктеу": ["Скачать резюме", "Download resume"], "Байланысу": ["Связаться", "Contact me"], "Студент": ["Студентка", "Student"], "Куратор": ["Куратор", "Curator"], "Аты-жөні": ["Имя", "Name"], "Қалдарбек Жұлдызай": ["Калдарбек Жулдызай", "Zhuldyzai Kaldarbek"], "Оқу орны": ["Университет", "University"], "Курс": ["Курс", "Year"], "1-курс": ["1 курс", "1st year"], "Қазір": ["Сейчас", "Now"], "Мақсат": ["Цель", "Goal"], "Халықаралық туризм": ["Международный туризм", "International tourism"], "Туризм маманы": ["Специалист по туризму", "Future tourism"], "болашақта": ["в будущем", "professional"], "Қысқаша": ["Коротко", "At a glance"], "Менің жолым": ["Мой путь", "My path"], "Білім": ["Образование", "Education"], "Туризм және қонақжайлылық мамандығы, 1-курс, жоғары білім.": ["Специальность «Туризм и гостеприимство», 1 курс, высшее образование.", "Tourism and Hospitality, 1st year, higher education."], "Толығырақ →": ["Подробнее →", "Read more →"], "Тәжірибе": ["Опыт", "Experience"], "«Глюкоза» ҰБТ-ға дайындық курсында оқушылармен жұмыс істеймін.": ["Работаю со школьниками на подготовительных курсах к ЕНТ «Глюкоза».", "I work with students at the “Glyukoza” UNT preparation course."], "Жетістіктер": ["Достижения", "Achievements"], "Олимпиадалар мен жарыстар": ["Олимпиады и соревнования", "Olympiads and competitions"], "Химия, информатика, волейбол және зияткерлік сайыстардағы жүлделі орындар.": ["Призовые места по химии, информатике, волейболу и интеллектуальным конкурсам.", "Prize places in chemistry, informatics, volleyball and intellectual contests."], "Портфолио →": ["Портфолио →", "Portfolio →"], "Менің цифрлық аватарым": ["Мой цифровой аватар", "My digital avatar"], "Өзім туралы бейнетаныстырылым": ["Видеопредставление обо мне", "A short video about me"], "Браузеріңіз бейнені қолдамайды.": ["Ваш браузер не поддерживает видео.", "Your browser does not support video."], "Бейнетаныстырылым жақын арада осы жерде пайда болады.": ["Видеопредставление скоро появится здесь.", "The video will appear here soon."], "Бейне жасанды интеллект көмегімен жасалды": ["Видео создано с помощью искусственного интеллекта", "Video created with the help of artificial intelligence"], "Жобалар, жетістіктер, сертификаттар": ["Проекты, достижения, сертификаты", "Projects, achievements, certificates"], "Жобалар және қоғамдық қызмет": ["Проекты и общественная деятельность", "Projects and community work"], "Не істедім": ["Чем я занималась", "What I have done"], "Волонтерлік": ["Волонтёрство", "Volunteering"], "«Айна» волонтерлік ұйымы": ["Волонтёрская организация «Айна»", "“Aina” volunteer organization"], "Ұйым мүшесі, 3 айлық тәжірибе.": ["Член организации, 3 месяца опыта.", "Member, 3 months of experience."], "Балалармен жұмыс істеу": ["Работа с детьми", "Working with children"], "Олардың білім алуына көмектесу": ["Помощь в учёбе", "Helping them with their studies"], "Сабақ оқу барысында қолдау көрсету": ["Поддержка в процессе обучения", "Supporting them while they study"], "Қоғамдық және қайырымдылық бастамаларына қатысу": ["Участие в общественных и благотворительных инициативах", "Taking part in community and charity initiatives"], "Университеттегі кітап жобасы": ["Книжный проект в университете", "University book project"], "Жобаның ұйымдастырушылар тобының мүшесі. Университеттік жобаны ұйымдастыру жұмыстарына қатыстым.": ["Член организационной группы проекта. Участвовала в организации университетского проекта.", "Member of the project's organizing team. I took part in organizing the university project."], "Жетістіктер мен марапаттар": ["Достижения и награды", "Achievements and awards"], "Жүлделі орындар": ["Призовые места", "Prize places"], "Барлығы": ["Все", "All"], "Спорт": ["Спорт", "Sports"], "Олимпиада және сайыстар": ["Олимпиады и конкурсы", "Olympiads and contests"], "Ауданаралық волейбол жарысы": ["Межрайонные соревнования по волейболу", "Inter-district volleyball competition"], "II және III орын": ["II и III место", "2nd and 3rd place"], "Тоғызқұмалақ спорттық жарысы": ["Соревнования по тогызкумалаку", "Togyzkumalak competition"], "III орын": ["III место", "3rd place"], "Химия, мектепішілік жарыс": ["Химия, школьный конкурс", "Chemistry, school contest"], "I орын": ["I место", "1st place"], "Химия, аудандық жарыс": ["Химия, районный конкурс", "Chemistry, district contest"], "II орын": ["II место", "2nd place"], "«Зерделі жүйріктер» сайысы": ["Конкурс «Зерделі жүйріктер»", "“Zerdeli Zhuirikter” contest"], "Информатика, аудандық жарыс": ["Информатика, районный конкурс", "Informatics, district contest"], "«Қамар сұлу» кітабы бойынша жарыс": ["Конкурс по книге «Қамар сұлу»", "Contest on the book “Qamar Sulu”"], "Сертификаттар": ["Сертификаты", "Certificates"], "Құжаттар": ["Документы", "Documents"], "Сертификат": ["Сертификат", "Certificate"], "Жасанды интеллектке шолу бойынша сертификат.": ["Сертификат по обзору искусственного интеллекта.", "Certificate for the overview of artificial intelligence."], "Марапаттар": ["Награды", "Awards"], "Жарыстар сертификаттары": ["Сертификаты конкурсов", "Contest certificates"], "Химия, информатика, спорттық және зияткерлік жарыстардағы жетістіктерге берілген марапаттар мен сертификаттар.": ["Награды и сертификаты за достижения в химии, информатике, спортивных и интеллектуальных соревнованиях.", "Awards and certificates for achievements in chemistry, informatics, sports and intellectual contests."], "Адамдармен жұмыс — менің күшті жағым": ["Работа с людьми — моя сильная сторона", "Working with people is my strength"], "Кәсіби дағдылар": ["Профессиональные навыки", "Professional skills"], "Тиімді коммуникация": ["Эффективная коммуникация", "Effective communication"], "Командада жұмыс": ["Работа в команде", "Teamwork"], "Көшбасшылық": ["Лидерство", "Leadership"], "Ұйымдастырушылық": ["Организаторские навыки", "Organization"], "Уақытты басқару": ["Управление временем", "Time management"], "Мәселелерді шешу": ["Решение проблем", "Problem solving"], "Жауапкершілік": ["Ответственность", "Responsibility"], "Презентация жасау": ["Создание презентаций", "Making presentations"], "Оқушыларға мотивация беру": ["Мотивация школьников", "Motivating students"], "Ақпарат іздеу және талдау": ["Поиск и анализ информации", "Finding and analyzing information"], "Техникалық дағдылар": ["Технические навыки", "Technical skills"], "Бағдарламалау тілдері": ["Языки программирования", "Programming languages"], "Қазіргі уақытта бағдарламалау тілдерін үйрену үстіндемін. Цифрлық технологиялар мен IT саласындағы білімімді жетілдіруге қызығамын.": ["Сейчас изучаю языки программирования. Хочу совершенствовать знания в области цифровых технологий и IT.", "I am currently learning programming languages. I want to improve my knowledge of digital technologies and IT."], "Тілдерді меңгеру": ["Владение языками", "Languages"], "Қазақ тілі": ["Казахский язык", "Kazakh"], "ана тілі": ["родной", "native"], "Орыс тілі": ["Русский язык", "Russian"], "Ағылшын тілі": ["Английский язык", "English"], "Негізгі мәзір": ["Главное меню", "Main menu"], "Қараңғы режимге ауысу": ["Включить тёмный режим", "Switch to dark mode"], "Жарық режимге ауысу": ["Включить светлый режим", "Switch to light mode"], "Мәзір": ["Меню", "Menu"], "Қысқаша мәлімет": ["Краткая информация", "Summary"], "Фотосурет": ["Фотография", "Photo"], "Жетістіктерді сүзгілеу": ["Фильтр достижений", "Filter achievements"], "Тіл": ["Язык", "Language"], "Көшірілді": ["Скопировано", "Copied"], "Атыңызды жазыңыз (кемінде 2 таңба).": ["Введите имя (не менее 2 символов).", "Enter your name (at least 2 characters)."], "Электрондық пошта дұрыс емес. Мысалы: name@mail.kz": ["Неверный адрес почты. Например: name@mail.kz", "Invalid email address. For example: name@mail.kz"], "Хабарлама кемінде 10 таңбадан тұруы керек.": ["Сообщение должно содержать не менее 10 символов.", "The message must be at least 10 characters long."], "Рахмет, ": ["Спасибо, ", "Thank you, "], "! Бұл демонстрациялық форма: деректер серверге жіберілмейді.": ["! Это демонстрационная форма: данные на сервер не отправляются.", "! This is a demo form: no data is sent to a server."], "Қалдарбек Жұлдызай — портфолио": ["Калдарбек Жулдызай — портфолио", "Zhuldyzai Kaldarbek — portfolio"], "Мен туралы — Қалдарбек Жұлдызай": ["Обо мне — Калдарбек Жулдызай", "About me — Zhuldyzai Kaldarbek"], "Дағдылар — Қалдарбек Жұлдызай": ["Навыки — Калдарбек Жулдызай", "Skills — Zhuldyzai Kaldarbek"], "Портфолио — Қалдарбек Жұлдызай": ["Портфолио — Калдарбек Жулдызай", "Portfolio — Zhuldyzai Kaldarbek"], "Байланыс — Қалдарбек Жұлдызай": ["Контакты — Калдарбек Жулдызай", "Contact — Zhuldyzai Kaldarbek"]};
  var lang = "kk";
  function t(s) {
    if (lang === "kk") return s;
    var e = TR[s];
    return e ? e[lang === "ru" ? 0 : 1] : s;
  }
  var ATTRS = ["aria-label", "alt", "title"];
  var origText = new WeakMap();
  var origTitle = document.title;
  function walk(node, fn) {
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return p === "SCRIPT" || p === "STYLE" || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(fn);
  }
  function applyLang(next) {
    lang = next;
    document.documentElement.setAttribute("lang", lang);
    walk(document.body, function (n) {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      var src = origText.get(n);
      var key = src.replace(/\s+/g, " ").trim();
      var lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
      n.nodeValue = lead + t(key) + trail;
    });
    document.querySelectorAll("[aria-label],[alt],[title]").forEach(function (el) {
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var k = "data-kk-" + a;
        if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
        el.setAttribute(a, t(el.getAttribute(k)));
      });
    });
    document.title = t(origTitle);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll(".err").forEach(function (e) { e.textContent = ""; });
    var res = document.getElementById("form-result");
    if (res) res.hidden = true;
    if (typeof paintToggle === "function") paintToggle();
  }

  /* Қараңғы / жарық режим */
  var toggle = document.getElementById("theme-toggle");
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function paintToggle() {
    if (!toggle) return;
    var dark = currentTheme() === "dark";
    toggle.textContent = dark ? "☀" : "☾";
    toggle.setAttribute("data-kk-aria-label", dark ? "Жарық режимге ауысу" : "Қараңғы режимге ауысу");
    toggle.setAttribute("aria-label", t(dark ? "Жарық режимге ауысу" : "Қараңғы режимге ауысу"));
  }
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  } catch (e) {}
  paintToggle();
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paintToggle();
    });
  }

  /* Мобильді мәзір */
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  }

  /* Бір беттік режим (онлайн нұсқа үшін) */
  if (document.querySelector("[data-spa]")) {
    var pages = document.querySelectorAll("[data-page]");
    var links = document.querySelectorAll("#nav a");
    var titles = { home: "Басты бет", about: "Мен туралы", skills: "Дағдылар", portfolio: "Портфолио", contact: "Байланыс" };
    var route = function () {
      var name = (location.hash || "#home").slice(1);
      if (!titles[name]) name = "home";
      pages.forEach(function (p) { p.hidden = p.getAttribute("data-page") !== name; });
      links.forEach(function (a) {
        if (a.getAttribute("data-link") === name) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      });
      window.scrollTo(0, 0);
      closeMenu();
    };
    window.addEventListener("hashchange", route);
    route();
  }

  /* Жетістіктерді сүзгілеу */
  var filters = document.querySelectorAll(".filter");
  var awards = document.querySelectorAll("[data-cat]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      awards.forEach(function (a) { a.hidden = !(cat === "all" || a.getAttribute("data-cat") === cat); });
    });
  });

  /* Көшіру батырмалары */
  document.querySelectorAll(".copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = t("Көшірілді");
        setTimeout(function () { btn.textContent = old; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  });

  /* Байланыс формасын тексеру (демо, серверге жібермейді) */
  var form = document.getElementById("contact-form");
  if (form) {
    var setErr = function (id, msg) {
      var el = document.getElementById(id + "-err");
      if (el) el.textContent = msg;
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var msg = form.elements["message"].value.trim();
      var ok = true;
      setErr("name", ""); setErr("email", ""); setErr("message", "");
      if (name.length < 2) { setErr("name", t("Атыңызды жазыңыз (кемінде 2 таңба).")); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr("email", t("Электрондық пошта дұрыс емес. Мысалы: name@mail.kz")); ok = false; }
      if (msg.length < 10) { setErr("message", t("Хабарлама кемінде 10 таңбадан тұруы керек.")); ok = false; }
      var result = document.getElementById("form-result");
      if (ok) {
        result.hidden = false;
        result.textContent = t("Рахмет, ") + name + t("! Бұл демонстрациялық форма: деректер серверге жіберілмейді.");
        form.reset();
      } else {
        result.hidden = true;
      }
    });
  }

  /* Бейне табылмаса, түсінікті хабарлама көрсету */
  document.querySelectorAll("video").forEach(function (v) {
    var src = v.querySelector("source");
    var fallback = document.getElementById("video-empty");
    var show = function () { v.hidden = true; if (fallback) fallback.hidden = false; };
    if (src) src.addEventListener("error", show);
    v.addEventListener("error", show);
  });

  /* Фото табылмаса, әріптер қалады */
  document.querySelectorAll(".photo img").forEach(function (img) {
    var drop = function () { img.remove(); };
    img.addEventListener("error", drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      applyLang(l);
      try { localStorage.setItem("lang", l); } catch (e) {}
    });
  });
  var savedLang = null;
  try { savedLang = localStorage.getItem("lang"); } catch (e) {}
  if (savedLang === "ru" || savedLang === "en") applyLang(savedLang);
  else applyLang("kk");
})();
