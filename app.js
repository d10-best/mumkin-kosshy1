/* Мүмкін — карта возможностей своего города. Всё хранится только на устройстве. */
(function () {
  "use strict";
  var KEY = "mumkin_v1";
  var DATA = null;

  // ---------- Тексты на двух языках ----------
  var T = {
    ru: {
      tag: "возможности рядом с домом",
      homeTitle: "Что можно делать в {city} уже сейчас?",
      homeText: "Ответь на 5 вопросов. Приложение подберёт кружки, наставников и места, где можно попробовать профессию, и поможет отправить первое сообщение.",
      homeNote: "Без регистрации. Имя и телефон не нужны. Ответы остаются только в твоём телефоне.",
      start: "Начать", continue: "Мои заявки", next: "Дальше", back: "Назад", show: "Показать мои варианты",
      q1: "В каком ты классе?", grad: "Уже окончил(а)",
      q2: "Что тебе интересно? Выбери до трёх",
      q3: "Чего хочешь сейчас больше всего?",
      q4: "Сколько часов в неделю готов(а) тратить?",
      q5: "Что думаешь о жизни после школы?",
      want: { learn: "Учиться: кружок или секция", try: "Попробовать профессию на деле", meet: "Поговорить со взрослым из этой сферы" },
      hours: { 2: "1–2 часа", 4: "3–5 часов", 8: "6 и больше" },
      plan: { stay: "Хочу остаться здесь", back: "Уеду учиться, потом, может, вернусь", leave: "Скорее уеду", unsure: "Пока не знаю" },
      interests: { it: "IT и программирование", eng: "Техника и роботы", med: "Медицина", edu: "Педагогика, работа с детьми", agro: "Агро и животные", biz: "Бизнес", art: "Творчество, дизайн, медиа", sport: "Спорт", service: "Сервис и общение с людьми", law: "Право и госслужба", social: "Волонтёрство" },
      resTitle: "Твои варианты в {city}", resSub: "Подобрано по твоим ответам. Чем выше балл, тем лучше подходит.",
      pathTitle: "Твой маршрут", stage: { learn: "Учиться", try: "Попробовать", meet: "Поговорить" },
      why: "Почему подходит", act: { join: "Записаться", trial: "Попроситься на пробу", meeting: "Попросить встречу", visit: "Попросить экскурсию", volunteer: "Стать волонтёром" },
      unverified: "контакты не найдены, напишем через молодёжный центр", nearby: "Астана, рядом",
      free: "бесплатно", r: {
        interest: "совпадает с интересом «{x}»", want: "это то, что ты хочешь сейчас: {x}", hours: "укладывается в твоё время",
        hoursOver: "нужно больше времени, чем ты указал(а)", free: "бесплатно", verified: "контакты проверены", stay: "поможет построить путь здесь",
        back: "пригодится для поступления и связей дома", unsure: "можно попробовать без обязательств", liked: "тебе нравились похожие варианты", disliked: "похожее тебе не подошло"
      },
      reqTitle: "Сообщение для: {org}", reqSub: "Проверь текст. Его можно поправить. Отправится с твоего телефона.",
      when: "Когда тебе удобно?", whenOpt: { weekday: "в будни после уроков", sat: "в субботу", any: "в любое удобное для вас время" },
      nameLbl: "Как подписаться (необязательно, не сохраняется)", namePh: "Например: Ерлан",
      sendWa: "Отправить в WhatsApp", call: "Позвонить", ig: "Написать в Instagram", mail: "Отправить на почту", copy: "Скопировать текст", copied: "Текст скопирован",
      via: "Контактов этого места нет в открытом доступе, поэтому сообщение уйдёт в Молодёжный ресурсный центр Косшы. Там помогут связаться.",
      msg: {
        hello: "Здравствуйте!", me: "Я ученик(ца) {g} класса из Косшы.", grad: "Я недавно окончил(а) школу, живу в Косшы.",
        interest: "Мне интересно: {x}.",
        join: "Хочу узнать, можно ли записаться к вам: «{o}». Сколько это стоит и когда занятия?",
        trial: "Можно ли прийти к вам на пробное занятие или на один день посмотреть, как всё устроено?",
        meeting: "Можно ли встретиться на 15–20 минут и задать несколько вопросов о вашей работе и о том, с чего начать?",
        visit: "Можно ли прийти на короткую экскурсию и посмотреть, как устроена работа?",
        volunteer: "Хочу помочь волонтёром на ближайшем городском мероприятии. Как это сделать?",
        viaAsk: "Подскажите, пожалуйста, как связаться с «{o}»? Мне интересно: {x}.",
        when: "Мне удобно {w}.", bye: "Спасибо!", tag: "(сообщение через приложение «Мүмкін»)"
      },
      planTitle: "Готово! Что дальше", planSent: "Сегодня: сообщение отправлено", planWait: "Через 3 дня: если не ответили, позвони или напиши ещё раз", planGo: "Когда ответят: договорись о дне и отметь статус ниже",
      planTip: "Совет: на первую встречу возьми блокнот и подготовь 2 вопроса.",
      more: "Выбрать ещё вариант",
      myTitle: "Мои заявки", none: "Пока нет заявок. Пройди опрос и выбери вариант.",
      st: { sent: "Отправлено", reply: "Ответили", went: "Сходил(а)", no: "Не моё" },
      remind: "Без ответа уже {d} дн. Напомни о себе.",
      statsTitle: "Метрика", statsText: "Главная метрика: доля тех, кто прошёл опрос и отправил хотя бы одну заявку. Цель: 30%. Счётчик ведётся только на этом телефоне.",
      f: { open: "Открыли приложение", quiz: "Прошли опрос", sent: "Отправили заявку", reply: "Получили ответ", went: "Сходили" },
      conv: "Конверсия опрос → заявка", exportBtn: "Скопировать отчёт для журнала тестов", reset: "Начать заново (стереть данные)", resetQ: "Стереть все ответы и заявки на этом телефоне?",
      nav: { home: "Главная", res: "Варианты", my: "Заявки", stats: "Метрика" },
      aboutData: "Данные проверены {d}. Источники: gov.kz, 2ГИС, новости. Нашли ошибку? Скажи команде проекта."
    },
    kz: {
      tag: "үйдің жанындағы мүмкіндіктер",
      homeTitle: "{city} қаласында қазір не істеуге болады?",
      homeText: "5 сұраққа жауап бер. Қосымша үйірмелерді, тәлімгерлерді және мамандықты байқап көретін орындарды тауып, алғашқы хабарламаны жіберуге көмектеседі.",
      homeNote: "Тіркелусіз. Аты-жөн мен телефон керек емес. Жауаптар тек сенің телефоныңда қалады.",
      start: "Бастау", continue: "Менің өтінімдерім", next: "Әрі қарай", back: "Артқа", show: "Нұсқаларымды көрсет",
      q1: "Нешінші сыныпта оқисың?", grad: "Бітірдім",
      q2: "Саған не қызық? Үшеуге дейін таңда",
      q3: "Қазір ең қатты не қалайсың?",
      q4: "Аптасына неше сағат бөле аласың?",
      q5: "Мектептен кейінгі өмір туралы не ойлайсың?",
      want: { learn: "Оқу: үйірме не секция", try: "Мамандықты іс жүзінде байқап көру", meet: "Осы саладағы ересекпен сөйлесу" },
      hours: { 2: "1–2 сағат", 4: "3–5 сағат", 8: "6 және одан көп" },
      plan: { stay: "Осында қалғым келеді", back: "Оқуға кетемін, кейін оралуым мүмкін", leave: "Кетуім мүмкін", unsure: "Әлі білмеймін" },
      interests: { it: "IT және бағдарламалау", eng: "Техника және роботтар", med: "Медицина", edu: "Педагогика, балалармен жұмыс", agro: "Агро және жануарлар", biz: "Бизнес", art: "Шығармашылық, дизайн, медиа", sport: "Спорт", service: "Сервис, адамдармен жұмыс", law: "Құқық және мемлекеттік қызмет", social: "Волонтерлік" },
      resTitle: "{city}: сенің нұсқаларың", resSub: "Жауаптарың бойынша іріктелді. Ұпай көп болса, соғұрлым жақсы сәйкес келеді.",
      pathTitle: "Сенің жолың", stage: { learn: "Оқу", try: "Байқап көру", meet: "Сөйлесу" },
      why: "Неге сәйкес", act: { join: "Жазылу", trial: "Сынаққа сұрану", meeting: "Кездесу сұрау", visit: "Экскурсия сұрау", volunteer: "Волонтер болу" },
      unverified: "байланыс табылмады, жастар орталығы арқылы жазамыз", nearby: "Астана, жақын",
      free: "тегін", r: {
        interest: "«{x}» қызығушылығыңа сай", want: "қазір қалағаның осы: {x}", hours: "уақытыңа сыяды",
        hoursOver: "көрсеткен уақытыңнан көп керек", free: "тегін", verified: "байланыстары тексерілген", stay: "осында жол салуға көмектеседі",
        back: "оқуға түсуге және үйдегі байланыстарға пайдалы", unsure: "міндеттемесіз байқап көруге болады", liked: "ұқсас нұсқалар саған ұнады", disliked: "ұқсасы саған келмеді"
      },
      reqTitle: "Хабарлама: {org}", reqSub: "Мәтінді тексер, түзетуге болады. Сенің телефоныңнан жіберіледі.",
      when: "Саған қашан ыңғайлы?", whenOpt: { weekday: "сабақтан кейін жұмыс күндері", sat: "сенбі күні", any: "сізге ыңғайлы кез келген уақытта" },
      nameLbl: "Қалай қол қоясың (міндетті емес, сақталмайды)", namePh: "Мысалы: Ерлан",
      sendWa: "WhatsApp-қа жіберу", call: "Қоңырау шалу", ig: "Instagram-ға жазу", mail: "Поштаға жіберу", copy: "Мәтінді көшіру", copied: "Мәтін көшірілді",
      via: "Бұл орынның байланыстары ашық жерде жоқ, сондықтан хабарлама Қосшы жастар ресурстық орталығына кетеді. Олар байланысуға көмектеседі.",
      msg: {
        hello: "Сәлеметсіз бе!", me: "Мен Қосшы қаласындағы {g}-сынып оқушысымын.", grad: "Мен жақында мектеп бітірдім, Қосшыда тұрамын.",
        interest: "Маған қызық: {x}.",
        join: "«{o}» үйірмесіне жазылуға бола ма? Бағасы қанша және сабақтар қашан?",
        trial: "Сынақ сабаққа немесе бір күнге жұмыстың қалай жүретінін көруге келуге бола ма?",
        meeting: "Жұмысыңыз туралы және неден бастау керегі жайлы бірнеше сұрақ қою үшін 15–20 минутқа кездесуге бола ма?",
        visit: "Жұмыстың қалай ұйымдастырылғанын көру үшін қысқа экскурсияға келуге бола ма?",
        volunteer: "Жақын қалалық іс-шараға волонтер болып көмектескім келеді. Мұны қалай жасауға болады?",
        viaAsk: "«{o}» ұйымымен қалай байланысуға болатынын айтып жібересіз бе? Маған қызық: {x}.",
        when: "Маған {w} ыңғайлы.", bye: "Рақмет!", tag: "(«Мүмкін» қосымшасы арқылы)"
      },
      planTitle: "Дайын! Әрі қарай не істейміз", planSent: "Бүгін: хабарлама жіберілді", planWait: "3 күннен кейін: жауап болмаса, қайта қоңырау шал не жаз", planGo: "Жауап келгенде: күнді келіс те, төменде мәртебесін белгіле",
      planTip: "Кеңес: алғашқы кездесуге дәптер ал да, 2 сұрақ дайында.",
      more: "Тағы бір нұсқа таңдау",
      myTitle: "Менің өтінімдерім", none: "Әзірге өтінім жоқ. Сауалнамадан өтіп, нұсқа таңда.",
      st: { sent: "Жіберілді", reply: "Жауап берді", went: "Барып келдім", no: "Маған емес" },
      remind: "{d} күн жауап жоқ. Өзіңді еске сал.",
      statsTitle: "Метрика", statsText: "Басты метрика: сауалнамадан өтіп, кемінде бір өтінім жіберген адамдардың үлесі. Мақсат: 30%. Есеп тек осы телефонда жүреді.",
      f: { open: "Қосымшаны ашты", quiz: "Сауалнамадан өтті", sent: "Өтінім жіберді", reply: "Жауап алды", went: "Барып келді" },
      conv: "Сауалнама → өтінім конверсиясы", exportBtn: "Тест журналына есепті көшіру", reset: "Басынан бастау (деректерді өшіру)", resetQ: "Осы телефондағы барлық жауаптар мен өтінімдерді өшіру керек пе?",
      nav: { home: "Басты", res: "Нұсқалар", my: "Өтінімдер", stats: "Метрика" },
      aboutData: "Деректер {d} тексерілді. Дереккөздер: gov.kz, 2ГИС, жаңалықтар. Қате таптың ба? Жоба командасына айт."
    }
  };

  // ---------- Состояние (только localStorage) ----------
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var S = load();
  S.lang = S.lang || "ru"; S.profile = S.profile || null; S.requests = S.requests || [];
  S.ev = S.ev || { open: 0, quiz: 0, sent: 0 }; S.adj = S.adj || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function t() { return T[S.lang]; }
  function L(o) { return o ? (o[S.lang] || o.ru) : ""; }
  function fmt(s, m) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return m[k] != null ? m[k] : ""; }); }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byId(id) { for (var i = 0; i < DATA.items.length; i++) if (DATA.items[i].id === id) return DATA.items[i]; return null; }
  function hasContact(o) { var c = o.contact || {}; return !!(c.phone || c.whatsapp || c.email || c.instagram); }
  function toast(m) { var e = $("toast"); e.textContent = m; e.style.display = "block"; setTimeout(function () { e.style.display = "none"; }, 1800); }

  // ---------- Логика подбора ----------
  // Балл = интересы (главный вес) + желание сейчас + время + план после школы + бесплатно + проверенные контакты
  // + личная настройка: статусы «Сходил(а)» поднимают теги, «Не моё» опускают.
  function scoreItem(o, p) {
    if (o.grades.indexOf(p.grade) < 0) return null; // не подходит по классу
    var s = 0, why = [], r = t().r;
    var hit = o.tags.filter(function (x) { return p.interests.indexOf(x) >= 0; });
    if (!hit.length) return null; // нет совпадения по интересам — не показываем
    hit.forEach(function (x, i) {
      var w = p.interests.indexOf(x) === 0 ? 40 : 28; // первый выбранный интерес важнее
      s += i === 0 ? w : 10;
      if (i < 2) why.push(fmt(r.interest, { x: t().interests[x] }));
    });
    if (o.stage === p.want) { s += 20; why.push(fmt(r.want, { x: t().want[p.want].toLowerCase() })); }
    if (o.hours <= p.hours) { s += 10; why.push(r.hours); } else { s -= 10; why.push(r.hoursOver); }
    if (p.plan === "stay" && (o.type === "employer" || o.stage === "meet")) { s += 10; why.push(r.stay); }
    if (p.plan === "back" && o.stage === "meet") { s += 8; why.push(r.back); }
    if ((p.plan === "unsure" || p.plan === "leave") && (o.ask === "trial" || o.ask === "visit")) { s += 8; why.push(r.unsure); }
    if (o.cost === "free") { s += 5; why.push(r.free); }
    if (o.verified && hasContact(o)) { s += 6; why.push(r.verified); } else { s -= 4; }
    if (o.nearby) s -= 6;
    var adj = 0; o.tags.forEach(function (x) { adj += S.adj[x] || 0; });
    if (adj > 0) { s += Math.min(adj, 15); why.push(r.liked); }
    if (adj < 0) { s += Math.max(adj, -25); why.push(r.disliked); }
    var sent = S.requests.some(function (q) { return q.id === o.id; });
    if (sent) s -= 30; // уже писал(а) — поднимем новые варианты
    return { o: o, s: Math.max(1, Math.min(99, Math.round(s))), why: why };
  }
  function rank(p) {
    var out = [];
    DATA.items.forEach(function (o) { var r = scoreItem(o, p); if (r) out.push(r); });
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }
  // Маршрут: лучший вариант на каждом шаге «учиться → попробовать → поговорить».
  function path(list) {
    var res = {};
    list.forEach(function (x) { if (!res[x.o.stage]) res[x.o.stage] = x; });
    // если для шага «поговорить» нет совпадений — первый разговор с молодёжным центром
    if (!res.meet) { var fb = byId(DATA.fallback_id); if (fb) res.meet = { o: fb, s: 40, why: [] }; }
    return res;
  }

  // ---------- Экраны ----------
  var quiz = { step: 0, p: { grade: null, interests: [], want: null, hours: null, plan: null } };
  var current = null;

  function show(id) {
    var ss = document.querySelectorAll(".screen");
    for (var i = 0; i < ss.length; i++) ss[i].classList.toggle("on", ss[i].id === id);
    var nb = document.querySelectorAll("footer button");
    for (var j = 0; j < nb.length; j++) nb[j].classList.toggle("on", nb[j].getAttribute("data-go") === id);
    window.scrollTo(0, 0);
  }

  function renderStatic() {
    document.documentElement.lang = S.lang === "kz" ? "kk" : "ru";
    $("tagline").textContent = t().tag;
    $("lru").classList.toggle("on", S.lang === "ru"); $("lkz").classList.toggle("on", S.lang === "kz");
    var nb = document.querySelectorAll("footer button");
    for (var i = 0; i < nb.length; i++) nb[i].textContent = t().nav[nb[i].getAttribute("data-k")];
  }

  function renderHome() {
    var c = L(DATA.city);
    $("home").innerHTML =
      "<h1>" + esc(fmt(t().homeTitle, { city: c })) + "</h1><p>" + esc(t().homeText) + "</p>" +
      "<button class='btn' id='bStart'>" + esc(t().start) + "</button>" +
      (S.requests.length ? "<button class='btn sec' id='bMy'>" + esc(t().continue) + " (" + S.requests.length + ")</button>" : "") +
      "<p class='note'>" + esc(t().homeNote) + "</p>" +
      "<p class='muted'>" + esc(fmt(t().aboutData, { d: DATA.checked })) + "</p>";
    $("bStart").onclick = function () { quiz.step = 0; renderQuiz(); show("quiz"); };
    if ($("bMy")) $("bMy").onclick = function () { renderMy(); show("my"); };
  }

  function optButtons(items, sel, multi) {
    return items.map(function (it) {
      var on = multi ? sel.indexOf(it[0]) >= 0 : sel === it[0];
      return "<button class='" + (multi ? "chip" : "opt") + (on ? " on" : "") + "' data-v='" + it[0] + "'>" + esc(it[1]) + "</button>";
    }).join("");
  }

  function renderQuiz() {
    var p = quiz.p, tt = t(), n = quiz.step, h = "", ok = false;
    h += "<div class='bar'><i style='width:" + ((n + 1) * 20) + "%'></i></div>";
    if (n === 0) {
      h += "<h2>" + esc(tt.q1) + "</h2><div class='opts'>" + optButtons([[8, "8"], [9, "9"], [10, "10"], [11, "11"], [12, tt.grad]], p.grade, false) + "</div>";
      ok = p.grade != null;
    } else if (n === 1) {
      var keys = Object.keys(tt.interests).map(function (k) { return [k, tt.interests[k]]; });
      h += "<h2>" + esc(tt.q2) + "</h2><div class='chips'>" + optButtons(keys, p.interests, true) + "</div>";
      ok = p.interests.length > 0;
    } else if (n === 2) {
      h += "<h2>" + esc(tt.q3) + "</h2><div class='opts'>" + optButtons([["learn", tt.want.learn], ["try", tt.want.try], ["meet", tt.want.meet]], p.want, false) + "</div>";
      ok = !!p.want;
    } else if (n === 3) {
      h += "<h2>" + esc(tt.q4) + "</h2><div class='opts'>" + optButtons([[2, tt.hours[2]], [4, tt.hours[4]], [8, tt.hours[8]]], p.hours, false) + "</div>";
      ok = p.hours != null;
    } else {
      h += "<h2>" + esc(tt.q5) + "</h2><div class='opts'>" + optButtons([["stay", tt.plan.stay], ["back", tt.plan.back], ["leave", tt.plan.leave], ["unsure", tt.plan.unsure]], p.plan, false) + "</div>";
      ok = !!p.plan;
    }
    h += "<div class='row'><button class='btn ghost' id='qb'>" + esc(tt.back) + "</button><button class='btn' id='qn' " + (ok ? "" : "disabled") + ">" + esc(n === 4 ? tt.show : tt.next) + "</button></div>";
    $("quiz").innerHTML = h;
    var bs = $("quiz").querySelectorAll("[data-v]");
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      var v = this.getAttribute("data-v");
      if (n === 0) p.grade = +v; else if (n === 2) p.want = v; else if (n === 3) p.hours = +v; else if (n === 4) p.plan = v;
      else {
        var k = p.interests.indexOf(v);
        if (k >= 0) p.interests.splice(k, 1); else if (p.interests.length < 3) p.interests.push(v);
      }
      renderQuiz();
    };
    $("qb").onclick = function () { if (n === 0) show("home"); else { quiz.step--; renderQuiz(); } };
    $("qn").onclick = function () {
      if (n < 4) { quiz.step++; renderQuiz(); return; }
      S.profile = JSON.parse(JSON.stringify(p)); S.ev.quiz++; save();
      renderResults(); show("res");
    };
  }

  function card(x, compact) {
    var o = x.o, tt = t();
    var h = "<div class='card'><span class='score'>" + x.s + "</span><h3>" + esc(L(o.name)) + "</h3>";
    h += "<span class='tag'>" + esc(tt.stage[o.stage]) + "</span>";
    if (o.cost === "free") h += "<span class='tag'>" + esc(tt.free) + "</span>";
    if (o.nearby) h += "<span class='tag warn'>" + esc(tt.nearby) + "</span>";
    if (!hasContact(o)) h += "<span class='tag warn'>" + esc(tt.unverified) + "</span>";
    h += "<p>" + esc(L(o.desc)) + "</p><p class='muted'>" + esc(o.address || "") + "</p>";
    if (!compact) h += "<p class='muted'><b>" + esc(tt.why) + ":</b></p><ul class='why'>" + x.why.slice(0, 4).map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>";
    h += "<button class='btn' data-act='" + o.id + "'>" + esc(tt.act[o.ask]) + "</button></div>";
    return h;
  }

  function renderResults() {
    if (!S.profile) { renderHome(); show("home"); return; }
    var list = rank(S.profile), tt = t(), pth = path(list);
    var h = "<h2>" + esc(fmt(tt.resTitle, { city: L(DATA.city) })) + "</h2><p class='muted'>" + esc(tt.resSub) + "</p>";
    h += "<h3>" + esc(tt.pathTitle) + "</h3><div class='path'>";
    ["learn", "try", "meet"].forEach(function (k) {
      var x = pth[k];
      h += "<div class='st'" + (x ? " data-act='" + x.o.id + "'" : "") + "><b>" + esc(tt.stage[k]) + "</b>" + (x ? esc(L(x.o.name)) : "—") + "</div>";
    });
    h += "</div>";
    if (!list.length) {
      // если по интересам ничего нет — предлагаем молодёжный центр как первый шаг
      var fb = byId(DATA.fallback_id); list = [{ o: fb, s: 50, why: [] }];
    }
    list.slice(0, 8).forEach(function (x) { h += card(x); });
    $("res").innerHTML = h;
    bindActs($("res"));
  }

  function bindActs(root) {
    var bs = root.querySelectorAll("[data-act]");
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { openRequest(this.getAttribute("data-act")); };
  }

  // Сообщение собирается из ответов: класс, интересы, что нужно, удобное время.
  function buildMsg(o, when, name) {
    var m = t().msg, p = S.profile, tt = t();
    var ints = p.interests.filter(function (x) { return o.tags.indexOf(x) >= 0; });
    if (!ints.length) ints = p.interests;
    var xs = ints.map(function (x) { return tt.interests[x].toLowerCase(); }).join(", ");
    var lines = [m.hello, p.grade === 12 ? m.grad : fmt(m.me, { g: p.grade })];
    if (hasContact(o)) { lines.push(fmt(m.interest, { x: xs })); lines.push(fmt(m[o.ask], { o: L(o.name) })); }
    else lines.push(fmt(m.viaAsk, { o: L(o.name), x: xs }));
    lines.push(fmt(m.when, { w: tt.whenOpt[when] }));
    lines.push(m.bye + (name ? " " + name : ""));
    lines.push(m.tag);
    return lines.join("\n");
  }

  function openRequest(id) {
    var o = byId(id); if (!o) return;
    var target = hasContact(o) ? o : byId(DATA.fallback_id);
    current = { o: o, target: target, when: "weekday" };
    renderRequest(); show("req");
  }

  function renderRequest() {
    var o = current.o, tg = current.target, tt = t(), c = tg.contact || {};
    var name = $("nm") ? $("nm").value.trim().slice(0, 20) : "";
    var msg = buildMsg(o, current.when, name);
    var h = "<h2>" + esc(fmt(tt.reqTitle, { org: L(tg.name) })) + "</h2>";
    if (tg !== o) h += "<p class='note'>" + esc(tt.via) + "</p>";
    h += "<p class='muted'>" + esc(tt.reqSub) + "</p>";
    h += "<label>" + esc(tt.when) + "</label><div class='opts'>" + optButtons([["weekday", tt.whenOpt.weekday], ["sat", tt.whenOpt.sat], ["any", tt.whenOpt.any]], current.when, false) + "</div>";
    h += "<label>" + esc(tt.nameLbl) + "</label><input id='nm' maxlength='20' autocomplete='off' placeholder='" + esc(tt.namePh) + "' value='" + esc(name) + "'>";
    h += "<label>&nbsp;</label><textarea id='msg'>" + esc(msg) + "</textarea>";
    if (c.whatsapp) h += "<a class='btn' data-ch='wa' target='_blank' rel='noopener' href='#'>" + esc(tt.sendWa) + "</a>";
    if (c.phone) h += "<a class='btn " + (c.whatsapp ? "sec" : "") + "' data-ch='call' href='tel:+" + c.phone + "'>" + esc(tt.call) + "</a>";
    if (c.instagram) h += "<a class='btn sec' data-ch='ig' target='_blank' rel='noopener' href='https://ig.me/m/" + encodeURIComponent(c.instagram.split(" ")[0]) + "'>" + esc(tt.ig) + "</a>";
    if (c.email) h += "<a class='btn sec' data-ch='mail' href='#'>" + esc(tt.mail) + "</a>";
    if (c.phone) h += "<p class='muted'>☎ +" + esc(c.phone) + (tg.address ? " · " + esc(tg.address) : "") + "</p>";
    h += "<button class='btn ghost' data-ch='copy'>" + esc(tt.copy) + "</button>";
    h += "<button class='btn ghost' id='rb'>" + esc(tt.back) + "</button>";
    $("req").innerHTML = h;
    var ob = $("req").querySelectorAll("[data-v]");
    for (var i = 0; i < ob.length; i++) ob[i].onclick = function () { current.when = this.getAttribute("data-v"); renderRequest(); };
    function hrefs() {
      var text = $("msg").value, a = $("req").querySelector("[data-ch='wa']"), m = $("req").querySelector("[data-ch='mail']");
      if (a) a.href = "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(text);
      if (m) m.href = "mailto:" + c.email + "?subject=" + encodeURIComponent(L(o.name)) + "&body=" + encodeURIComponent(text);
    }
    $("nm").oninput = function () { $("msg").value = buildMsg(o, current.when, this.value.trim().slice(0, 20)); hrefs(); };
    $("msg").oninput = hrefs; hrefs();
    $("rb").onclick = function () { renderResults(); show("res"); };
    var chs = $("req").querySelectorAll("[data-ch]");
    for (var j = 0; j < chs.length; j++) chs[j].onclick = function (e) {
      var ch = this.getAttribute("data-ch"), text = $("msg").value;
      if (ch === "copy" || ch === "ig") copyText(text);
      record(ch);
    };
  }

  function copyText(s) {
    try { navigator.clipboard.writeText(s).then(function () { toast(t().copied); }, fallback); } catch (e) { fallback(); }
    function fallback() { var a = $("msg"); a.select(); try { document.execCommand("copy"); toast(t().copied); } catch (x) {} }
  }

  function record(ch) {
    var o = current.o;
    if (!S.requests.some(function (q) { return q.id === o.id; })) {
      S.requests.unshift({ id: o.id, via: current.target.id, ch: ch, ts: Date.now(), st: "sent" });
      S.ev.sent++;
    }
    save();
    setTimeout(function () { renderPlan(); show("plan"); }, 400);
  }

  function renderPlan() {
    var tt = t();
    var h = "<h2>" + esc(tt.planTitle) + "</h2><div class='card req'><p><b>1.</b> " + esc(tt.planSent) + ": " + esc(L(current.o.name)) + "</p><p><b>2.</b> " + esc(tt.planWait) + "</p><p><b>3.</b> " + esc(tt.planGo) + "</p></div>";
    h += "<p class='note'>" + esc(tt.planTip) + "</p>";
    h += "<button class='btn' id='pm'>" + esc(tt.myTitle) + "</button><button class='btn sec' id='pr'>" + esc(tt.more) + "</button>";
    $("plan").innerHTML = h;
    $("pm").onclick = function () { renderMy(); show("my"); };
    $("pr").onclick = function () { renderResults(); show("res"); };
  }

  function renderMy() {
    var tt = t(), h = "<h2>" + esc(tt.myTitle) + "</h2>";
    if (!S.requests.length) h += "<p class='muted'>" + esc(tt.none) + "</p>";
    S.requests.forEach(function (q, i) {
      var o = byId(q.id); if (!o) return;
      var days = Math.floor((Date.now() - q.ts) / 864e5);
      h += "<div class='card req'><h3>" + esc(L(o.name)) + "</h3><p class='muted'>" + new Date(q.ts).toLocaleDateString() + "</p>";
      if (q.st === "sent" && days >= 3) h += "<p class='note'>" + esc(fmt(tt.remind, { d: days })) + "</p>";
      h += "<div class='status'>" + ["sent", "reply", "went", "no"].map(function (k) {
        return "<button data-i='" + i + "' data-s='" + k + "' class='" + (q.st === k ? "on" : "") + "'>" + esc(tt.st[k]) + "</button>";
      }).join("") + "</div>";
      h += "<button class='btn ghost' data-act='" + o.id + "' style='margin-top:10px'>" + esc(tt.act[o.ask]) + "</button></div>";
    });
    $("my").innerHTML = h;
    bindActs($("my"));
    var bs = $("my").querySelectorAll("[data-s]");
    for (var j = 0; j < bs.length; j++) bs[j].onclick = function () { setStatus(+this.getAttribute("data-i"), this.getAttribute("data-s")); };
  }

  // Статус меняет веса тегов: так следующий подбор подстраивается под опыт пользователя.
  function setStatus(i, st) {
    var q = S.requests[i], o = byId(q.id), old = q.st;
    var w = { sent: 0, reply: 2, went: 6, no: -10 };
    o.tags.forEach(function (x) { S.adj[x] = (S.adj[x] || 0) - w[old] + w[st]; });
    q.st = st; save(); renderMy();
  }

  function renderStats() {
    var tt = t(), e = S.ev;
    var rep = S.requests.filter(function (q) { return q.st === "reply" || q.st === "went"; }).length;
    var went = S.requests.filter(function (q) { return q.st === "went"; }).length;
    var users = S.requests.length ? 1 : 0;
    var conv = e.quiz ? Math.round(100 * Math.min(1, users) / Math.min(1, e.quiz)) : 0;
    var h = "<h2>" + esc(tt.statsTitle) + "</h2><p class='muted'>" + esc(tt.statsText) + "</p>";
    h += "<div class='card'><div class='muted'>" + esc(tt.conv) + "</div><div class='big'>" + conv + "%</div></div>";
    h += "<div class='card funnel'>" + [["open", e.open], ["quiz", e.quiz], ["sent", S.requests.length], ["reply", rep], ["went", went]].map(function (r) {
      return "<div><span>" + esc(tt.f[r[0]]) + "</span><b>" + r[1] + "</b></div>";
    }).join("") + "</div>";
    h += "<button class='btn sec' id='sx'>" + esc(tt.exportBtn) + "</button><button class='btn ghost' id='sr'>" + esc(tt.reset) + "</button>";
    h += "<p class='muted'>" + esc(fmt(tt.aboutData, { d: DATA.checked })) + "</p>";
    h += "<textarea id='repbox' style='display:none' readonly></textarea>";
    $("stats").innerHTML = h;
    function showRep(r) { var b = $("repbox"); b.style.display = "block"; b.value = r; b.select(); }
    $("sx").onclick = function () {
      var p = S.profile || {};
      var rep2 = ["Мүмкін / " + new Date().toISOString().slice(0, 10), "grade=" + (p.grade || "-"), "interests=" + (p.interests || []).join("+"),
        "open=" + e.open, "quiz=" + e.quiz, "sent=" + S.requests.length, "reply=" + rep, "went=" + went,
        "requests=" + S.requests.map(function (q) { return q.id + ":" + q.ch + ":" + q.st; }).join(",")].join("\n");
      try { navigator.clipboard.writeText(rep2).then(function () { toast(tt.copied); }, function () { showRep(rep2); }); } catch (x) { showRep(rep2); }
    };
    $("sr").onclick = function () {
      if (!this.dataset.sure) { this.dataset.sure = "1"; this.textContent = tt.resetQ; return; }
      try { localStorage.removeItem(KEY); } catch (x) {}
      S = { lang: S.lang, profile: null, requests: [], ev: { open: 0, quiz: 0, sent: 0 }, adj: {} }; save();
      renderHome(); show("home");
    };
  }

  function go(id) {
    if (id === "home") renderHome();
    if (id === "res") { if (!S.profile) { quiz.step = 0; renderQuiz(); id = "quiz"; } else renderResults(); }
    if (id === "my") renderMy();
    if (id === "stats") renderStats();
    show(id);
  }

  function setLang(l) {
    S.lang = l; save(); renderStatic();
    var cur = document.querySelector(".screen.on"); var id = cur ? cur.id : "home";
    if (id === "quiz") renderQuiz(); else if (id === "req") renderRequest(); else if (id === "plan") renderPlan(); else go(id);
  }

  function init(data) {
    DATA = data;
    S.ev.open++; save();
    $("lru").onclick = function () { setLang("ru"); };
    $("lkz").onclick = function () { setLang("kz"); };
    var nb = document.querySelectorAll("footer button");
    for (var i = 0; i < nb.length; i++) nb[i].onclick = function () { go(this.getAttribute("data-go")); };
    if (S.profile) quiz.p = JSON.parse(JSON.stringify(S.profile));
    renderStatic(); go("home");
  }

  // Данные: встроенные (одним файлом) или из data/opportunities.json
  if (window.MUMKIN_DATA) init(window.MUMKIN_DATA);
  else fetch("data/opportunities.json").then(function (r) { return r.json(); }).then(init).catch(function () {
    document.querySelector("main").innerHTML = "<p class='card'>Нет данных. Проверьте интернет и обновите страницу.</p>";
  });

  if ("serviceWorker" in navigator && location.protocol === "https:" && !window.MUMKIN_DATA) {
    try { navigator.serviceWorker.register("sw.js"); } catch (e) {}
  }
})();
