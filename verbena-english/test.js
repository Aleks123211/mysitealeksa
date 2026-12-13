// === Логика теста Verbena 🌿 ===
(function () {
  'use strict';
  
  const TESTS = {
    military_academy: {
      id: 'military_academy',
      title: '🎖️ Lesson I — At the Military Academy',
      description: 'Проверь знание лексики и фактов по теме «В военной академии»: поступление, программа обучения, распорядок дня и выпуск.',
      level: 'B1',
      questions: [
        { q: "What do we call a student training at a military academy?", options: ["Recruit", "Cadet", "Veteran", "Civilian"], correct: 1 },
        { q: "Upon graduation from a military academy, cadets are usually commissioned as:", options: ["Generals", "Colonels", "Second Lieutenants", "Corporals"], correct: 2 },
        { q: "A military academy curriculum combines university academic subjects with:", options: ["Only sports", "Tactical and physical training", "Commercial trade", "Private business"], correct: 1 },
        { q: "What is the morning bugle call or signal that wakes cadets up?", options: ["Lights-out", "Reveille", "Retreat", "Tattoo"], correct: 1 },
        { q: "Where do cadets live during their training at the academy?", options: ["In hotels", "In barracks / dormitories", "In private villas", "In tents only"], correct: 1 },
        { q: "What must applicants pass to enter a military academy?", options: ["Academic, medical, and physical fitness tests", "Only a driving test", "Only an interview", "No exams at all"], correct: 0 },
        { q: "What does the military term 'drill' mean?", options: ["Строевая подготовка / тренировка", "Отпуск", "Военный госпиталь", "Увольнительная"], correct: 0 },
        { q: "What solemn vow do cadets take upon entering or graduating from the academy?", options: ["The Bill of Rights", "The Oath of Allegiance", "The Peace Treaty", "The Academic Contract"], correct: 1 },
        { q: "Which word means 'the subjects comprising a course of study at an academy'?", options: ["Curriculum", "Garrison", "Allowance", "Ammunition"], correct: 0 },
        { q: "Field training exercises (FTX) are designed to develop:", options: ["Leadership, stamina, and tactical skills", "Cooking skills", "Painting skills", "Accounting skills"], correct: 0 }
      ]
    },
    military_biography: {
      id: 'military_biography',
      title: '📜 Lesson II — Biography of a Military Man',
      description: 'Тест по теме «Биография военного»: этапы службы, воинские звания, подразделения, назначения и награды.',
      level: 'B1',
      questions: [
        { q: "What do we call an official history of a person's military career and assignments?", options: ["Service record", "Boarding pass", "Medical prescription", "Travel guide"], correct: 0 },
        { q: "Advancement to a higher military rank or position is called:", options: ["Demotion", "Promotion", "Resignation", "Detention"], correct: 1 },
        { q: "Which term describes the movement of troops to an operational area or overseas mission?", options: ["Retirement", "Deployment", "Graduation", "Vacation"], correct: 1 },
        { q: "What is the correct order of military units from smallest to largest?", options: ["Platoon → Company → Battalion → Brigade", "Brigade → Battalion → Platoon → Company", "Battalion → Platoon → Company → Brigade", "Company → Platoon → Brigade → Battalion"], correct: 0 },
        { q: "Which officer rank typically commands a platoon?", options: ["General", "Lieutenant", "Field Marshal", "Admiral"], correct: 1 },
        { q: "What does the verb 'to enlist' mean?", options: ["Выйти в отставку", "Поступить на военную службу", "Нарушить приказ", "Сдать экзамен"], correct: 1 },
        { q: "Medals, orders, and ribbons awarded for bravery or distinguished service are called:", options: ["Decorations", "Penalties", "Supplies", "Equipment"], correct: 0 },
        { q: "Where do senior officers study to prepare for higher command and staff duties?", options: ["Primary school", "Staff College / War College", "Trade market", "Basic camp"], correct: 1 },
        { q: "What does 'to retire from active duty' mean?", options: ["Поступить в училище", "Уйти в отставку / в запас", "Получить взыскание", "Отправиться на учения"], correct: 1 },
        { q: "Which tense is most commonly used to describe completed events with exact dates in a biography?", options: ["Past Simple", "Future Continuous", "Present Continuous", "Imperative"], correct: 0 }
      ]
    },
    military_profession: {
      id: 'military_profession',
      title: '⚔️ Lesson III — Profession of a Military Man',
      description: 'Тест по теме «Профессия военного»: воинская дисциплина, боевая готовность, лидерство и воинский долг.',
      level: 'B1',
      questions: [
        { q: "What word means 'strict obedience to rules, orders, and code of conduct in the armed forces'?", options: ["Discipline", "Leave", "Recreation", "Allowance"], correct: 0 },
        { q: "What does 'combat readiness' mean in Russian?", options: ["Боевая готовность", "Увольнение в запас", "Военная присяга", "Строевой шаг"], correct: 0 },
        { q: "A serviceman who is under the authority and command of a superior officer is a:", options: ["Subordinate", "Commander-in-Chief", "Inspector", "Senator"], correct: 0 },
        { q: "What term describes the confidence, enthusiasm, and fighting spirit of troops?", options: ["Morale", "Hardware", "Logistics", "Camouflage"], correct: 0 },
        { q: "The administrative and command center of a military unit is called:", options: ["Headquarters (HQ)", "Canteen", "Dormitory", "Warehouse"], correct: 0 },
        { q: "What binds every soldier and officer legally and morally to defend the nation?", options: ["The Oath of Allegiance", "A hotel reservation", "A press release", "A commercial invoice"], correct: 0 },
        { q: "Which quality is essential for an officer leading personnel in difficult conditions?", options: ["Decisive leadership and responsibility", "Indifference", "Hesitation", "Carelessness"], correct: 0 },
        { q: "What is the Russian translation of 'on duty'?", options: ["В отпуске", "На дежурстве / при исполнении служебных обязанностей", "На лечении", "В отставке"], correct: 1 },
        { q: "Mastering modern weapons and technical equipment is necessary to:", options: ["Maintain high combat effectiveness", "Avoid physical training", "Cancel morning inspections", "Shorten the academic year"], correct: 0 },
        { q: "What does 'chain of command' mean?", options: ["Вертикаль (цепочка) военного командования и подчинения", "Склад боеприпасов", "Линия фронта", "Полоса препятствий"], correct: 0 }
      ]
    },
    usa_geography: {
      id: 'usa_geography',
      title: '🗺️ Lesson IV — The USA: Geography & Economy',
      description: 'Географическое положение, рельеф, реки, климат и экономика Соединённых Штатов Америки.',
      level: 'B1',
      questions: [
        { q: "Which two oceans border the continental United States on the east and west?", options: ["Atlantic and Indian", "Atlantic and Pacific", "Pacific and Arctic", "Indian and Arctic"], correct: 1 },
        { q: "What is the longest river system in the United States?", options: ["The Colorado", "The Hudson", "The Mississippi-Missouri", "The Columbia"], correct: 2 },
        { q: "Which major mountain chain is located in the western part of the USA?", options: ["The Rocky Mountains", "The Appalachian Mountains", "The Pennines", "The Alps"], correct: 0 },
        { q: "Which older mountain system stretches along the eastern part of the USA?", options: ["The Appalachian Mountains", "The Sierra Nevada", "The Cascade Range", "The Himalayas"], correct: 0 },
        { q: "What is the largest state of the USA by area?", options: ["Texas", "California", "Alaska", "Montana"], correct: 2 },
        { q: "How many Great Lakes are located on the northern border between the USA and Canada?", options: ["Three", "Four", "Five", "Six"], correct: 2 },
        { q: "Which sector makes up the largest share of the modern US economy (GDP)?", options: ["Agriculture", "Services, finance, and high technology", "Coal mining", "Fishing"], correct: 1 },
        { q: "Where is the famous high-tech center Silicon Valley located?", options: ["Florida", "New York", "Northern California", "Illinois"], correct: 2 },
        { q: "Which two countries share land borders with the United States?", options: ["Canada and Mexico", "Canada and Cuba", "Mexico and Brazil", "Russia and Greenland"], correct: 0 },
        { q: "How many contiguous (прилегающих друг к другу континентальных) states are there in the USA?", options: ["48", "50", "52", "45"], correct: 0 }
      ]
    },
    politics: {
      id: 'politics',
      title: '🏛️ Lesson V — Governmental Set-up of the USA',
      description: 'Проверь, как ты знаешь политическую систему США: Конституция, ветви власти, Конгресс и выборы.',
      level: 'B1–B2',
      questions: [
        { q: "The USA is a federal republic of how many states?", options: ["48", "50", "51", "52"], correct: 1 },
        { q: "What is the basic (supreme) law of the United States?", options: ["Declaration of Independence", "Bill of Rights", "Constitution", "Emancipation Proclamation"], correct: 2 },
        { q: "The principle of 'separation of powers' divides government into how many branches?", options: ["Two", "Three", "Four", "Five"], correct: 1 },
        { q: "Which branch of government is responsible for making federal laws?", options: ["Executive", "Judicial", "Legislative", "Administrative"], correct: 2 },
        { q: "The United States Congress consists of:", options: ["President and Cabinet", "Senate and House of Representatives", "Supreme Court", "Vice-President and Governors"], correct: 1 },
        { q: "How many members (senators) are in the US Senate?", options: ["50", "100", "435", "535"], correct: 1 },
        { q: "How many voting members are in the House of Representatives?", options: ["100", "200", "435", "500"], correct: 2 },
        { q: "For how many years is the President of the United States elected?", options: ["2 years", "4 years", "6 years", "8 years"], correct: 1 },
        { q: "How many times can the US President be reelected?", options: ["Unlimited", "Once (maximum two terms)", "Twice", "Three times"], correct: 1 },
        { q: "What majority in Congress is needed to override a presidential veto?", options: ["Simple majority", "2/3 majority", "3/4 majority", "Unanimous"], correct: 1 }
      ]
    },
    armed_forces: {
      id: 'armed_forces',
      title: '🛡️ Lesson VI — The Armed Forces (US & UK)',
      description: 'Структура и виды вооружённых сил США и Великобритании, командование и рода войск.',
      level: 'B1',
      questions: [
        { q: "Where is the headquarters of the United States Department of Defense located?", options: ["The White House", "The Pentagon", "The Capitol", "West Point"], correct: 1 },
        { q: "Which of the following is the sea branch of the US Armed Forces?", options: ["The US Army", "The US Navy", "The US Air Force", "The Army Reserve"], correct: 1 },
        { q: "What are the three main branches of the British Armed Forces?", options: ["British Army, Royal Navy, Royal Air Force", "Marines, Coast Guard, Space Force", "Home Guard, Air Corps, Militia", "Infantry, Artillery, Cavalry"], correct: 0 },
        { q: "Who is the supreme Commander-in-Chief of the US Armed Forces?", options: ["The Secretary of State", "The Speaker of the House", "The President of the United States", "The Chief Justice"], correct: 2 },
        { q: "Which US military branch specializes in amphibious and rapid expeditionary operations?", options: ["The US Marine Corps", "The Signal Corps", "The Quartermaster Corps", "The Medical Corps"], correct: 0 },
        { q: "What does 'infantry' mean in Russian?", options: ["Артиллерия", "Пехота / мотострелковые войска", "Кавалерия", "Военно-морской флот"], correct: 1 },
        { q: "How are the US and UK Armed Forces staffed today in peacetime?", options: ["Only by compulsory conscription", "On an all-volunteer professional basis", "By foreign mercenaries", "By local police forces"], correct: 1 },
        { q: "What is the British Royal Air Force commonly abbreviated as?", options: ["BAF", "RAF", "UKAF", "RN"], correct: 1 },
        { q: "Which body of senior uniformed leaders advises the US President and Secretary of Defense?", options: ["The Joint Chiefs of Staff", "The Supreme Court", "The Senate Committee", "The Diplomatic Corps"], correct: 0 },
        { q: "Which newest branch of the US Armed Forces, established in 2019, protects military satellites and space assets?", options: ["The US Space Force", "The Cyber Militia", "The Arctic Guard", "The Royal Marines"], correct: 0 }
      ]
    },
    signal_corps: {
      id: 'signal_corps',
      title: '📡 Lesson VII — The Signal Corps',
      description: 'Войска связи, системы управления C4ISR, радиосвязь, шифрование и кибербезопасность.',
      level: 'B1–B2',
      questions: [
        { q: "What is the primary mission of the Signal Corps?", options: ["Repairing tanks", "Providing command communications and information systems", "Cooking meals in the field", "Building bridges"], correct: 1 },
        { q: "In the British Army, the military communications branch is called:", options: ["The Royal Corps of Signals", "The Royal Engineers", "The Royal Artillery", "The Coldstream Guards"], correct: 0 },
        { q: "What device both transmits and receives radio signals?", options: ["Amplifier", "Transceiver", "Compass", "Barometer"], correct: 1 },
        { q: "Why is encryption (шифрование) essential in military communications?", options: ["To make messages louder", "To protect sensitive data from enemy interception", "To save battery power", "To reduce antenna length"], correct: 1 },
        { q: "What does 'jamming' mean in electronic warfare (РЭБ)?", options: ["Charging radio batteries", "Deliberate interference with enemy radio signals", "Installing fiber-optic cables", "Upgrading software"], correct: 1 },
        { q: "Which communication technology provides global coverage beyond line-of-sight?", options: ["Semaphore flags", "Field telephones", "Satellite communications (SATCOM)", "Megaphones"], correct: 2 },
        { q: "What is the Russian translation of 'command post'?", options: ["Командный пункт", "Склад боеприпасов", "Учебный полигон", "Караульное помещение"], correct: 0 },
        { q: "Modern Signal Corps units are also responsible for defending military networks against:", options: ["Weather forecasts", "Cyber attacks", "Traffic jams", "Customs duties"], correct: 1 },
        { q: "What does the term 'bandwidth' mean in communications?", options: ["Длина кабеля", "Пропускная способность / ширина полосы частот", "Высота антенны", "Мощность батареи"], correct: 1 },
        { q: "Capturing and listening to enemy radio transmissions is known as:", options: ["Interception (радиоперехват)", "Graduation", "Promotion", "Mobilization"], correct: 0 }
      ]
    },
    grammar: {
      id: 'grammar',
      title: '📏 Grammar Quiz',
      description: 'Проверьте знание грамматики: артикли, времена, предлоги, модальные глаголы, пассивный залог и условные предложения.',
      level: 'A2–B1',
      questions: [
        { q: '"It took ___ hour to set up the tactical antenna."', options: ['a', 'an', 'the', '—'], correct: 1 },
        { q: '"The operator ___ transmitting an encrypted message right now."', options: ['is', 'am', 'are', 'be'], correct: 0 },
        { q: '"The morning inspection starts ___ 7 o\'clock."', options: ['in', 'on', 'at', 'to'], correct: 2 },
        { q: '"Have you ever ___ to Washington, D.C.?"', options: ['be', 'been', 'was', 'were'], correct: 1 },
        { q: '"If the weather improves, the aircraft ___ take off on time."', options: ['stay', 'will', 'would', 'had'], correct: 1 },
        { q: '"Cadets ___ wear uniforms during classes at the academy."', options: ['must', 'can to', 'may not to', 'are'], correct: 0 },
        { q: '"The radio signal ___ received two hours ago."', options: ['is', 'was', 'has', 'will'], correct: 1 },
        { q: '"If I ___ you, I would specialize in satellite communications."', options: ['am', 'was', 'were', 'be'], correct: 2 },
        { q: '"Alaska is ___ largest state in the United States."', options: ['a', 'an', 'the', 'more'], correct: 2 },
        { q: '"All the communication equipment ___ ready for deployment."', options: ['are', 'is', 'were', 'have'], correct: 1 }
      ]
    },
    vocab: {
      id: 'vocab',
      title: '📚 Vocabulary Test',
      description: 'Проверьте словарный запас по военно-страноведческому курсу и базовой лексике.',
      level: 'A2–B1',
      questions: [
        { q: 'Что означает глагол "to improve"?', options: ['Ухудшать', 'Улучшать', 'Повторять', 'Забывать'], correct: 1 },
        { q: 'Как переводится слово "headquarters"?', options: ['Штаб / главное управление', 'Казарма', 'Склад', 'Граница'], correct: 0 },
        { q: 'Что означает термин "transmission"?', options: ['Передача (сигнала)', 'Перевод текста', 'Отступление', 'Награждение'], correct: 0 },
        { q: 'Что значит "branches of government"?', options: ['Партии парламента', 'Ветви власти', 'Штаты страны', 'Военные округа'], correct: 1 },
        { q: 'Как переводится слово "subordinate"?', options: ['Командир', 'Подчинённый', 'Союзник', 'Инструктор'], correct: 1 },
        { q: 'Что означает "reliable communication"?', options: ['Надёжная связь', 'Секретный приказ', 'Случайный сигнал', 'Дальний гарнизон'], correct: 0 },
        { q: 'Что значит "to override a veto"?', options: ['Подписать указ', 'Преодолеть вето', 'Распустить парламент', 'Назначить выборы'], correct: 1 },
        { q: 'Как переводится слово "barracks"?', options: ['Окопы', 'Казарма', 'Штабной вагон', 'Радиорубка'], correct: 1 },
        { q: 'Что означает прилагательное "essential"?', options: ['Необязательный', 'Необходимый / важнейший', 'Временный', 'Устаревший'], correct: 1 },
        { q: 'Что значит "Oath of Allegiance"?', options: ['Военная присяга', 'Послужной список', 'Увольнительная записка', 'Боевой приказ'], correct: 0 }
      ]
    }
  };
  
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LETTERS = 'ABCD';
  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fmtTime(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  
  /* ---------- звук ---------- */
  const Sound = (() => {
    let ctx = null, on = true;
    try { on = localStorage.getItem('linguaclip_sound') !== 'off'; } catch (e) {}
    function ensure() {
      if (!ctx) { try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); } catch (e) {} }
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }
    function tone(f, o = {}) {
      if (!on || !ctx) return;
      const { t = 0, d = .15, type = 'sine', v = .5 } = o;
      try {
        const osc = ctx.createOscillator(), g = ctx.createGain(), now = ctx.currentTime + t;
        osc.type = type; osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(.0001, now);
        g.gain.exponentialRampToValueAtTime(Math.max(.001, v * .12), now + .012);
        g.gain.exponentialRampToValueAtTime(.0001, now + d);
        osc.connect(g).connect(ctx.destination); osc.start(now); osc.stop(now + d + .05);
      } catch (e) {}
    }
    const fx = {
      select: () => tone(660, { d: .08, type: 'triangle', v: .5 }),
      next: () => tone(440, { d: .06, type: 'triangle', v: .35 }),
      prev: () => tone(330, { d: .06, type: 'triangle', v: .3 }),
      hint: () => tone(196, { d: .18, type: 'sawtooth', v: .22 }),
      win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, { t: i * .09, d: .24, type: 'triangle', v: .55 })),
      lose: () => { tone(392, { d: .18, type: 'triangle', v: .45 }); tone(330, { t: .13, d: .28, type: 'triangle', v: .4 }); }
    };
    document.addEventListener('pointerdown', ensure, { once: true });
    return {
      play(n) { ensure(); if (fx[n]) fx[n](); },
      toggle() { on = !on; try { localStorage.setItem('linguaclip_sound', on ? 'on' : 'off'); } catch (e) {} if (on) this.play('select'); return on; },
      isOn() { return on; }
    };
  })();
  const soundBtn = $('sound-toggle');
  function paintSound() {
    const on = Sound.isOn();
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', String(on));
    $('sound-icon').textContent = on ? '🔊' : '🔇';
    $('sound-label').textContent = on ? 'Звук' : 'Тихо';
  }
  soundBtn?.addEventListener('click', () => { Sound.toggle(); paintSound(); });
  paintSound();
  
  /* ---------- тост ---------- */
  let toastTimer = null;
  function toast(msg) {
    const t = $('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
  }
  
  /* ---------- фон: пузырьки + параллакс + панель ---------- */
  (function initBackground() {
    const canvas = $('particles-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const colors = ['rgba(168,213,186,', 'rgba(197,224,99,', 'rgba(212,232,154,', 'rgba(123,196,127,'];
      let W = 0, H = 0, bubbles = [], raf = null, running = false;
      const spawn = anywhere => {
        const x = Math.random() * W;
        return { baseX: x, x, y: anywhere ? Math.random() * H : H + 12, r: 1 + Math.random() * 3,
          vy: .15 + Math.random() * .4, wobble: Math.random() * 6.28, ws: .008 + Math.random() * .02,
          amp: 6 + Math.random() * 10, color: colors[Math.random() * colors.length | 0], alpha: .2 + Math.random() * .4 };
      };
      function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; bubbles = Array.from({ length: 45 }, () => spawn(true)); if (reduced) draw(); }
      function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const b of bubbles) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.29); ctx.fillStyle = b.color + b.alpha + ')'; ctx.fill(); }
      }
      function loop() {
        if (!running) return;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          b.y -= b.vy; b.wobble += b.ws; b.x = b.baseX + Math.sin(b.wobble) * b.amp;
          if (b.y < -12) bubbles[i] = spawn(false);
          ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.29); ctx.fillStyle = b.color + b.alpha + ')'; ctx.fill();
        }
        raf = requestAnimationFrame(loop);
      }
      function start() { if (running || reduced) return; running = true; raf = requestAnimationFrame(loop); }
      function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }
      resize(); addEventListener('resize', resize);
      document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
      start();
    }
    const bar = $('topbar'), blobs = document.querySelectorAll('.blob-wrap');
    let tick = false;
    function update() {
      tick = false;
      bar?.classList.toggle('scrolled', scrollY > 10);
      if (!reduced) blobs.forEach(b => b.style.setProperty('--py', (scrollY * parseFloat(b.dataset.parallax || 0)).toFixed(1) + 'px'));
    }
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  })();
  
  /* ---------- данные теста ---------- */
  const params = new URLSearchParams(window.location.search);
  const testId = params.get('id');
  const test = TESTS[testId];
  const questionCard = $('question-card'), resultCard = $('result-card'), errorCard = $('error-card');
  let current = 0, answers = [], t0 = 0, timerInt = null, finished = false, ringRaf = null, confettiRaf = null;
  
  function showError(message) {
    $('test-title').textContent = 'Ошибка';
    $('test-description').textContent = message;
    questionCard.classList.add('hidden');
    resultCard.classList.add('hidden');
    errorCard.classList.remove('hidden');
    $('error-message').textContent = message;
  }
  
  if (!test || !test.questions || test.questions.length === 0) {
    showError(test ? `«${test.title}» пока пуст` : 'Теста с таким идентификатором не существует.');
  } else {
    init();
  }
  
  function init() {
    $('test-title').textContent = test.title;
    $('test-description').textContent = test.description;
    $('test-questions-count').textContent = test.questions.length + ' вопросов';
    $('test-level').textContent = test.level;
    $('quiz-level-chip').textContent = test.level;
    $('total-q').textContent = test.questions.length;
    const segBox = $('progress-segments');
    segBox.innerHTML = '';
    for (let i = 0; i < test.questions.length; i++) segBox.appendChild(document.createElement('i'));
    answers = new Array(test.questions.length).fill(-1);
    current = 0; finished = false;
    t0 = performance.now();
    startTimer();
    renderQuestion();
  }
  
  function startTimer() {
    stopTimer();
    $('quiz-timer').textContent = '⏱ 00:00';
    timerInt = setInterval(() => { $('quiz-timer').textContent = '⏱ ' + fmtTime(performance.now() - t0); }, 1000);
  }
  function stopTimer() { if (timerInt) { clearInterval(timerInt); timerInt = null; } }
  
  function updateProgress() {
    const segs = $('progress-segments').children;
    const answered = answers.filter(a => a !== -1).length;
    for (let i = 0; i < segs.length; i++) {
      segs[i].className = answers[i] !== -1 ? 'done' : (i === current ? 'current' : '');
    }
    $('current-q').textContent = current + 1;
    $('progress-percent').textContent = Math.round(answered / test.questions.length * 100) + '%';
  }
  
  function renderQuestion() {
    const q = test.questions[current];
    $('question-number').textContent = 'Вопрос ' + (current + 1);
    $('question-text').textContent = q.q;
    updateProgress();
    const list = $('options-list');
    list.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt' + (answers[current] === i ? ' selected' : '');
      btn.style.animationDelay = (i * 60) + 'ms';
      btn.setAttribute('aria-pressed', String(answers[current] === i));
      btn.innerHTML = '<span class="opt-key">' + LETTERS[i] + '</span><span class="opt-text">' + escapeHtml(opt) + '</span><span class="opt-check">✓</span>';
      btn.addEventListener('click', () => selectAnswer(i));
      list.appendChild(btn);
    });
    $('prev-btn').disabled = current === 0;
    $('next-btn').textContent = current === test.questions.length - 1 ? '✓ Завершить' : 'Далее →';
  }
  
  function selectAnswer(i) {
    if (finished) return;
    answers[current] = i;
    Sound.play('select');
    const opts = $('options-list').children;
    for (let j = 0; j < opts.length; j++) {
      opts[j].classList.toggle('selected', j === i);
      opts[j].setAttribute('aria-pressed', String(j === i));
    }
    updateProgress();
  }
  
  function shakeCard() {
    const el = questionCard;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'shake 0.4s ease';
  }
  
  $('prev-btn').addEventListener('click', () => {
    if (current > 0) { current--; Sound.play('prev'); renderQuestion(); }
  });
  $('next-btn').addEventListener('click', goNext);
  function goNext() {
    if (finished) return;
    if (answers[current] === -1) {
      shakeCard(); Sound.play('hint'); toast('Сначала выбери вариант ответа 🌿');
      return;
    }
    if (current < test.questions.length - 1) { current++; Sound.play('next'); renderQuestion(); }
    else showResult();
  }
  
  document.addEventListener('keydown', e => {
    if (!test || finished || !errorCard.classList.contains('hidden')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key >= '1' && e.key <= '4') selectAnswer(+e.key - 1);
    else if (e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    else if (e.key === 'ArrowLeft') { if (current > 0) { current--; Sound.play('prev'); renderQuestion(); } }
  });
  
  /* ---------- результат ---------- */
  function bestStreak() {
    let best = 0, run = 0;
    test.questions.forEach((q, i) => {
      if (answers[i] === q.correct) { run++; best = Math.max(best, run); } else run = 0;
    });
    return best;
  }
  
  function showResult() {
    finished = true;
    stopTimer();
    const elapsed = performance.now() - t0;
    let correct = 0;
    test.questions.forEach((q, i) => { if (answers[i] === q.correct) correct++; });
    const total = test.questions.length;
    const percent = Math.round(correct / total * 100);
    const streak = bestStreak();
  
    questionCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    $('score-value').textContent = correct;
    $('score-total').textContent = total;
    $('result-time').textContent = '⏱ ' + fmtTime(elapsed);
    $('result-streak').textContent = 'серия ×' + streak;
  
    let icon, title, message;
    if (percent >= 90) { icon = '🏆'; title = 'Превосходно!'; message = 'Ты знаешь эту тему назубок — мята и лайм аплодируют стоя! 🌿'; }
    else if (percent >= 70) { icon = '🎉'; title = 'Отличный результат!'; message = 'Материал усвоен уверенно. Ещё один заход — и будет идеально.'; }
    else if (percent >= 50) { icon = '👍'; title = 'Неплохо!'; message = 'База уже есть. Загляни в разбор ответов и попробуй ещё раз.'; }
    else { icon = '📚'; title = 'Нужно повторить'; message = 'Вернись к уроку по теме — и тест обязательно покорится.'; }
    $('result-icon').textContent = icon;
    $('result-title').textContent = title;
    $('result-message').textContent = message;
  
    animateRing(percent);
    buildReview();
    saveResult(testId, correct, total);
    Sound.play(percent >= 70 ? 'win' : 'lose');
    if (percent >= 70 && !reduced) setTimeout(burstConfetti, 250);
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
  
  function animateRing(percent) {
    const C = 2 * Math.PI * 70, fg = $('score-ring-fg'), label = $('score-percent');
    fg.style.strokeDasharray = C;
    if (ringRaf) cancelAnimationFrame(ringRaf);
    if (reduced) { fg.style.strokeDashoffset = C * (1 - percent / 100); label.textContent = percent + '%'; return; }
    fg.style.strokeDashoffset = C; label.textContent = '0%';
    const start = performance.now(), D = 1200;
    (function f(now) {
      const k = Math.min(1, (now - start) / D), e = 1 - Math.pow(1 - k, 3);
      fg.style.strokeDashoffset = C * (1 - e * percent / 100);
      label.textContent = Math.round(e * percent) + '%';
      if (k < 1) ringRaf = requestAnimationFrame(f); else ringRaf = null;
    })(start);
  }
  
  function buildReview() {
    const details = $('result-details');
    details.innerHTML = '<h3>📋 Разбор ответов</h3>';
    test.questions.forEach((q, i) => {
      const userAns = answers[i];
      const isCorrect = userAns === q.correct;
      const item = document.createElement('div');
      item.className = 'result-item ' + (isCorrect ? 'correct' : 'wrong');
      item.innerHTML =
        '<span class="result-item-icon">' + (isCorrect ? '✅' : '❌') + '</span><div>' +
        '<div class="result-item-q">Вопрос ' + (i + 1) + '. ' + escapeHtml(q.q) + '</div>' +
        '<div class="result-item-a">' +
        (isCorrect
          ? 'Твой ответ: <span class="good">' + escapeHtml(q.options[userAns]) + '</span>'
          : 'Твой ответ: <span class="bad">' + escapeHtml(q.options[userAns] ?? '—') + '</span><br>Правильный ответ: <span class="good">' + escapeHtml(q.options[q.correct]) + '</span>') +
        '</div></div>';
      details.appendChild(item);
    });
  }
  
  function saveResult(id, correct, total) {
    try {
      const history = JSON.parse(localStorage.getItem('linguaclip_history') || '[]');
      history.unshift({ testId: id, title: test.title, correct, total, percent: Math.round(correct / total * 100), date: new Date().toISOString() });
      localStorage.setItem('linguaclip_history', JSON.stringify(history.slice(0, 20)));
    } catch (e) {}
  }
  
  /* ---------- повтор и копирование ---------- */
  function restart() {
    stopConfetti();
    finished = false;
    current = 0;
    answers = new Array(test.questions.length).fill(-1);
    resultCard.classList.add('hidden');
    questionCard.classList.remove('hidden');
    t0 = performance.now();
    startTimer();
    renderQuestion();
    Sound.play('next');
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
  window.restartTest = restart;
  $('restart-btn').addEventListener('click', restart);
  
  $('copy-result-btn').addEventListener('click', () => {
    const correct = +$('score-value').textContent, total = test.questions.length;
    const percent = Math.round(correct / total * 100);
    const text = 'Verbena · ' + test.title + '\n' + correct + '/' + total + ' (' + percent + '%)\n' +
      '▰'.repeat(correct) + '▱'.repeat(total - correct) + '\n' +
      $('result-time').textContent + ' · ' + $('result-streak').textContent + '\nАнглийский со вкусом мяты и лайма 🌿';
    const ok = () => toast('Результат скопирован ✓');
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        const done = document.execCommand('copy'); ta.remove();
        done ? ok() : toast('Не удалось скопировать');
      } catch (e) { toast('Не удалось скопировать'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  });
  
  /* ---------- конфетти ---------- */
  function stopConfetti() {
    if (confettiRaf) { cancelAnimationFrame(confettiRaf); confettiRaf = null; }
    const c = $('confetti-canvas'), x = c.getContext('2d');
    x.clearRect(0, 0, c.width, c.height);
  }
  function burstConfetti() {
    const canvas = $('confetti-canvas'), shell = canvas.parentElement;
    const r = shell.getBoundingClientRect();
    if (r.width < 10) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = r.width, H = r.height;
    const colors = ['#7BC47F', '#C5E063', '#F9F6E8', '#F2B84B', '#5BB8C9', '#A8D5BA'];
    const parts = [];
    for (let i = 0; i < 140; i++) {
      const side = i % 2;
      parts.push({
        x: side ? W * .92 : W * .08, y: H * .3,
        vx: (side ? -1 : 1) * (2 + Math.random() * 5) + (Math.random() - .5) * 2,
        vy: -(4 + Math.random() * 7), g: .16 + Math.random() * .08,
        s: 4 + Math.random() * 5, rot: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
        c: colors[i % colors.length], life: 0, max: 110 + Math.random() * 50, circle: Math.random() < .35
      });
    }
    stopConfetti();
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(2.5, (now - last) / 16.7); last = now;
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      for (const p of parts) {
        p.life += dt; if (p.life > p.max) continue;
        alive = true;
        p.vy += p.g * dt; p.vx *= Math.pow(.985, dt);
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
        ctx.fillStyle = p.c;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (p.circle) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 7); ctx.fill(); }
        else ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (alive) confettiRaf = requestAnimationFrame(frame);
      else { confettiRaf = null; ctx.clearRect(0, 0, W, H); }
    }
    confettiRaf = requestAnimationFrame(frame);
  }
  })();