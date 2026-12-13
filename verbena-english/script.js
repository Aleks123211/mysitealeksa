// ============================================================
// Verbena English 🌿 — Полный интерактивный движок платформы
// Военно-страноведческий курс (Lessons I–VII) + Разговорный английский
// ============================================================
'use strict';

// === Настройки озвучки ===
const SpeechSettings = {
  lang: 'en-US',
  rate: 0.95
};

function speakText(text, langOverride) {
  if (!text) return;
  if (!('speechSynthesis' in window)) {
    showToast('Озвучка не поддерживается этим браузером');
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    const targetLang = langOverride || SpeechSettings.lang || 'en-US';
    u.lang = targetLang;
    u.rate = SpeechSettings.rate || 0.95;
    u.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      const exact = voices.find(v => v.lang && v.lang.toLowerCase() === targetLang.toLowerCase());
      const prefix = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(targetLang.slice(0, 2).toLowerCase()));
      if (exact) u.voice = exact;
      else if (prefix) u.voice = prefix;
    }
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.warn('Speech error:', e);
  }
}

// === Генератор SVG-обложек (работает на 100% без интернета) ===
function makeTopicSvgDataUrl(emoji, title, subtitle) {
  const safeTitle = String(title || '').replace(/[<>&"']/g, '');
  const safeSub = String(subtitle || '').replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DFF3D8"/>
        <stop offset="50%" stop-color="#F9F6E8"/>
        <stop offset="100%" stop-color="#D4E89A"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#bg)"/>
    <circle cx="120" cy="80" r="140" fill="#A8D5BA" opacity="0.35"/>
    <circle cx="700" cy="370" r="160" fill="#C5E063" opacity="0.35"/>
    <rect x="50" y="45" width="700" height="360" rx="28" fill="#FFFFFF" fill-opacity="0.78" stroke="#A8D5BA" stroke-width="3"/>
    <text x="400" y="175" font-size="82" text-anchor="middle">${emoji || '🌿'}</text>
    <text x="400" y="255" font-family="Georgia, serif" font-size="30" font-weight="bold" fill="#1E3A2F" text-anchor="middle">${safeTitle}</text>
    <text x="400" y="300" font-family="Segoe UI, sans-serif" font-size="19" fill="#4E9B5F" font-weight="bold" text-anchor="middle">${safeSub}</text>
    <text x="400" y="365" font-family="Segoe UI, sans-serif" font-size="14" fill="#6B8E7F" text-anchor="middle">Verbena English 🌿 · Мультимодальный учебный модуль</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// === БАЗА ЗНАНИЙ УРОКОВ (Военный курс Lessons I–VII + Разговорные темы) ===
const KNOWLEDGE_BASE = {
  "Lesson I At the Military Academy": {
    testId: "military_academy",
    emoji: "🎖️",
    summary: "Поступление, учебная программа, распорядок дня курсантов и воинские традиции военной академии.",
    main_content: "A military academy is a higher educational institution that prepares candidates (cadets) for service in the officer corps of the armed forces. Admission to a military academy is highly competitive: applicants must pass academic exams, a medical examination, and a physical fitness test. During their studies, cadets combine university-level engineering, humanities, and foreign languages with military tactics, drill, weapons training, and field exercises. Daily life follows a strict schedule starting with reveille, morning inspection, classes, self-study, and physical training. Upon graduation, cadets take the Oath of Allegiance, receive a university degree, and are commissioned as Second Lieutenants.",
    key_points: [
      "Cadets combine higher academic education with tactical and physical military training",
      "Strict daily routine: reveille (подъём), morning inspection, lectures, drill, and lights-out (отбой)",
      "Applicants pass entrance exams, medical check-ups, and physical fitness tests",
      "Field training exercises (FTX) develop leadership, stamina, and teamwork under pressure",
      "Graduates are commissioned as Second Lieutenants (младшие лейтенанты / лейтенанты)"
    ],
    vocabulary: [
      { word: "military academy", ru: "военная академия / училище", definition: "an institution that trains future military officers" },
      { word: "cadet", ru: "курсант / кадет", definition: "a student training to become an officer at a military academy" },
      { word: "officer corps", ru: "офицерский корпус", definition: "commissioned leaders in the armed forces" },
      { word: "curriculum", ru: "учебная программа", definition: "the subjects comprising a course of study" },
      { word: "drill", ru: "строевая подготовка", definition: "training in military marching and disciplined movements" },
      { word: "reveille", ru: "сигнал «Подъём»", definition: "a morning signal waking soldiers or cadets" },
      { word: "barracks", ru: "казарма", definition: "buildings used to house military personnel" },
      { word: "to commission", ru: "присвоить офицерское звание", definition: "to officially appoint someone as an officer" }
    ],
    media: {
      video: "assets/video/lesson1.mp4",
      poster: "assets/video/lesson1-poster.png",
      image: makeTopicSvgDataUrl("🎖️", "Lesson I: At the Military Academy", "Cadet Life · Curriculum · Officer Training"),
      audioText: "Lesson One: At the Military Academy. A military academy trains cadets to become officers. They combine academic study with tactical and physical training. Daily life follows a strict routine: reveille, classes, drill, and lights-out. On graduation, cadets take the Oath of Allegiance and are commissioned as Second Lieutenants."
    },
    mini_quiz: [
      { q: "Как по-английски называется курсант военной академии?", options: ["Cadet", "Recruit", "Civilian"], correct: 0 },
      { q: "Что означает слово 'curriculum'?", options: ["Казарма", "Учебная программа", "Строевой плац"], correct: 1 },
      { q: "Какое звание обычно получают выпускники академии?", options: ["Sergeant", "Second Lieutenant", "Colonel"], correct: 1 }
    ]
  },

  "Lesson II Biography of a Military Man": {
    testId: "military_academy",
    emoji: "📜",
    summary: "Описание жизненного пути, карьерного роста, назначений, командировок и наград офицера.",
    main_content: "A military biography describes the personal background, education, service record, and career progression of a serviceman. Most officers begin their career by graduating from a military academy or completing an officer training course. Throughout their service, officers move through command and staff assignments, from platoon leader and company commander to battalion or brigade commander. A distinguished military career often includes advanced staff college education, overseas deployments, peacekeeping missions, and decorations for courage and meritorious service. Writing or presenting a service biography requires accurate use of Past Simple, Present Perfect, and military rank terminology.",
    key_points: [
      "Chronological structure: birth, education, enlistment/commissioning, assignments, and honours",
      "Progression of command: platoon (взвод) → company (рота) → battalion (батальон) → brigade (бригада)",
      "Promotion (повышение в звании) depends on service record, leadership, and further education",
      "Deployments (командировки/развёртывание) and combat or peacekeeping experience",
      "Decorations, medals, and citations awarded for courage and distinguished service"
    ],
    vocabulary: [
      { word: "service record", ru: "послужной список", definition: "an official history of a person's military career" },
      { word: "promotion", ru: "повышение в звании", definition: "advancement to a higher military rank or position" },
      { word: "deployment", ru: "развёртывание / командировка", definition: "movement of troops to a place of military action or mission" },
      { word: "platoon leader", ru: "командир взвода", definition: "an officer commanding a platoon of soldiers" },
      { word: "company commander", ru: "командир роты", definition: "an officer in charge of a military company" },
      { word: "decoration / medal", ru: "орден / медаль / награда", definition: "an award given for bravery or distinguished service" },
      { word: "to enlist", ru: "поступить на военную службу", definition: "to enroll in the armed forces" },
      { word: "to retire", ru: "выйти в отставку", definition: "to leave military service after completing a career" }
    ],
    media: {
      video: "assets/video/lesson2.mp4",
      poster: "assets/video/lesson2-poster.png",
      image: makeTopicSvgDataUrl("📜", "Lesson II: Biography of a Military Man", "Career Progression · Ranks · Decorations"),
      audioText: "Lesson Two: Biography of a Military Man. A service record tells the story of a military career, from the academy to senior command. Officers move from platoon leader to company commander and beyond. Promotions depend on leadership and experience. A military biography follows dates, ranks, assignments, and the medals awarded for courage."
    },
    mini_quiz: [
      { q: "Как переводится 'service record'?", options: ["Военный билет", "Послужной список", "Боевой устав"], correct: 1 },
      { q: "Что означает 'promotion'?", options: ["Повышение в звании", "Командировка", "Увольнение"], correct: 0 },
      { q: "Какое подразделение меньше: platoon или battalion?", options: ["Platoon (взвод)", "Battalion (батальон)", "Они одинаковые"], correct: 0 }
    ]
  },

  "Lesson III Profession of a Military Man": {
    testId: "military_academy",
    emoji: "⚔️",
    summary: "Обязанности, воинская дисциплина, боевая готовность, лидерство и этический кодекс защитника Отечества.",
    main_content: "The profession of arms is one of the most demanding and honourable callings. Unlike civilian jobs, military service requires 24-hour readiness to defend national security and sovereignty. The foundation of the military profession rests on iron discipline, combat readiness, technical mastery of modern weapons and communication systems, and moral integrity. An officer is not only a specialist in tactics and technology, but also a leader and educator responsible for the lives, training, and morale of subordinates. Taking the Oath of Allegiance binds every serviceman to obey lawful orders and protect the nation.",
    key_points: [
      "Discipline and subordination are the backbone of any effective military unit",
      "Constant combat readiness (боевая готовность) and proficiency in modern equipment",
      "Leadership means taking responsibility for the training, welfare, and morale of personnel",
      "The Oath of Allegiance (военная присяга) defines the legal and moral duty of a soldier",
      "Teamwork, resilience, and decisive action in rapidly changing situations"
    ],
    vocabulary: [
      { word: "discipline", ru: "воинская дисциплина", definition: "strict obedience to rules and orders" },
      { word: "combat readiness", ru: "боевая готовность", definition: "the state of being prepared for military operations at any moment" },
      { word: "Oath of Allegiance", ru: "военная присяга", definition: "a solemn vow of loyalty to one's country and armed forces" },
      { word: "subordinate", ru: "подчинённый", definition: "a person under the authority or control of another" },
      { word: "command", ru: "командование / приказ", definition: "authority over troops or an official military order" },
      { word: "morale", ru: "боевой дух", definition: "the confidence, enthusiasm, and discipline of a group" },
      { word: "duty", ru: "воинский долг / дежурство", definition: "a moral or legal obligation in military service" },
      { word: "headquarters (HQ)", ru: "штаб", definition: "the administrative and command center of a military unit" }
    ],
    media: {
      video: "assets/video/lesson3.mp4",
      poster: "assets/video/lesson3-poster.png",
      image: makeTopicSvgDataUrl("⚔️", "Lesson III: Profession of a Military Man", "Discipline · Combat Readiness · Leadership"),
      audioText: "Lesson Three: Profession of a Military Man. Discipline is the foundation of military service. Combat readiness means being prepared at any moment. An officer leads, trains, and protects subordinates, and takes responsibility for their morale. The Oath of Allegiance defines the legal and moral duty to defend the nation."
    },
    mini_quiz: [
      { q: "Как переводится словосочетание 'combat readiness'?", options: ["Строевая подготовка", "Боевая готовность", "Военная тайна"], correct: 1 },
      { q: "Кто такой 'subordinate'?", options: ["Командир", "Подчинённый", "Союзник"], correct: 1 },
      { q: "Что означает 'morale'?", options: ["Боевой дух", "Военный устав", "Выслуга лет"], correct: 0 }
    ]
  },

  "Lesson IV The USA Geography, Economy": {
    testId: "usa_geography",
    emoji: "🗺️",
    summary: "Географическое положение США, 50 штатов, горные системы, великие реки, климат и ведущие отрасли экономики.",
    main_content: "The United States of America is the fourth-largest country in the world by total area. It consists of 50 states and the federal district of Washington, D.C. Forty-eight contiguous states lie between the Atlantic Ocean on the east and the Pacific Ocean on the west, bordered by Canada to the north and Mexico to the south. Two states are separated from the mainland: Alaska in the northwest and Hawaii in the Pacific. Major geographical features include the Appalachian Mountains in the east, the Rocky Mountains and Cordillera in the west, the Great Plains in the center, the five Great Lakes in the north, and the Mississippi-Missouri river system. The USA has a highly diversified economy leading in information technology, aerospace, finance, manufacturing, energy, and agriculture.",
    key_points: [
      "50 states (48 contiguous states + Alaska, the largest state, and Hawaii) and Washington, D.C.",
      "Borders Canada to the north, Mexico to the south, Atlantic Ocean to the east, Pacific Ocean to the west",
      "Mountain ranges: the older Appalachian Mountains (east) and the high Rocky Mountains (west)",
      "Major waterways: the Mississippi-Missouri river system, the Colorado River, and the five Great Lakes",
      "Economy: services & finance (~77% of GDP), high-tech & aerospace (Silicon Valley, Seattle), manufacturing, and agriculture"
    ],
    vocabulary: [
      { word: "contiguous states", ru: "континентальные (смежные) штаты", definition: "the 48 adjoining US states on the North American continent" },
      { word: "mountain range", ru: "горная цепь / хребет", definition: "a series of connected mountains (e.g., the Rockies)" },
      { word: "the Great Plains", ru: "Великие равнины", definition: "the broad expanse of flat land in central North America" },
      { word: "tributary", ru: "приток реки", definition: "a river or stream flowing into a larger river" },
      { word: "natural resources", ru: "природные ресурсы", definition: "minerals, forests, water, and fertile land used for economic gain" },
      { word: "Gross Domestic Product (GDP)", ru: "валовой внутренний продукт (ВВП)", definition: "the total value of goods and services produced in a country" },
      { word: "manufacturing", ru: "промышленное производство", definition: "the making of goods on a large scale using machinery" },
      { word: "agriculture", ru: "сельское хозяйство", definition: "the practice of farming, growing crops, and raising livestock" }
    ],
    media: {
      video: "assets/video/lesson4.mp4",
      poster: "assets/video/lesson4-poster.png",
      image: makeTopicSvgDataUrl("🗺️", "Lesson IV: The USA Geography & Economy", "50 States · Rivers & Mountains · Economic Sectors"),
      audioText: "Lesson Four: The United States, Geography and Economy. The USA has fifty states and two ocean coasts. The Rocky Mountains rise in the west, and the Appalachian Mountains lie in the east. The Mississippi and Missouri form the longest river system. Alaska is the largest state, and services and technology drive the economy."
    },
    mini_quiz: [
      { q: "Какой штат США самый большой по площади?", options: ["Texas", "Alaska", "California"], correct: 1 },
      { q: "Какие горы находятся на западе США?", options: ["The Rocky Mountains", "The Appalachian Mountains", "The Urals"], correct: 0 },
      { q: "Самая протяжённая речная система США — это...", options: ["The Hudson", "The Mississippi-Missouri", "The Thames"], correct: 1 }
    ]
  },

  "Lesson V Governmental Set-up": {
    testId: "politics",
    emoji: "🏛️",
    summary: "Политическое устройство США: Конституция, разделение властей, система сдержек и противовесов, Конгресс и Президент.",
    main_content: "The United States is a federal constitutional republic of 50 states. Its supreme law is the Constitution, adopted in 1787. At the core of the political system lies the doctrine of 'separation of powers' combined with 'checks and balances' among three branches of government. The Legislative branch is vested in the bicameral Congress, made up of the Senate (100 senators, two from each state) and the House of Representatives (435 voting members, presided over by the Speaker of the House). The Executive branch is headed by the President, who serves as head of state, head of government, and Commander-in-Chief of the Armed Forces, assisted by the Vice-President and the Cabinet. The President is elected for a 4-year term and may be reelected once. The Judicial branch is headed by the Supreme Court, which interprets laws and the Constitution.",
    key_points: [
      "The US Constitution (1787) is the basic law establishing a federal republic of 50 states",
      "Three branches: Legislative (Congress), Executive (President & Cabinet), Judicial (Supreme Court)",
      "Bicameral Congress: Senate (100 members) and House of Representatives (435 members)",
      "The President is elected for 4 years (maximum two terms) and is Commander-in-Chief",
      "Checks and balances: the President can veto bills, while Congress can override a veto with a 2/3 majority"
    ],
    vocabulary: [
      { word: "federal republic", ru: "федеративная республика", definition: "a federation of states with a republican form of government" },
      { word: "Constitution", ru: "Конституция (основной закон)", definition: "the supreme law of the United States" },
      { word: "separation of powers", ru: "разделение властей", definition: "division of government responsibilities into distinct branches" },
      { word: "checks and balances", ru: "система сдержек и противовесов", definition: "counterbalancing influences by which each branch limits the others" },
      { word: "legislative branch", ru: "законодательная ветвь власти", definition: "the branch that makes laws (Congress)" },
      { word: "executive branch", ru: "исполнительная ветвь власти", definition: "the branch that enforces laws (President and Cabinet)" },
      { word: "judicial branch", ru: "судебная ветвь власти", definition: "the court system headed by the Supreme Court" },
      { word: "to override a veto", ru: "преодолеть вето", definition: "to pass a law by a 2/3 congressional vote despite a presidential veto" }
    ],
    media: {
      video: "assets/video/lesson5.mp4",
      poster: "assets/video/lesson5-poster.png",
      image: makeTopicSvgDataUrl("🏛️", "Lesson V: Governmental Set-up of the USA", "Constitution · Three Branches · Checks & Balances"),
      audioText: "Lesson Five: Governmental Set-up of the United States. The Constitution is the supreme law. Three branches share power: legislative, executive, and judicial. Congress has one hundred senators and four hundred thirty-five representatives. The President serves four years and can veto bills; Congress can override a veto with two thirds."
    },
    mini_quiz: [
      { q: "Сколько сенаторов заседает в Сенате США?", options: ["50", "100", "435"], correct: 1 },
      { q: "Какое большинство голосов в Конгрессе нужно для преодоления вето Президента?", options: ["Простое большинство", "2/3 голосов", "3/4 голосов"], correct: 1 },
      { q: "Какая ветвь власти отвечает за принятие законов?", options: ["Legislative", "Executive", "Judicial"], correct: 0 }
    ]
  },

  "Lesson VI The Armed Forces of the English-speaking Countries": {
    testId: "armed_forces",
    emoji: "🛡️",
    summary: "Структура, виды вооружённых сил и управление армией в США и Великобритании.",
    main_content: "The Armed Forces of the United States and the United Kingdom are all-volunteer professional military organizations responsible for national defense and international security operations. In the USA, the President is the Commander-in-Chief, and the Department of Defense (headquartered at the Pentagon) administers the military through the Secretary of Defense and the Joint Chiefs of Staff. The US Armed Forces comprise six branches: the Army (land forces), the Navy (sea forces), the Air Force, the Marine Corps (amphibious and rapid-response troops), the Space Force, and the Coast Guard. In the United Kingdom, the British Armed Forces—officially Her/His Majesty's Armed Forces—are managed by the Ministry of Defence and consist of three branches: the Royal Navy (including the Royal Marines), the British Army, and the Royal Air Force (RAF).",
    key_points: [
      "US Armed Forces branches: Army, Navy, Air Force, Marine Corps, Space Force, and Coast Guard",
      "US military headquarters: the Pentagon; supreme command belongs to the President as Commander-in-Chief",
      "UK Armed Forces branches: Royal Navy, British Army, and Royal Air Force (RAF)",
      "Both the US and UK staff their armed forces on an all-volunteer professional basis in peacetime",
      "Reserve components include the US National Guard and Army Reserve, and the UK Army Reserve"
    ],
    vocabulary: [
      { word: "Armed Forces", ru: "вооружённые силы", definition: "a country's military organization (Army, Navy, Air Force)" },
      { word: "Department of Defense (DoD)", ru: "Министерство обороны США", definition: "the executive department managing the US military from the Pentagon" },
      { word: "Joint Chiefs of Staff", ru: "Объединённый комитет начальников штабов", definition: "the body of senior uniformed leaders advising the US President" },
      { word: "infantry", ru: "пехота / мотострелковые войска", definition: "soldiers marching or fighting on foot and in armored vehicles" },
      { word: "Marine Corps", ru: "корпус морской пехоты", definition: "amphibious and expeditionary warfare branch" },
      { word: "Royal Air Force (RAF)", ru: "Королевские ВВС Великобритании", definition: "the aerial warfare force of the United Kingdom" },
      { word: "all-volunteer force", ru: "профессиональная (контрактная) армия", definition: "a military staffed entirely by volunteers rather than conscripts" },
      { word: "amphibious operation", ru: "морская десантная операция", definition: "a coordinated military attack launched from the sea onto land" }
    ],
    media: {
      video: "assets/video/lesson6.mp4",
      poster: "assets/video/lesson6-poster.png",
      image: makeTopicSvgDataUrl("🛡️", "Lesson VI: The Armed Forces (US & UK)", "Army · Navy · Air Force · Marines · RAF"),
      audioText: "Lesson Six: The Armed Forces of the English-speaking countries. The Pentagon leads the US Department of Defense, and the President is Commander-in-Chief. The US Armed Forces include the Army, Navy, Air Force, Marine Corps, Space Force, and Coast Guard. In the United Kingdom, the armed forces are the Royal Navy, the British Army, and the Royal Air Force."
    },
    mini_quiz: [
      { q: "Где располагается штаб-квартира Министерства обороны США?", options: ["The Capitol", "The Pentagon", "Westminster"], correct: 1 },
      { q: "Как сокращённо называются Королевские ВВС Великобритании?", options: ["RAF", "RN", "USAF"], correct: 0 },
      { q: "Какой род войск специализируется на морских десантных операциях?", options: ["Marine Corps", "Finance Corps", "Medical Corps"], correct: 0 }
    ]
  },

  "Lesson VII The Signal Corps of the English-speaking Countries": {
    testId: "signal_corps",
    emoji: "📡",
    summary: "Войска связи США и Великобритании: радиосвязь, спутниковые системы, управление C4ISR, шифрование и кибербезопасность.",
    main_content: "The Signal Corps is the branch of the armed forces responsible for military communications, information systems, and network defense. In the United States Army, the Signal Corps (founded in 1860, motto 'Pro Patria Vigilans' — 'Watchful for the Country') develops, tests, and operates tactical and strategic communications, including high-frequency (HF/VHF/UHF) radio, fiber-optic lines, satellite communications (SATCOM), and battlefield management networks. In the British Army, these duties are performed by the Royal Corps of Signals (motto 'Certa Cito' — 'Swift and Sure'). Modern signal units provide reliable command and control (C2), encrypt sensitive transmissions to prevent enemy interception, counter electronic jamming, and protect military networks against cyber threats.",
    key_points: [
      "Primary mission: uninterrupted command, control, communications, and computer networks (C4ISR)",
      "US Army Signal Corps ('Pro Patria Vigilans') & UK Royal Corps of Signals ('Certa Cito' — Swift and Sure)",
      "Communication channels: tactical radio transceivers, tropospheric & satellite links (SATCOM), fiber optics",
      "Information security: cryptographic encryption protects military data from interception",
      "Resilience against electronic warfare (jamming / РЭБ) and cyber warfare threats"
    ],
    vocabulary: [
      { word: "Signal Corps", ru: "войска связи", definition: "the military branch managing communications and information systems" },
      { word: "transceiver", ru: "приёмопередатчик / радиостанция", definition: "a device that can both transmit and receive radio signals" },
      { word: "satellite communications (SATCOM)", ru: "спутниковая связь", definition: "long-range communication relayed via artificial satellites" },
      { word: "encryption", ru: "шифрование / криптозащита", definition: "converting data into a secret code to prevent unauthorized access" },
      { word: "interception", ru: "радиоперехват", definition: "capturing enemy radio or digital transmissions" },
      { word: "jamming", ru: "радиоэлектронное подавление (помехи)", definition: "deliberately blocking or interfering with wireless signals" },
      { word: "command post (CP)", ru: "командный пункт (КП)", definition: "a headquarters from which a commander directs operations" },
      { word: "bandwidth", ru: "пропускная способность / полоса частот", definition: "the capacity of a communication channel to transmit data" },
      { word: "cyber warfare", ru: "кибервойна / операции в киберпространстве", definition: "digital attacks and defense of military computer networks" }
    ],
    media: {
      video: "assets/video/lesson7.mp4",
      poster: "assets/video/lesson7-poster.png",
      image: makeTopicSvgDataUrl("📡", "Lesson VII: The Signal Corps", "Radio & SATCOM · Encryption · Cyber Defense"),
      audioText: "Lesson Seven: The Signal Corps. The Signal Corps is the nervous system of the modern army. It keeps commanders connected. Signal officers operate transceivers, satellite links, and command posts. Secure communications win battles. Signal units protect networks from interception and cyber attacks."
    },
    mini_quiz: [
      { q: "Как называются войска связи в британской армии?", options: ["Royal Corps of Signals", "Signal Guard", "Radio Regiment"], correct: 0 },
      { q: "Как переводится термин 'transceiver'?", options: ["Приёмопередатчик (радиостанция)", "Антенная мачта", "Шифровальный ключ"], correct: 0 },
      { q: "Что означает 'jamming' в военной связи и РЭБ?", options: ["Постановка радиопомех (подавление)", "Прокладка кабеля", "Зарядка аккумуляторов"], correct: 0 }
    ]
  },

};

// === 📚 СЛОВАРЬ С КАТЕГОРИЯМИ (420+ слов) ===
const RAW_CATEGORIZED_WORDS = {
  "Военное дело": [
    ["military", "военный"], ["academy", "академия / военное училище"], ["cadet", "курсант / кадет"],
    ["officer", "офицер"], ["lieutenant", "лейтенант"], ["captain", "капитан"], ["major", "майор"],
    ["colonel", "полковник"], ["general", "генерал"], ["sergeant", "сержант"], ["corporal", "капрал / ефрейтор"],
    ["private", "рядовой"], ["recruit", "новобранец"], ["commander", "командир"],
    ["Commander-in-Chief", "Верховный главнокомандующий"], ["Armed Forces", "вооружённые силы"],
    ["Army", "сухопутные войска (армия)"], ["Navy", "военно-морской флот (ВМФ)"],
    ["Air Force", "военно-воздушные силы (ВВС)"], ["Marine Corps", "корпус морской пехоты"],
    ["infantry", "пехота"], ["artillery", "артиллерия"], ["air defense", "противовоздушная оборона (ПВО)"],
    ["platoon", "взвод"], ["company", "рота"], ["battalion", "батальон"], ["regiment", "полк"],
    ["brigade", "бригада"], ["division", "дивизия"], ["headquarters", "штаб"], ["command post", "командный пункт"],
    ["barracks", "казарма"], ["drill", "строевая подготовка"], ["reveille", "сигнал «Подъём»"],
    ["discipline", "дисциплина"], ["combat readiness", "боевая готовность"], ["deployment", "развёртывание / командировка"],
    ["promotion", "повышение в звании"], ["service record", "послужной список"], ["Oath of Allegiance", "военная присяга"],
    ["subordinate", "подчинённый"], ["morale", "боевой дух"], ["duty", "долг / дежурство"],
    ["weapon", "оружие"], ["ammunition", "боеприпасы"], ["equipment", "снаряжение / техника"],
    ["reconnaissance", "разведка"], ["defense", "оборона"], ["security", "безопасность"],
    ["medal", "медаль"], ["veteran", "ветеран"], ["uniform", "военная форма"]
  ],
  "Связь и ИТ": [
    ["Signal Corps", "войска связи"], ["signal", "сигнал / связь"], ["communications", "связь / коммуникации"],
    ["transceiver", "приёмопередатчик (радиостанция)"], ["transmitter", "передатчик"], ["receiver", "приёмник"],
    ["antenna", "антенна"], ["frequency", "частота"], ["bandwidth", "пропускная способность / полоса частот"],
    ["satellite", "спутник"], ["satellite communications", "спутниковая связь"], ["fiber optics", "оптоволокно"],
    ["encryption", "шифрование"], ["decryption", "дешифрование"], ["cipher", "шифр"],
    ["interception", "радиоперехват"], ["jamming", "постановка радиопомех (РЭБ)"], ["interference", "помехи"],
    ["network", "сеть"], ["cyber warfare", "кибервойна"], ["cybersecurity", "кибербезопасность"],
    ["radar", "радар / РЛС"], ["relay", "ретранслятор / реле"], ["channel", "канал связи"],
    ["transmission", "передача (сигнала)"], ["broadcast", "радиовещание / передача"],
    ["computer", "компьютер"], ["software", "программное обеспечение"], ["hardware", "аппаратное обеспечение"],
    ["database", "база данных"], ["password", "пароль"], ["server", "сервер"], ["internet", "интернет"]
  ],
  "Политика и США": [
    ["Constitution", "Конституция"], ["federal republic", "федеративная республика"],
    ["separation of powers", "разделение властей"], ["checks and balances", "сдержки и противовесы"],
    ["government", "правительство"], ["branch", "ветвь (власти)"], ["legislative", "законодательный"],
    ["executive", "исполнительный"], ["judicial", "судебный"], ["Congress", "Конгресс"],
    ["Senate", "Сенат"], ["House of Representatives", "Палата представителей"],
    ["Speaker of the House", "спикер Палаты представителей"], ["President", "президент"],
    ["Vice-President", "вице-президент"], ["Cabinet", "кабинет министров"], ["Supreme Court", "Верховный суд"],
    ["bill", "законопроект / счёт"], ["law", "закон"], ["veto", "вето"], ["to override a veto", "преодолеть вето"],
    ["majority", "большинство"], ["election", "выборы"], ["vote", "голосовать / голос"], ["term", "срок полномочий"],
    ["state", "штат / государство"], ["citizen", "гражданин"], ["diplomat", "дипломат"], ["treaty", "договор"],
    ["economy", "экономика"], ["Gross Domestic Product", "ВВП"], ["agriculture", "сельское хозяйство"],
    ["manufacturing", "промышленность"], ["tributary", "приток реки"], ["mountain range", "горный хребет"]
  ],
  "Основы и общение": [
    ["hello", "привет / здравствуйте"], ["good morning", "доброе утро"], ["good afternoon", "добрый день"],
    ["good evening", "добрый вечер"], ["goodbye", "до свидания"], ["welcome", "добро пожаловать"],
    ["please", "пожалуйста"], ["thank you", "спасибо"], ["excuse me", "извините / простите"],
    ["sorry", "прошу прощения"], ["yes", "да"], ["no", "нет"], ["maybe", "может быть"],
    ["small talk", "светская беседа"], ["to break the ice", "разрядить обстановку / начать разговор"],
    ["hobby", "хобби / увлечение"], ["friend", "друг"], ["family", "семья"], ["parents", "родители"],
    ["mother", "мать"], ["father", "отец"], ["brother", "брат"], ["sister", "сестра"],
    ["children", "дети"], ["colleague", "коллега"], ["neighbor", "сосед"], ["question", "вопрос"],
    ["answer", "ответ"], ["opinion", "мнение"], ["idea", "идея"], ["conversation", "разговор"]
  ],
  "Еда и кафе": [
    ["cafe", "кафе"], ["restaurant", "ресторан"], ["menu", "меню"], ["waiter", "официант"],
    ["order", "заказ / заказывать"], ["appetizer", "закуска"], ["main course", "основное блюдо"],
    ["dessert", "десерт"], ["beverage", "напиток"], ["tip", "чаевые"], ["check", "счёт (амер.)"],
    ["takeaway", "еда навынос"], ["breakfast", "завтрак"], ["lunch", "обед"], ["dinner", "ужин"],
    ["water", "вода"], ["coffee", "кофе"], ["tea", "чай"], ["juice", "сок"], ["milk", "молоко"],
    ["bread", "хлеб"], ["butter", "масло"], ["cheese", "сыр"], ["meat", "мясо"], ["chicken", "курица"],
    ["fish", "рыба"], ["rice", "рис"], ["soup", "суп"], ["salad", "салат"], ["apple", "яблоко"],
    ["sugar", "сахар"], ["salt", "соль"], ["delicious", "очень вкусный"]
  ],
  "Путешествия и отель": [
    ["airport", "аэропорт"], ["hotel", "отель / гостиница"], ["reception", "ресепшен (стойка регистрации)"],
    ["reservation", "бронирование"], ["to check in", "зарегистрироваться / заселиться"],
    ["to check out", "выселиться из отеля"], ["amenities", "удобства"], ["room service", "обслуживание в номере"],
    ["wake-up call", "звонок-будильник"], ["boarding pass", "посадочный талон"], ["gate", "выход на посадку"],
    ["baggage claim", "выдача багажа"], ["carry-on luggage", "ручная кладь"], ["suitcase", "чемодан"],
    ["customs", "таможня"], ["passport", "паспорт"], ["delay", "задержка рейса"], ["flight", "рейс / полёт"],
    ["ticket", "билет"], ["aisle seat", "место у прохода"], ["window seat", "место у окна"],
    ["train", "поезд"], ["station", "вокзал / станция"], ["journey", "путешествие"], ["tourist", "турист"]
  ],
  "Город и покупки": [
    ["city", "город"], ["street", "улица"], ["road", "дорога"], ["bridge", "мост"], ["park", "парк"],
    ["block", "квартал"], ["corner", "угол"], ["intersection", "перекрёсток"], ["traffic lights", "светофор"],
    ["crosswalk", "пешеходный переход"], ["landmark", "ориентир"], ["opposite", "напротив"],
    ["straight", "прямо"], ["shop", "магазин"], ["market", "рынок"], ["bank", "банк"],
    ["price", "цена"], ["discount", "скидка"], ["receipt", "кассовый чек"], ["fitting room", "примерочная"],
    ["cashier", "кассир"], ["refund", "возврат денег"], ["size", "размер"], ["cash", "наличные"],
    ["card", "банковская карта"], ["expensive", "дорогой"], ["cheap", "дешёвый"], ["clothes", "одежда"],
    ["jacket", "куртка"], ["shirt", "рубашка"], ["shoes", "обувь"]
  ],
  "Здоровье и работа": [
    ["hospital", "больница"], ["doctor", "врач"], ["nurse", "медсестра"], ["pharmacy", "аптека"],
    ["appointment", "приём у врача / встреча"], ["symptom", "симптом"], ["prescription", "рецепт врача"],
    ["medicine", "лекарство"], ["headache", "головная боль"], ["fever", "жар / температура"],
    ["cough", "кашель"], ["sore throat", "боль в горле"], ["health", "здоровье"], ["healthy", "здоровый"],
    ["job", "работа / должность"], ["career", "карьера"], ["interview", "собеседование"],
    ["resume", "резюме"], ["experience", "опыт работы"], ["skills", "навыки"], ["position", "должность"],
    ["applicant", "кандидат / соискатель"], ["qualification", "квалификация"], ["salary", "зарплата"],
    ["manager", "руководитель / менеджер"], ["engineer", "инженер"], ["programmer", "программист"], ["success", "успех"]
  ],
  "Глаголы и действия": [
    ["achieve", "достигать"], ["analyze", "анализировать"], ["Command", "командовать"],
    ["communicate", "общаться / передавать связь"], ["connect", "соединять / подключать"],
    ["Create", "создавать"], ["Decide", "решать"], ["Defend", "защищать / оборонять"],
    ["Develop", "разрабатывать / развивать"], ["Discover", "открывать / обнаруживать"],
    ["Educate", "обучать"], ["Establish", "устанавливать / учреждать"], ["Explain", "объяснять"],
    ["Graduate", "оканчивать учебное заведение"], ["Improve", "улучшать"], ["Maintain", "поддерживать / обслуживать"],
    ["Manage", "управлять"], ["Operate", "управлять (техникой) / действовать"], ["Organize", "организовывать"],
    ["Ordered", "приказывать / заказывать"], ["Participate", "участвовать"], ["Prepare", "готовить(ся)"],
    ["Protect", "защищать"], ["Provide", "обеспечивать / предоставлять"], ["Receive", "получать / принимать"],
    ["Report", "докладывать / сообщать"], ["Require", "требовать"], ["Solve", "решать (задачу)"],
    ["Support", "поддерживать"], ["Train", "тренировать(ся)"], ["Transmit", "передавать (сигнал)"]
  ],
  "Прилагательные и время": [
    ["accurate", "точный"], ["advanced", "передовой / продвинутый"], ["available", "доступный"],
    ["brave", "храбрый"], ["capable", "способный"], ["clear", "ясный / чёткий"],
    ["complex", "сложный / комплексный"], ["confident", "уверенный"], ["crucial", "ключевой / решающий"],
    ["different", "различный"], ["difficult", "трудный"], ["effective", "эффективный"],
    ["essential", "необходимый"], ["famous", "известный"], ["foreign", "иностранный"],
    ["important", "важный"], ["independent", "независимый"], ["modern", "современный"],
    ["necessary", "необходимый"], ["official", "официальный"], ["powerful", "мощный"],
    ["professional", "профессиональный"], ["reliable", "надёжный"], ["responsible", "ответственный"],
    ["secure", "безопасный / защищённый"], ["significant", "значительный"], ["successful", "успешный"],
    ["tactical", "тактический"], ["technical", "технический"], ["urgent", "срочный"],
    ["always", "всегда"], ["usually", "обычно"], ["often", "часто"], ["sometimes", "иногда"],
    ["rarely", "редко"], ["never", "никогда"], ["already", "уже"], ["recently", "недавно"],
    ["immediately", "немедленно"], ["simultaneously", "одновременно"]
  ]
};

const WORDS = [];
const DICTIONARY = {};

(function buildWordsDatabase() {
  const seen = new Set();
  for (const [cat, list] of Object.entries(RAW_CATEGORIZED_WORDS)) {
    for (const [rawEn, ru] of list) {
      const en = rawEn.charAt(0).toLowerCase() + rawEn.slice(1);
      const key = en.toLowerCase();
      DICTIONARY[key] = ru;
      if (!seen.has(key)) {
        seen.add(key);
        WORDS.push({
          en: rawEn,
          key,
          ru,
          cat,
          basic: cat === "Основы и общение" || cat === "Еда и кафе" || cat === "Город и покупки"
        });
      }
    }
  }
})();

// === 🔁 ТАБЛИЦА НЕПРАВИЛЬНЫХ ГЛАГОЛОВ (75 глаголов) ===
const IRREGULAR_VERBS = [
  { v1: "be", v2: "was / were", v3: "been", ru: "быть, находиться" },
  { v1: "become", v2: "became", v3: "become", ru: "становиться" },
  { v1: "begin", v2: "began", v3: "begun", ru: "начинать" },
  { v1: "break", v2: "broke", v3: "broken", ru: "ломать, нарушать" },
  { v1: "bring", v2: "brought", v3: "brought", ru: "приносить" },
  { v1: "broadcast", v2: "broadcast", v3: "broadcast", ru: "передавать по радио / вещать" },
  { v1: "build", v2: "built", v3: "built", ru: "строить" },
  { v1: "buy", v2: "bought", v3: "bought", ru: "покупать" },
  { v1: "catch", v2: "caught", v3: "caught", ru: "ловить, перехватывать" },
  { v1: "choose", v2: "chose", v3: "chosen", ru: "выбирать" },
  { v1: "come", v2: "came", v3: "come", ru: "приходить, прибывать" },
  { v1: "cost", v2: "cost", v3: "cost", ru: "стоить" },
  { v1: "cut", v2: "cut", v3: "cut", ru: "резать, прерывать" },
  { v1: "do", v2: "did", v3: "done", ru: "делать, выполнять" },
  { v1: "draw", v2: "drew", v3: "drawn", ru: "чертить, рисовать" },
  { v1: "drink", v2: "drank", v3: "drunk", ru: "пить" },
  { v1: "drive", v2: "drove", v3: "driven", ru: "водить (машину)" },
  { v1: "eat", v2: "ate", v3: "eaten", ru: "есть, питаться" },
  { v1: "fall", v2: "fell", v3: "fallen", ru: "падать" },
  { v1: "feel", v2: "felt", v3: "felt", ru: "чувствовать" },
  { v1: "fight", v2: "fought", v3: "fought", ru: "сражаться, бороться" },
  { v1: "find", v2: "found", v3: "found", ru: "находить, обнаруживать" },
  { v1: "fly", v2: "flew", v3: "flown", ru: "летать" },
  { v1: "forget", v2: "forgot", v3: "forgotten", ru: "забывать" },
  { v1: "get", v2: "got", v3: "got / gotten", ru: "получать, добираться" },
  { v1: "give", v2: "gave", v3: "given", ru: "давать, передавать" },
  { v1: "go", v2: "went", v3: "gone", ru: "идти, ехать" },
  { v1: "grow", v2: "grew", v3: "grown", ru: "расти, увеличиваться" },
  { v1: "have", v2: "had", v3: "had", ru: "иметь" },
  { v1: "hear", v2: "heard", v3: "heard", ru: "слышать" },
  { v1: "hide", v2: "hid", v3: "hidden", ru: "прятать, маскировать" },
  { v1: "hit", v2: "hit", v3: "hit", ru: "ударять, поражать цель" },
  { v1: "hold", v2: "held", v3: "held", ru: "держать, удерживать (позицию)" },
  { v1: "keep", v2: "kept", v3: "kept", ru: "хранить, поддерживать" },
  { v1: "know", v2: "knew", v3: "known", ru: "знать" },
  { v1: "lead", v2: "led", v3: "led", ru: "вести, командовать, руководить" },
  { v1: "learn", v2: "learned / learnt", v3: "learned / learnt", ru: "учить, изучать" },
  { v1: "leave", v2: "left", v3: "left", ru: "покидать, уезжать" },
  { v1: "let", v2: "let", v3: "let", ru: "позволять" },
  { v1: "lose", v2: "lost", v3: "lost", ru: "терять, проигрывать" },
  { v1: "make", v2: "made", v3: "made", ru: "делать, создавать" },
  { v1: "mean", v2: "meant", v3: "meant", ru: "означать, иметь в виду" },
  { v1: "meet", v2: "met", v3: "met", ru: "встречать" },
  { v1: "overcome", v2: "overcame", v3: "overcome", ru: "преодолевать" },
  { v1: "pay", v2: "paid", v3: "paid", ru: "платить" },
  { v1: "put", v2: "put", v3: "put", ru: "класть, размещать" },
  { v1: "read", v2: "read", v3: "read", ru: "читать" },
  { v1: "ride", v2: "rode", v3: "ridden", ru: "ехать верхом / на транспорте" },
  { v1: "ring", v2: "rang", v3: "rung", ru: "звонить" },
  { v1: "rise", v2: "rose", v3: "risen", ru: "подниматься, возрастать" },
  { v1: "run", v2: "ran", v3: "run", ru: "бежать, управлять" },
  { v1: "say", v2: "said", v3: "said", ru: "говорить, сказать" },
  { v1: "see", v2: "saw", v3: "seen", ru: "видеть" },
  { v1: "sell", v2: "sold", v3: "sold", ru: "продавать" },
  { v1: "send", v2: "sent", v3: "sent", ru: "отправлять, посылать (сигнал)" },
  { v1: "set", v2: "set", v3: "set", ru: "устанавливать, настраивать" },
  { v1: "shoot", v2: "shot", v3: "shot", ru: "стрелять" },
  { v1: "show", v2: "showed", v3: "shown", ru: "показывать" },
  { v1: "shut", v2: "shut", v3: "shut", ru: "закрывать" },
  { v1: "sing", v2: "sang", v3: "sung", ru: "петь" },
  { v1: "sit", v2: "sat", v3: "sat", ru: "сидеть" },
  { v1: "sleep", v2: "slept", v3: "slept", ru: "спать" },
  { v1: "speak", v2: "spoke", v3: "spoken", ru: "говорить, выступать" },
  { v1: "spend", v2: "spent", v3: "spent", ru: "тратить, проводить (время)" },
  { v1: "stand", v2: "stood", v3: "stood", ru: "стоять" },
  { v1: "strike", v2: "struck", v3: "struck", ru: "наносить удар" },
  { v1: "swim", v2: "swam", v3: "swum", ru: "плавать" },
  { v1: "take", v2: "took", v3: "taken", ru: "брать, занимать" },
  { v1: "teach", v2: "taught", v3: "taught", ru: "обучать, преподавать" },
  { v1: "tell", v2: "told", v3: "told", ru: "рассказывать, приказывать" },
  { v1: "think", v2: "thought", v3: "thought", ru: "думать, считать" },
  { v1: "understand", v2: "understood", v3: "understood", ru: "понимать" },
  { v1: "wear", v2: "wore", v3: "worn", ru: "носить (форму, одежду)" },
  { v1: "win", v2: "won", v3: "won", ru: "побеждать, выигрывать" },
  { v1: "write", v2: "wrote", v3: "written", ru: "писать" }
];

// === 🌿 КАТАЛОГ ИЗ 50 ПРАВИЛ ГРАММАТИКИ ===
const GRAMMAR_CATALOG = [
  // 1–12: Времена (Tenses)
  {
    id: "present-simple", cat: "Времена", title: "Present Simple", ru: "Настоящее простое",
    form: "V1 (he/she/it + V-s/es) · do/does not + V1 · Do/Does + S + V1?",
    summary: "Используется для регулярных действий, привычек, расписаний, воинских уставов и общеизвестных фактов.",
    points: ["Привычки и распорядок: 'Cadets wake up at 6 AM'", "Факты и законы природы: 'Radio waves travel at the speed of light'", "С he/she/it добавляется -s/-es: 'The officer commands a platoon'", "Маркеры: always, usually, often, every day, on Mondays"],
    good: "She works at the headquarters every day.", bad: "She work at the headquarters every day.",
    keys: ["present simple", "настоящее простое", "do does"]
  },
  {
    id: "present-continuous", cat: "Времена", title: "Present Continuous", ru: "Настоящее длительное",
    form: "am / is / are + V-ing",
    summary: "Действие происходит прямо сейчас, в момент речи, либо является временным процессом.",
    points: ["Прямо сейчас: 'The operator is transmitting a message now'", "Временная ситуация: 'They are training at the field camp this week'", "Глаголы состояния (know, understand, want, belong) обычно не используются в -ing", "Маркеры: now, right now, at the moment, currently"],
    good: "They are checking the radio equipment right now.", bad: "They checking the radio equipment right now.",
    keys: ["present continuous", "present progressive", "настоящее длительное"]
  },
  {
    id: "past-simple", cat: "Времена", title: "Past Simple", ru: "Прошедшее простое",
    form: "V2 (V-ed) · did not + V1 · Did + S + V1?",
    summary: "Завершённые действия в прошлом, произошедшие в известный момент времени (биографии, исторические даты).",
    points: ["Правильные глаголы + -ed: 'graduated, deployed, served'", "Неправильные глаголы — 2-я форма (V2): 'went, became, spoke'", "В вопросах и отрицаниях с Did глагол возвращается в V1", "Маркеры: yesterday, last year, in 1787, two days ago"],
    good: "He graduated from the military academy in 2022.", bad: "He did graduated from the military academy in 2022.",
    keys: ["past simple", "прошедшее простое", "did"]
  },
  {
    id: "past-continuous", cat: "Времена", title: "Past Continuous", ru: "Прошедшее длительное",
    form: "was / were + V-ing",
    summary: "Действие, которое длилось в определённый момент в прошлом или было прервано другим действием.",
    points: ["Процесс в точный момент прошлого: 'At 8 PM I was on duty'", "Фоновое действие, прерванное Past Simple: 'We were testing the antenna when the storm started'", "Два параллельных процесса с while"],
    good: "I was reading the report when the commander called.", bad: "I was read the report when the commander called.",
    keys: ["past continuous", "прошедшее длительное", "was were"]
  },
  {
    id: "future-simple", cat: "Времена", title: "Future Simple", ru: "Будущее простое",
    form: "will + V1 · will not (won't) + V1",
    summary: "Прогнозы, обещания, спонтанные решения и официальные события в будущем.",
    points: ["Спонтанное решение: 'I will check the connection right away'", "Обещание и присяга: 'I will faithfully execute the duties'", "Прогноз: 'Satellite communications will become even faster'"],
    good: "I will send the encrypted file in five minutes.", bad: "I will to send the encrypted file in five minutes.",
    keys: ["future simple", "будущее простое", "will"]
  },
  {
    id: "be-going-to", cat: "Времена", title: "Be going to", ru: "Планы и намерения",
    form: "am / is / are + going to + V1",
    summary: "Заранее запланированные действия в будущем или очевидный прогноз на основе фактов.",
    points: ["Заранее принятый план: 'He is going to enter the academy next autumn'", "Очевидный прогноз: 'Look at those clouds, it is going to rain'"],
    good: "We are going to upgrade the radar station.", bad: "We going to upgrade the radar station.",
    keys: ["going to", "планы", "намерения"]
  },
  {
    id: "present-perfect", cat: "Времена", title: "Present Perfect", ru: "Настоящее совершённое",
    form: "have / has + V3 (Past Participle)",
    summary: "Действие в прошлом, результат которого важен сейчас, либо жизненный опыт без указания точной даты.",
    points: ["Видимый результат сейчас: 'The unit has established radio contact'", "Опыт (ever/never): 'Have you ever visited Washington?'", "С незаконченным периодом (today, this week, since, for)", "Не используется с точным прошлым временем (yesterday, in 2019 — там Past Simple!)"],
    good: "I have already checked the frequency.", bad: "I have checked the frequency yesterday.",
    keys: ["present perfect", "настоящее совершенное", "have has", "разница между past simple и present perfect"]
  },
  {
    id: "present-perfect-continuous", cat: "Времена", title: "Present Perfect Continuous", ru: "Настоящее совершённое длительное",
    form: "have / has + been + V-ing",
    summary: "Действие началось в прошлом, длилось некоторое время и всё ещё продолжается сейчас.",
    points: ["Акцент на длительности с for и since: 'He has been serving in the Signal Corps for 5 years'", "Вопрос 'How long have you been waiting?'"],
    good: "They have been decoding the signal since morning.", bad: "They are decoding the signal since morning.",
    keys: ["present perfect continuous", "have been"]
  },
  {
    id: "past-perfect", cat: "Времена", title: "Past Perfect", ru: "Предпрошедшее время",
    form: "had + V3 (Past Participle)",
    summary: "Действие, которое завершилось ДО другого действия или момента в прошлом.",
    points: ["Предшествование в прошлом: 'By the time we arrived, the plane had already taken off'", "Маркеры: by the time, before, after, already"],
    good: "When I arrived at the station, the train had left.", bad: "When I arrived at the station, the train has left.",
    keys: ["past perfect", "прошедшее совершенное", "had"]
  },
  {
    id: "past-perfect-continuous", cat: "Времена", title: "Past Perfect Continuous", ru: "Прошедшее совершённое длительное",
    form: "had + been + V-ing",
    summary: "Длительное действие, которое продолжалось вплоть до определённого момента в прошлом.",
    points: ["Длительность перед прошлым событием: 'The cadets had been marching for three hours before they halted'"],
    good: "He had been working on the project for two months before the inspection.", bad: "He has been working on the project before the inspection.",
    keys: ["past perfect continuous", "had been"]
  },
  {
    id: "future-continuous", cat: "Времена", title: "Future Continuous", ru: "Будущее длительное",
    form: "will + be + V-ing",
    summary: "Действие, которое будет находиться в процессе выполнения в точный момент в будущем.",
    points: ["Точный момент завтра: 'At 10 AM tomorrow we will be conducting field exercises'"],
    good: "This time tomorrow I will be flying to London.", bad: "This time tomorrow I will fly to London.",
    keys: ["future continuous", "will be"]
  },
  {
    id: "future-perfect", cat: "Времена", title: "Future Perfect", ru: "Будущее совершённое",
    form: "will + have + V3",
    summary: "Действие, которое будет полностью завершено к определённому моменту в будущем.",
    points: ["С предлогом by (к какому-то времени): 'By 5 PM we will have restored the communication link'"],
    good: "By next June, the cadets will have graduated.", bad: "By next June, the cadets will graduate.",
    keys: ["future perfect", "will have"]
  },

  // 13–20: Артикли и существительные
  {
    id: "articles-a-an", cat: "Артикли и сущ.", title: "Indefinite Article (a / an)", ru: "Неопределённый артикль a / an",
    form: "a + согласный звук · an + гласный звук",
    summary: "Употребляется с исчисляемыми существительными в единственном числе при первом упоминании («один из многих»).",
    points: ["Выбор зависит от ЗВУКА, а не буквы: 'a university' [ju:], но 'an hour' (немая h)", "С профессиями и званиями: 'He is an officer', 'She is a radio engineer'"],
    good: "It took an hour to set up a tactical antenna.", bad: "It took a hour to set up an tactical antenna.",
    keys: ["a an", "indefinite article", "неопределенный артикль", "артикли", "articles"]
  },
  {
    id: "article-the", cat: "Артикли и сущ.", title: "Definite Article (the)", ru: "Определённый артикль the",
    form: "the + конкретный / уникальный объект",
    summary: "Указывает на конкретный предмет, знакомый собеседникам, уникальный объект или географические названия во мн. ч.",
    points: ["С уникальными объектами и институтами: 'the sun, the Constitution, the Pentagon, the Internet'", "С государствами, содержащими Republic, States, Kingdom: 'the USA, the UK'", "С реками, морями, океанами и горными цепями: 'the Mississippi, the Atlantic, the Rocky Mountains'"],
    good: "The USA borders the Pacific Ocean.", bad: "USA borders Pacific Ocean.",
    keys: ["the", "definite article", "определенный артикль"]
  },
  {
    id: "zero-article", cat: "Артикли и сущ.", title: "Zero Article (—)", ru: "Нулевой артикль",
    form: "Ø + неисчисляемые / мн. число обобщённо / имена собственные",
    summary: "Артикль не ставится перед неисчисляемыми и множественным числом в общем смысле, а также перед названиями отдельных стран, городов и озёр.",
    points: ["Обобщение: 'Discipline is essential in military service'", "Страны из одного слова и города: 'Canada, Mexico, Washington, Lake Superior'", "Приёмы пищи и учебные дисциплины: 'have breakfast, study mathematics'"],
    good: "Information security is vital for modern communications.", bad: "The information security is vital for the modern communications.",
    keys: ["zero article", "нулевой артикль", "без артикля"]
  },
  {
    id: "plural-nouns", cat: "Артикли и сущ.", title: "Plural of Nouns", ru: "Множественное число существительных",
    form: "N + -s / -es · исключения (men, children, aircraft)",
    summary: "Правила образования множественного числа и особые формы существительных.",
    points: ["После -s, -ss, -sh, -ch, -x, -o добавляется -es: 'branches, heroes, boxes'", "Согласная + y → -ies: 'academy → academies, army → armies, country → countries'", "Исключения: 'man → men, foot → feet, tooth → teeth, aircraft → aircraft'"],
    good: "Three military academies took part in the competition.", bad: "Three military academys took part in the competition.",
    keys: ["plural", "множественное число"]
  },
  {
    id: "countable-uncountable", cat: "Артикли и сущ.", title: "Countable & Uncountable", ru: "Исчисляемые и неисчисляемые",
    form: "many / few (исчисл.) · much / little (неисчисл.)",
    summary: "Слова information, equipment, advice, news, money, luggage в английском языке ВСЕГДА неисчисляемые (ед. число).",
    points: ["Нельзя сказать 'an information' или 'equipments' — только 'some information', 'a piece of advice', 'modern equipment'", "Глагол с news, information, equipment ставится в единственном числе (is/has)"],
    good: "All the radio equipment is ready for deployment.", bad: "All the radio equipments are ready for deployment.",
    keys: ["countable", "uncountable", "исчисляемые", "equipment", "information"]
  },
  {
    id: "some-any-no", cat: "Артикли и сущ.", title: "Some / Any / No", ru: "Местоимения some, any, no",
    form: "some (+) · any (? / -) · no (- с положительным глаголом)",
    summary: "Some используется в утверждениях и вежливых просьбах, any — в вопросах и отрицаниях.",
    points: ["Утверждение: 'We have some spare batteries'", "Вопрос и отрицание: 'Do you have any questions?' / 'There isn't any interference'", "Вежливое предложение или просьба в кафе: 'Would you like some coffee?' / 'Can I have some water?'"],
    good: "Would you like some sugar in your coffee?", bad: "Would you like any sugar in your coffee?",
    keys: ["some any", "some", "any"]
  },
  {
    id: "possessive-case", cat: "Артикли и сущ.", title: "Possessive Case ('s / of)", ru: "Притяжательный падеж",
    form: "singular + 's · plural -s' · of + неодуш.",
    summary: "Показывает принадлежность: 's для людей, стран и времени, предлог of — для неодушевлённых предметов.",
    points: ["Ед. число: 'the commander's order' (приказ командира)", "Мн. число на -s: 'the cadets' barracks' (казарма курсантов)", "Неодушевлённые: 'the roof of the building', 'the branches of government'"],
    good: "The officer's uniform must be neat.", bad: "The uniform of the officer's must be neat.",
    keys: ["possessive", "притяжательный"]
  },
  {
    id: "pronouns-reflexive", cat: "Артикли и сущ.", title: "Pronouns & Reflexives", ru: "Личные, притяжательные и возвратные местоимения",
    form: "my vs mine · myself / yourself / themselves",
    summary: "Различие между зависимой (my, our, their) и абсолютной (mine, ours, theirs) формами, а также возвратные местоимения (-self).",
    points: ["Перед существительным: 'This is my transceiver'", "Без существительного: 'This transceiver is mine'", "Возвратные: 'Introduce yourself professionally at a job interview'"],
    good: "Please introduce yourself to the interview panel.", bad: "Please introduce you to the interview panel.",
    keys: ["pronouns", "местоимения", "myself"]
  },

  // 21–28: Модальные и неличные формы глагола
  {
    id: "modal-can-could", cat: "Модальные и глаголы", title: "Can / Could / Be able to", ru: "Способность и вежливые просьбы",
    form: "can / could + V1 (без to)",
    summary: "Выражает физическую/умственную способность, возможность или вежливую просьбу.",
    points: ["Способность: 'This satellite can transmit data globally'", "Вежливая просьба: 'Could we have the bill, please?'", "В будущем времени используется 'will be able to + V1'"],
    good: "Could you repeat the coordinates, please?", bad: "Could you to repeat the coordinates, please?",
    keys: ["can could", "be able to", "модальные"]
  },
  {
    id: "modal-must-have-to", cat: "Модальные и глаголы", title: "Must vs Have to", ru: "Обязанность и запрет",
    form: "must + V1 · have/has to + V1 · mustn't (запрет!) vs don't have to (нет необходимости)",
    summary: "Must выражает строгий приказ, долг или уставное требование; have to — необходимость по внешним обстоятельствам.",
    points: ["Приказ / устав: 'Servicemen must obey lawful orders'", "Строгий запрет: 'You must not share classified passwords'", "Отсутствие необходимости: 'You don't have to pay in cash, cards are accepted'"],
    good: "Cadets must wear uniforms during classes.", bad: "Cadets must to wear uniforms during classes.",
    keys: ["must", "have to", "должен"]
  },
  {
    id: "modal-should-ought", cat: "Модальные и глаголы", title: "Should / Ought to / Had better", ru: "Совет и рекомендация",
    form: "should / ought to / had better + V1",
    summary: "Используется для советов, рекомендаций врача и правил безопасности.",
    points: ["Совет врача: 'You should take this medicine twice a day'", "Настоятельный совет в конкретной ситуации: 'You had better check your boarding pass now'"],
    good: "You should arrive at the airport two hours early.", bad: "You should to arrive at the airport two hours early.",
    keys: ["should", "ought to", "совет"]
  },
  {
    id: "modal-may-might", cat: "Модальные и глаголы", title: "May / Might", ru: "Вероятность и официальное разрешение",
    form: "may / might + V1",
    summary: "Выражает предположение («возможно») или официальное разрешение («разрешите»).",
    points: ["Официальное разрешение по уставу: 'May I come in, Comrade Colonel?'", "Вероятность: 'Strong solar activity may cause radio interference'"],
    good: "The flight may be delayed due to fog.", bad: "The flight may to be delayed due to fog.",
    keys: ["may might", "разрешение"]
  },
  {
    id: "modal-deduction", cat: "Модальные и глаголы", title: "Modals of Deduction", ru: "Модальные глаголы предположения",
    form: "must be (95% уверен) · might/could be (50%) · can't be (не может быть)",
    summary: "Позволяют выразить степень уверенности в настоящем или прошлом (must have + V3).",
    points: ["Уверенность: 'The signal is encrypted — it must be from the command post'", "Невозможность: 'That can't be the right gate, our flight is international'"],
    good: "He must have graduated from the academy with honours.", bad: "He must graduated from the academy with honours.",
    keys: ["must be", "can't be", "deduction"]
  },
  {
    id: "used-to-would", cat: "Модальные и глаголы", title: "Used to vs Be used to", ru: "Прошлые привычки vs Привычка к чему-то",
    form: "used to + V1 (раньше делал) · be/get used to + V-ing (привык к)",
    summary: "Used to + V1 описывает регулярные действия в прошлом; be used to + V-ing/Noun означает «быть привыкшим к чему-либо».",
    points: ["Раньше: 'Operators used to transmit messages using Morse code'", "Привык сейчас: 'Cadets quickly get used to waking up early'"],
    good: "He is used to working under pressure.", bad: "He is used to work under pressure.",
    keys: ["used to", "привык"]
  },
  {
    id: "gerund-vs-infinitive", cat: "Модальные и глаголы", title: "Gerund (V-ing) vs Infinitive (to V)", ru: "Герундий и инфинитив",
    form: "enjoy/avoid/finish + V-ing · want/decide/promise + to V1",
    summary: "Выбор между V-ing и to + V1 зависит от предыдущего глагола или предлога.",
    points: ["После ВСЕХ предлогов всегда идёт V-ing: 'responsible for maintaining', 'interested in learning'", "После enjoy, avoid, keep, suggest, practice — только V-ing", "После decide, expect, plan, promise, hope, offer — только to + V1"],
    good: "The Signal Corps is responsible for providing communications.", bad: "The Signal Corps is responsible for provide communications.",
    keys: ["gerund", "infinitive", "герундий", "инфинитив"]
  },
  {
    id: "participles", cat: "Модальные и глаголы", title: "Participle I (-ing) & II (V3)", ru: "Причастия настоящего и прошедшего времени",
    form: "V-ing (активное: transmitting) · V3 (пассивное: transmitted)",
    summary: "Причастие I (-ing) описывает предмет, совершающий действие; Причастие II (V3) — предмет, над которым действие совершено.",
    points: ["Активное: 'a transmitting antenna' (передающая антенна)", "Пассивное: 'an encrypted message' (зашифрованное сообщение)"],
    good: "We received an encrypted signal from the headquarters.", bad: "We received an encrypting signal from the headquarters.",
    keys: ["participle", "причастие"]
  },

  // 29–36: Условные предложения и Пассивный залог
  {
    id: "zero-conditional", cat: "Условные и пассив", title: "Zero Conditional", ru: "Условные предложения 0-го типа (законы и факты)",
    form: "If / When + Present Simple, Present Simple",
    summary: "Используется для научных фактов, инструкций и правил, которые всегда истинны (100%).",
    points: ["Физика и техника: 'If you heat water to 100°C, it boils'", "Инструкция: 'If the red indicator flashes, replace the battery'"],
    good: "If the President vetoes a bill, it returns to Congress.", bad: "If the President will veto a bill, it returns to Congress.",
    keys: ["zero conditional", "нулевой тип", "conditionals", "условные"]
  },
  {
    id: "first-conditional", cat: "Условные и пассив", title: "First Conditional", ru: "Условные предложения 1-го типа (реальное будущее)",
    form: "If + Present Simple, will + V1",
    summary: "Реальное условие в будущем. Важно: в части после IF никогда не ставится will!",
    points: ["После if / when / as soon as / unless используем Present Simple вместо Future", "Пример: 'If the weather improves, the plane will take off on time'"],
    good: "If it rains tomorrow, we will conduct the drill indoors.", bad: "If it will rain tomorrow, we will conduct the drill indoors.",
    keys: ["first conditional", "первый тип", "if it rains"]
  },
  {
    id: "second-conditional", cat: "Условные и пассив", title: "Second Conditional", ru: "Условные предложения 2-го типа (нереальное настоящее)",
    form: "If + Past Simple (were), would + V1",
    summary: "Воображаемая, маловероятная ситуация в настоящем или будущем, а также совет «На вашем месте...».",
    points: ["Для всех лиц с глаголом be в официальном стиле используется were: 'If I were you, I would apply to the academy'", "Пример: 'If we had a stronger antenna, we would receive the signal'"],
    good: "If I were you, I would book a hotel room in advance.", bad: "If I would be you, I would book a hotel room in advance.",
    keys: ["second conditional", "второй тип", "if i were"]
  },
  {
    id: "third-conditional", cat: "Условные и пассив", title: "Third Conditional", ru: "Условные предложения 3-го типа (нереальное прошлое)",
    form: "If + Past Perfect (had + V3), would have + V3",
    summary: "Сожаление или размышление о прошлом, которое уже нельзя изменить.",
    points: ["Обе части относятся к прошлому: 'If they had encrypted the channel, the enemy wouldn't have intercepted the data'"],
    good: "If I had left earlier, I would not have missed the flight.", bad: "If I would have left earlier, I had not missed the flight.",
    keys: ["third conditional", "третий тип", "would have"]
  },
  {
    id: "wish-if-only", cat: "Условные и пассив", title: "I wish / If only", ru: "Выражение сожаления (I wish)",
    form: "I wish + Past Simple (о настоящем) · I wish + had V3 (о прошлом)",
    summary: "Используется для выражения сожаления о том, что ситуация сейчас или в прошлом сложилась иначе.",
    points: ["О настоящем: 'I wish I spoke English fluently'", "О прошлом: 'I wish I had studied the irregular verbs before the test'"],
    good: "I wish we had a faster satellite connection.", bad: "I wish we have a faster satellite connection.",
    keys: ["i wish", "if only"]
  },
  {
    id: "passive-simple", cat: "Условные и пассив", title: "Passive Voice (Simple Tenses)", ru: "Страдательный залог (Present / Past / Future)",
    form: "am/is/are + V3 · was/were + V3 · will be + V3",
    summary: "Используется в научных, технических и военных текстах, когда действие важнее исполнителя.",
    points: ["Present Passive: 'The President is elected for four years'", "Past Passive: 'The US Constitution was adopted in 1787'", "Future Passive: 'The new communication system will be tested tomorrow'", "Исполнитель вводится предлогом by, инструмент — предлогом with"],
    good: "The message was transmitted via satellite.", bad: "The message transmitted via satellite.",
    keys: ["passive voice", "пассивный залог", "страдательный залог"]
  },
  {
    id: "passive-continuous-perfect", cat: "Условные и пассив", title: "Passive Voice (Continuous & Perfect)", ru: "Пассив в длительных и совершённых временах",
    form: "am/is/are being + V3 · have/has been + V3 · Modal + be + V3",
    summary: "Показывает, что над объектом прямо сейчас совершают действие (being + V3) или уже совершили к настоящему моменту (been + V3).",
    points: ["Present Continuous Passive: 'The radar is being repaired right now'", "Present Perfect Passive: 'All cadets have been commissioned as lieutenants'", "Modal Passive: 'Classified data must be encrypted'"],
    good: "The network has already been secured.", bad: "The network has already secured.",
    keys: ["have been", "is being", "modal passive"]
  },
  {
    id: "causative-have-something-done", cat: "Условные и пассив", title: "Causative (Have something done)", ru: "Каузатив (услуга, выполненная другим лицом)",
    form: "have / get + Object + V3",
    summary: "Означает, что действие выполняется не самим человеком, а специалистом по его заказу/поручению.",
    points: ["В быту и на службе: 'I had my uniform dry-cleaned' (Мне почистили форму в химчистке)", "'We need to have the transmitter calibrated'"],
    good: "He had his passport renewed before the trip.", bad: "He had renewed his passport by himself.",
    keys: ["have something done", "causative"]
  },

  // 37–43: Предлоги, прилагательные и наречия
  {
    id: "prepositions-time", cat: "Предлоги и прил.", title: "Prepositions of Time (at / on / in)", ru: "Предлоги времени at, on, in",
    form: "AT + точный час · ON + день/дата · IN + месяц/год/век",
    summary: "Чёткое правило от меньшего к большему: AT — точка на часах, ON — один день календаря, IN — длительный период.",
    points: ["AT: at 7 AM, at noon, at night, at the moment", "ON: on Monday, on July 4th, on graduation day", "IN: in September, in 2026, in the morning, in the 21st century", "Без предлога перед next, last, this, every: 'next week, last Monday'"],
    good: "The morning inspection starts at 7 o'clock on Monday.", bad: "The morning inspection starts in 7 o'clock at Monday.",
    keys: ["prepositions of time", "предлоги времени", "at on in"]
  },
  {
    id: "prepositions-place", cat: "Предлоги и прил.", title: "Prepositions of Place (at / on / in)", ru: "Предлоги места at, on, in",
    form: "AT + точка/учреждение · ON + поверхность · IN + внутри/город/страна",
    summary: "Показывают расположение объекта в пространстве.",
    points: ["AT (точка, событие, пост): 'at the airport, at the reception desk, at the command post'", "ON (поверхность, этаж, транспорт): 'on the table, on the second floor, on a plane/bus'", "IN (внутри помещения, города, страны): 'in the barracks, in Washington, in the USA'"],
    good: "Please wait at the reception desk in the hotel lobby.", bad: "Please wait on the reception desk at the hotel lobby.",
    keys: ["prepositions of place", "предлоги места"]
  },
  {
    id: "prepositions-movement", cat: "Предлоги и прил.", title: "Prepositions of Movement & Direction", ru: "Предлоги движения и направления",
    form: "to (к/в) · into (внутрь) · across (через поверхность) · through (сквозь) · past (мимо)",
    summary: "Используются при объяснении маршрута в городе или передвижения подразделений.",
    points: ["Направление к цели: 'go to the station' (но 'go home' без to!)", "Через улицу/мост: 'walk across the street / bridge'", "Сквозь туннель/лес/таможню: 'pass through customs / through the park'", "Мимо ориентира: 'go past the bank and turn left'"],
    good: "Go straight through the park and walk across the bridge.", bad: "Go straight to the home.",
    keys: ["prepositions of movement", "предлоги направления", "across through"]
  },
  {
    id: "comparatives-superlatives", cat: "Предлоги и прил.", title: "Comparatives & Superlatives", ru: "Степени сравнения прилагательных",
    form: "короткие: -er / the -est · длинные: more / the most · исключения: good-better-best",
    summary: "Сравнительная степень (-er / more ... than) сравнивает два объекта; превосходная (the -est / the most) выделяет один из многих.",
    points: ["1 слог: 'fast → faster → the fastest', 'big → bigger → the biggest'", "2+ слога: 'reliable → more reliable → the most reliable'", "Исключения: 'good → better → the best', 'bad → worse → the worst', 'far → farther/further → the farthest/furthest'"],
    good: "Alaska is the largest state in the USA.", bad: "Alaska is the most large state in the USA.",
    keys: ["comparatives", "superlatives", "степени сравнения", "better best"]
  },
  {
    id: "as-as-comparison", cat: "Предлоги и прил.", title: "As ... as / The more ... the more", ru: "Сравнительные конструкции as...as",
    form: "as + Adj + as (такой же, как) · not so/as + Adj + as",
    summary: "Позволяет сравнивать равные характеристики или показывать пропорциональную зависимость.",
    points: ["Равенство: 'Fiber-optic communication is as reliable as satellite links'", "Пропорция: 'The higher the antenna, the stronger the signal'"],
    good: "The practical test is as important as the theoretical exam.", bad: "The practical test is as more important as the theoretical exam.",
    keys: ["as as", "the more"]
  },
  {
    id: "adjectives-vs-adverbs", cat: "Предлоги и прил.", title: "Adjectives vs Adverbs (-ly)", ru: "Прилагательные и наречия",
    form: "Adj (какой?) + Noun · Verb + Adverb -ly (как?) · fast/hard/well",
    summary: "Прилагательные описывают существительные, а наречия (обычно на -ly) описывают, КАК совершается действие.",
    points: ["Обычные наречия: 'clear → clearly, polite → politely, accurate → accurately'", "Исключения без -ly: 'good → well, fast → fast, hard → hard (усердно), late → late' (но hardly = едва!)"],
    good: "The operator transmitted the coordinates accurately and fast.", bad: "The operator transmitted the coordinates accurate and fastly.",
    keys: ["adverbs", "наречия", "good well"]
  },
  {
    id: "so-such-too-enough", cat: "Предлоги и прил.", title: "So / Such & Too / Enough", ru: "Усилители so, such, too, enough",
    form: "so + Adj · such + (a/an) + Adj + Noun · Adj + enough · enough + Noun",
    summary: "Правила порядка слов с усилительными частицами.",
    points: ["So без существительного: 'The signal was so weak'", "Such перед существительным: 'It was such a clear signal'", "Enough ставится ПОСЛЕ прилагательного ('strong enough'), но ПЕРЕД существительным ('enough bandwidth')"],
    good: "The cadet is experienced enough to lead the squad.", bad: "The cadet is enough experienced to lead the squad.",
    keys: ["so such", "too enough", "enough"]
  },

  // 44–50: Синтаксис, вопросы и косвенная речь
  {
    id: "word-order", cat: "Синтаксис и речь", title: "Word Order (SVOMPT)", ru: "Порядок слов в английском предложении",
    form: "Subject (Кто) + Verb (Что делает) + Object (Что) + Manner (Как) + Place (Где) + Time (Когда)",
    summary: "В английском предложении фиксированный порядок слов: подлежащее всегда стоит перед сказуемым, а место — перед временем.",
    points: ["Сначала ГДЕ (Place), затем КОГДА (Time): 'He arrived at the academy in September'", "Наречия частоты (always, usually, often, never) ставятся ПЕРЕД смысловым глаголом, но ПОСЛЕ глагола to be"],
    good: "The cadets always train at the gym in the morning.", bad: "Always train the cadets in the morning at the gym.",
    keys: ["word order", "порядок слов"]
  },
  {
    id: "question-types", cat: "Синтаксис и речь", title: "Questions & Question Tags", ru: "Типы вопросов и разделительные вопросы",
    form: "Aux + S + V? · Утверждение (+), хвостик (-)? · Отрицание (-), хвостик (+)?",
    summary: "В вопросах вспомогательный глагол выносится перед подлежащим. В разделительных вопросах (Small Talk) знак меняется на противоположный.",
    points: ["Специальный вопрос: 'Where does the Senate meet?'", "Question Tag (+ → -): 'Nice weather today, isn't it?'", "Question Tag (- → +): 'You haven't lost your boarding pass, have you?'"],
    good: "You are a cadet at the military academy, aren't you?", bad: "You are a cadet at the military academy, isn't it?",
    keys: ["questions", "question tags", "вопросы", "разделительный вопрос"]
  },
  {
    id: "there-is-are", cat: "Синтаксис и речь", title: "There is / There are", ru: "Оборот There is / There are",
    form: "There is + ед. ч. / неисчисл. · There are + мн. ч.",
    summary: "Сообщает о наличии или существовании чего-либо в определённом месте. Переводится с конца предложения (с обстоятельства места).",
    points: ["Ед. число: 'There is a command post in the sector'", "Мн. число: 'There are 50 states in the USA and 100 members in the Senate'"],
    good: "There are three branches of government in the USA.", bad: "There is three branches of government in the USA.",
    keys: ["there is", "there are"]
  },
  {
    id: "reported-speech-statements", cat: "Синтаксис и речь", title: "Reported Speech (Statements)", ru: "Косвенная речь (утверждения и согласование времён)",
    form: "Present → Past · Past / Perfect → Past Perfect · will → would · can → could",
    summary: "При передаче чужих слов в прошедшем времени (He said that...) время глагола сдвигается на шаг назад.",
    points: ["Present Simple → Past Simple: 'He said that the link was stable'", "will → would: 'She told me that she would check in at 3 PM'", "Слова времени: 'today → that day, tomorrow → the next day, yesterday → the day before'", "Say (кому — said to me) vs Tell (сразу кому — told me без частицы to)"],
    good: "The officer said that the unit had completed the mission.", bad: "The officer told to me that the unit has completed the mission.",
    keys: ["reported speech", "косвенная речь", "согласование времен"]
  },
  {
    id: "reported-questions-orders", cat: "Синтаксис и речь", title: "Reported Questions & Commands", ru: "Вопросы и приказы в косвенной речи",
    form: "asked + if/whether + ПРЯМОЙ порядок слов (S + V) · ordered/told + sb + (not) to V1",
    summary: "В косвенном вопросе исчезает вспомогательный глагол do/did и восстанавливается прямой порядок слов (подлежащее + сказуемое). Приказы передаются через инфинитив с to.",
    points: ["Косвенный вопрос: 'He asked where the baggage claim was' (НЕ 'where was the baggage claim'!)", "Военный приказ: 'The commander ordered the squad to maintain radio silence'"],
    good: "The receptionist asked if I had a reservation.", bad: "The receptionist asked did I have a reservation.",
    keys: ["reported questions", "косвенные вопросы", "приказы"]
  },
  {
    id: "relative-clauses", cat: "Синтаксис и речь", title: "Relative Clauses (who / which / that / whose)", ru: "Определительные придаточные предложения",
    form: "who (люди) · which (предметы/понятия) · whose (чей) · where (место)",
    summary: "Связывают главное предложение с уточняющим определением (например, в словарных дефинициях).",
    points: ["О людях: 'A cadet is a student who trains at a military academy'", "О предметах и учреждениях: 'A transceiver is a device which transmits and receives signals'", "Принадлежность: 'An officer whose service record is exemplary receives a promotion'"],
    good: "The Constitution is the basic law which defines the structure of government.", bad: "The Constitution is the basic law who defines the structure of government.",
    keys: ["relative clauses", "who which that"]
  },
  {
    id: "linking-words", cat: "Синтаксис и речь", title: "Linking Words (although / despite / however)", ru: "Союзы и связующие слова для эссе и докладов",
    form: "although + S + V · despite / in spite of + Noun/V-ing · because + S + V vs because of + Noun",
    summary: "Позволяют логично строить устные доклады, биографии и ответы на собеседовании.",
    points: ["Уступка с предложением: 'Although the signal was weak, we decoded the message'", "Уступка с существительным: 'Despite the bad weather, the flight arrived on time'", "Причина: 'because it was raining' vs 'because of the rain'"],
    good: "Despite the heavy interference, radio contact was maintained.", bad: "Despite the interference was heavy, radio contact was maintained.",
    keys: ["linking words", "although", "despite", "however", "союзы"]
  }
];

// Обратная совместимость для глобального объекта GRAMMAR_RULES
const GRAMMAR_RULES = {};
GRAMMAR_CATALOG.forEach(r => {
  GRAMMAR_RULES[r.title] = {
    summary: r.summary,
    main_content: `${r.summary} Формула: ${r.form}`,
    key_points: r.points
  };
});

// === Утилиты ===
const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

let toastTimer = null;
function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}



// === Избранные слова (localStorage) ===
const FavStore = {
  KEY: 'linguaclip_favs',
  getSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(this.KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  },
  saveSet(set) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify([...set]));
    } catch (e) {}
  },
  has(wordKey) {
    return this.getSet().has(String(wordKey).toLowerCase());
  },
  toggle(wordKey) {
    const k = String(wordKey).toLowerCase();
    const set = this.getSet();
    let added = false;
    if (set.has(k)) {
      set.delete(k);
    } else {
      set.add(k);
      added = true;
    }
    this.saveSet(set);
    updateFavCounters();
    renderProgressSection();
    return added;
  }
};

function updateFavCounters() {
  const count = FavStore.getSet().size;
  const badge = $('dict-fav-count');
  if (badge) badge.textContent = count;
  paintWodFav();
}

// === 🌟 Слово дня ===
let currentWod = null;
function initWordOfDay() {
  const featured = [
    { en: "combat readiness", ru: "боевая готовность", cat: "Военное дело" },
    { en: "checks and balances", ru: "система сдержек и противовесов", cat: "Политика и США" },
    { en: "transceiver", ru: "приёмопередатчик (радиостанция)", cat: "Связь и ИТ" },
    { en: "resilience", ru: "стойкость / живучесть системы", cat: "Прилагательные и время" },
    { en: "to break the ice", ru: "разрядить обстановку / начать разговор", cat: "Основы и общение" },
    { en: "Oath of Allegiance", ru: "военная присяга", cat: "Военное дело" },
    { en: "encryption", ru: "шифрование / криптозащита", cat: "Связь и ИТ" },
    { en: "boarding pass", ru: "посадочный талон", cat: "Путешествия и отель" }
  ];
  const dayIndex = new Date().getDate() % featured.length;
  currentWod = featured[dayIndex];

  const wEl = $('wod-word');
  const tEl = $('wod-translation');
  const cEl = $('wod-cat');
  if (wEl) wEl.textContent = currentWod.en;
  if (tEl) tEl.textContent = currentWod.ru;
  if (cEl) cEl.textContent = currentWod.cat;

  paintWodFav();

  $('wod-fav')?.addEventListener('click', () => {
    if (!currentWod) return;
    const added = FavStore.toggle(currentWod.en);
    paintWodFav();
    showToast(added ? `⭐ «${currentWod.en}» добавлено в избранное` : `Удалено из избранного`);
  });

  $('wod-speak')?.addEventListener('click', () => {
    if (currentWod) speakText(currentWod.en);
  });
}

function paintWodFav() {
  const btn = $('wod-fav');
  if (!btn || !currentWod) return;
  const isFav = FavStore.has(currentWod.en);
  btn.classList.toggle('on', isFav);
  btn.textContent = isFav ? '★' : '☆';
  btn.setAttribute('aria-pressed', String(isFav));
}

// === 🍃 КОНСТРУКТОР УРОКА ===
let lastMaterial = null;

function setStatus(message) {
  const status = $('status');
  if (status) status.textContent = message;
}

function localAIGenerate(topic, contentType) {
  const data = KNOWLEDGE_BASE[topic];
  if (data) {
    return {
      topic,
      content_type: contentType,
      title: topic,
      emoji: data.emoji || '🌿',
      testId: data.testId || 'vocab',
      summary: data.summary,
      main_content: data.main_content,
      key_points: data.key_points,
      vocabulary: data.vocabulary,
      media: data.media,
      mini_quiz: data.mini_quiz || []
    };
  }
  return {
    topic,
    content_type: contentType,
    title: `Learning: ${topic}`,
    emoji: '🌿',
    testId: 'vocab',
    summary: `Учебный модуль по теме "${topic}" с основной лексикой и тезисами.`,
    main_content: `Тема "${topic}" важна для практического владения английским языком.`,
    key_points: [`Изучите ключевую лексику по теме ${topic}`, `Отработайте произношение и контекст употребления`],
    vocabulary: [],
    media: null,
    mini_quiz: []
  };
}

function renderMaterial(data) {
  const out = $('text-output');
  const mediaOut = $('media-output');
  const extraOut = $('lesson-extra');
  if (!out) return;

  const formatLabels = {
    'video-audio': '🎬 ВИДЕО + АУДИО МОДУЛЬ',
    'text-photo': '📸 ТЕКСТ + ИЛЛЮСТРАЦИЯ',
    'audio-only': '🔊 АУДИО-УРОК',
    'description': '📖 УЧЕБНЫЙ РАЗБОР ТЕМЫ'
  };

  const vocabHtml = (data.vocabulary && data.vocabulary.length) ? `
    <div class="material-section">
      <h4>📚 Vocabulary (Лексика урока — нажми 🔊 или ⭐)</h4>
      <div class="vocab-grid">
        ${data.vocabulary.map(v => {
          const isFav = FavStore.has(v.word);
          return `
            <div class="vocab-item">
              <div>
                <span class="vocab-term">${escapeHtml(v.word)}</span>
                ${v.ru ? `<span class="vocab-ru">— ${escapeHtml(v.ru)}</span>` : ''}
              </div>
              <div class="vocab-def">${escapeHtml(v.definition || '')}</div>
              <div class="vocab-actions">
                <button type="button" class="dict-star ${isFav ? 'on' : ''}" data-fav-word="${escapeHtml(v.word)}" data-fav-ru="${escapeHtml(v.ru || v.definition || '')}" title="В избранное">${isFav ? '★' : '☆'}</button>
                <button type="button" class="dict-speak" data-speak-word="${escapeHtml(v.word)}" title="Произнести">🔊</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  out.innerHTML = `
    <div class="material-block">
      <div class="material-header">
        <span class="material-type">${formatLabels[data.content_type] || '📖 УРОК'}</span>
        <h3 class="material-title">${escapeHtml(data.emoji || '🌿')} ${escapeHtml(data.title || data.topic)}</h3>
      </div>
      <p class="material-summary">${escapeHtml(data.summary || '')}</p>
      <div class="material-section">
        <h4>📘 Main Content (Основной текст)</h4>
        <p>${escapeHtml(data.main_content || '')}</p>
      </div>
      <div class="material-section">
        <h4>🔑 Key Points (Ключевые тезисы)</h4>
        <ul>${(data.key_points || []).map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      </div>
      ${vocabHtml}
    </div>
  `;

  // Навешиваем обработчики на кнопки словаря внутри урока
  out.querySelectorAll('[data-speak-word]').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.getAttribute('data-speak-word')));
  });
  out.querySelectorAll('[data-fav-word]').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = btn.getAttribute('data-fav-word');
      const ru = btn.getAttribute('data-fav-ru');
      if (w && ru && !DICTIONARY[w.toLowerCase()]) {
        DICTIONARY[w.toLowerCase()] = ru;
        WORDS.push({ en: w, key: w.toLowerCase(), ru, cat: 'Из урока', basic: false });
      }
      const added = FavStore.toggle(w);
      btn.classList.toggle('on', added);
      btn.textContent = added ? '★' : '☆';
      showToast(added ? `⭐ «${w}» добавлено в избранное` : `Удалено из избранного`);
    });
  });

  // Медиа-блок
  if (mediaOut) {
    mediaOut.innerHTML = '';
    mediaOut.classList.add('hidden');
    const media = data.media;
    const type = data.content_type;

    if (type !== 'description' && media) {
      if (type === 'video-audio') {
        mediaOut.innerHTML = `
          <div class="media-block">
            <h4>🎬 Видео и аудио-практика</h4>
            <div class="video-wrapper">
              <video controls preload="metadata" poster="${escapeHtml(media.poster || media.image)}">
                <source src="${escapeHtml(media.video)}" type="video/mp4">
              </video>
            </div>
            <div class="audio-card">
              <div class="audio-card-header">
                <span class="audio-icon">🎧</span>
                <div>
                  <div class="audio-title">Аудио-тренажёр произношения</div>
                  <div class="audio-subtitle">Прослушайте опорный текст урока (${SpeechSettings.lang}, ${SpeechSettings.rate}×)</div>
                </div>
              </div>
              <button type="button" class="audio-play-btn" id="play-topic-audio-btn">
                <span class="play-icon">▶</span>
                <span>Воспроизвести аудио-модуль</span>
              </button>
              <div class="audio-text-preview">
                <p>${escapeHtml(media.audioText || '')}</p>
              </div>
            </div>
          </div>
        `;
        mediaOut.classList.remove('hidden');
      } else if (type === 'text-photo') {
        mediaOut.innerHTML = `
          <div class="media-block">
            <h4>📸 Визуальная карточка темы</h4>
            <div class="image-wrapper">
              <img src="${escapeHtml(media.image)}" alt="${escapeHtml(data.topic)}" class="media-image" loading="lazy">
              <div class="image-caption">📷 ${escapeHtml(data.topic)}</div>
            </div>
          </div>
        `;
        mediaOut.classList.remove('hidden');
      } else if (type === 'audio-only') {
        mediaOut.innerHTML = `
          <div class="media-block">
            <h4>🔊 Аудио-модуль для аудирования</h4>
            <div class="audio-card audio-card-full">
              <div class="audio-card-header">
                <span class="audio-icon-big">🎙️</span>
                <div>
                  <div class="audio-title">${escapeHtml(data.topic)}</div>
                  <div class="audio-subtitle">Слушайте и повторяйте вслух за диктором</div>
                </div>
              </div>
              <div class="audio-text-preview">
                <p>${escapeHtml(media.audioText || data.main_content)}</p>
              </div>
              <button type="button" class="audio-play-btn audio-play-btn-large" id="play-topic-audio-btn">
                <span class="play-icon">▶</span>
                <span>Воспроизвести аудио</span>
              </button>
            </div>
          </div>
        `;
        mediaOut.classList.remove('hidden');
      }

      const audioBtn = $('play-topic-audio-btn');
      if (audioBtn) {
        audioBtn.addEventListener('click', () => {
          speakText(media.audioText || data.main_content);
          setStatus(`🔊 Озвучивается аудио-модуль (${SpeechSettings.lang}, скорость ${SpeechSettings.rate}×)...`);
        });
      }
    }
  }

  // Мини-проверка и панель перехода к тренажёру/тесту
  if (extraOut) {
    const miniQuizHtml = (data.mini_quiz && data.mini_quiz.length) ? `
      <div class="mini-quiz">
        <h4>⚡ Быстрая самопроверка по уроку</h4>
        <div class="mini-q-list">
          ${data.mini_quiz.map((mq, qIdx) => `
            <div class="mini-q-card" data-mq-idx="${qIdx}">
              <div class="mini-q-title">${qIdx + 1}. ${escapeHtml(mq.q)}</div>
              <div class="mini-opts">
                ${mq.options.map((opt, oIdx) => `
                  <button type="button" class="mini-opt" data-opt-idx="${oIdx}" data-correct="${oIdx === mq.correct ? '1' : '0'}">${escapeHtml(opt)}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    extraOut.innerHTML = `
      ${miniQuizHtml}
      <div class="lesson-cta-bar">
        <span>🎯 Закрепи лексику урока во флеш-карточках:</span>
        <div class="lesson-cta-btns">
          <button type="button" class="btn btn-secondary" id="train-lesson-words-btn">🃏 Учить слова урока в тренажёре</button>
        </div>
      </div>
    `;

    extraOut.querySelectorAll('.mini-q-card').forEach(card => {
      const buttons = card.querySelectorAll('.mini-opt');
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const isCorrect = btn.getAttribute('data-correct') === '1';
          buttons.forEach(b => {
            b.classList.remove('correct', 'wrong');
            if (b.getAttribute('data-correct') === '1') b.classList.add('correct');
          });
          if (!isCorrect) {
            btn.classList.add('wrong');
            showToast('Попробуй ещё раз — правильный ответ подсвечен зелёным 🌿');
          } else {
            showToast('✅ Верно! Отличное понимание текста!');
          }
        });
      });
    });

    $('train-lesson-words-btn')?.addEventListener('click', () => {
      const fcSource = $('fc-source');
      if (fcSource) {
        fcSource.value = 'lesson';
        startFlashcardRound();
      }
      $('trainer')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      showToast('🃏 Запущен раунд по словам текущего урока!');
    });
  }
}

function initGenerator() {
  const form = $('ai-form');
  const btn = $('generate-btn');
  const textBlock = $('text-block');

  // Настройки акцента и скорости озвучки
  document.querySelectorAll('#voice-accent button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#voice-accent button').forEach(x => {
        x.classList.remove('active');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('active');
      b.setAttribute('aria-pressed', 'true');
      SpeechSettings.lang = b.getAttribute('data-lang') || 'en-US';
      showToast(`Акцент озвучки: ${SpeechSettings.lang === 'en-GB' ? '🇬🇧 Британский (UK)' : '🇺🇸 Американский (US)'}`);
    });
  });

  document.querySelectorAll('#voice-rate button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#voice-rate button').forEach(x => {
        x.classList.remove('active');
        x.setAttribute('aria-pressed', 'false');
      });
      b.classList.add('active');
      b.setAttribute('aria-pressed', 'true');
      SpeechSettings.rate = parseFloat(b.getAttribute('data-rate') || '0.95');
      showToast(`Скорость речи: ${b.textContent}`);
    });
  });

  async function handleGenerate(e) {
    if (e) e.preventDefault();
    const topic = $('topic')?.value || 'Lesson I At the Military Academy';
    const contentType = $('content-type')?.value || 'video-audio';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Сборка урока...';
    }
    setStatus('🌿 Локальный ИИ формирует учебный модуль, словарь и мини-проверку...');

    await new Promise(r => setTimeout(r, 260));
    const material = localAIGenerate(topic, contentType);
    lastMaterial = material;
    renderMaterial(material);
    textBlock?.classList.remove('hidden');
    setStatus(`✅ Урок «${material.title}» готов! Изучи материал, послушай озвучку и проверь себя.`);
    if (btn) {
      btn.disabled = false;
      btn.textContent = '✨ Создать урок';
    }
  }

  form?.addEventListener('submit', handleGenerate);

  // Копирование, JSON и озвучка урока
  $('copy-material-btn')?.addEventListener('click', () => {
    if (!lastMaterial) return;
    const text = [
      `Verbena English — ${lastMaterial.title}`,
      lastMaterial.summary,
      '',
      'MAIN CONTENT:',
      lastMaterial.main_content,
      '',
      'KEY POINTS:',
      ...(lastMaterial.key_points || []).map((p, i) => `${i + 1}. ${p}`),
      '',
      'VOCABULARY:',
      ...(lastMaterial.vocabulary || []).map(v => `• ${v.word} (${v.ru || ''}) — ${v.definition}`)
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('📋 Текст урока скопирован в буфер обмена!'),
        () => showToast('Не удалось скопировать текст')
      );
    }
  });

  $('export-json-btn')?.addEventListener('click', () => {
    if (!lastMaterial) return;
    const blob = new Blob([JSON.stringify(lastMaterial, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `verbena-${(lastMaterial.topic || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 JSON-файл урока сохранён!');
  });

  $('speak-material-btn')?.addEventListener('click', () => {
    if (!lastMaterial) return;
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setStatus('🔇 Озвучка остановлена.');
      return;
    }
    const textToSpeak = [
      lastMaterial.title,
      lastMaterial.summary,
      lastMaterial.main_content,
      'Key points: ' + (lastMaterial.key_points || []).join('. ')
    ].filter(Boolean).join('. ');
    speakText(textToSpeak);
    setStatus(`🔊 Озвучивается полный текст урока (${SpeechSettings.lang}, ${SpeechSettings.rate}×). Нажмите «Озвучить урок» ещё раз, чтобы остановить.`);
  });

  // Автоматически генерируем первый урок при загрузке страницы
  handleGenerate(null);
}

// === 🃏 ТРЕНАЖЁР ФЛЕШ-КАРТОЧЕК ===
const FC_STATS_KEY = 'linguaclip_fc_stats';
let fcState = {
  dir: 'en-ru',
  deck: [],
  totalInitial: 0,
  learnedCount: 0,
  currentCard: null,
  flipped: false,
  seenOnce: new Set()
};

function getFcStats() {
  try {
    const s = JSON.parse(localStorage.getItem(FC_STATS_KEY) || '{}');
    return {
      sessions: Number(s.sessions) || 0,
      learned: Number(s.learned) || 0,
      reviewed: Number(s.reviewed) || 0
    };
  } catch (e) {
    return { sessions: 0, learned: 0, reviewed: 0 };
  }
}

function saveFcStats(stats) {
  try {
    localStorage.setItem(FC_STATS_KEY, JSON.stringify(stats));
  } catch (e) {}
  paintFcStats();
  renderProgressSection();
}

function paintFcStats() {
  const s = getFcStats();
  if ($('fc-stat-sessions')) $('fc-stat-sessions').textContent = s.sessions;
  if ($('fc-stat-learned')) $('fc-stat-learned').textContent = s.learned;
  if ($('fc-stat-reviewed')) $('fc-stat-reviewed').textContent = s.reviewed;
}

function getPoolForSource(source) {
  if (source === 'favs') {
    const favSet = FavStore.getSet();
    const list = WORDS.filter(w => favSet.has(w.key));
    if (list.length) return list;
    showToast('В «Избранном» пока нет слов — загружен базовый военный набор 🌿');
    return WORDS.filter(w => w.cat === 'Военное дело' || w.cat === 'Связь и ИТ');
  }
  if (source === 'lesson') {
    if (lastMaterial && lastMaterial.vocabulary && lastMaterial.vocabulary.length) {
      return lastMaterial.vocabulary.map(v => ({
        en: v.word,
        key: v.word.toLowerCase(),
        ru: v.ru || v.definition,
        cat: lastMaterial.title
      }));
    }
  }
  if (source === 'military') {
    return WORDS.filter(w => w.cat === 'Военное дело' || w.cat === 'Связь и ИТ');
  }
  if (source === 'politics') {
    return WORDS.filter(w => w.cat === 'Политика и США');
  }
  if (source === 'basics') {
    return WORDS.filter(w => w.basic);
  }
  return [...WORDS];
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startFlashcardRound() {
  const source = $('fc-source')?.value || 'military';
  const count = parseInt($('fc-count')?.value || '10', 10);
  const pool = shuffleArray(getPoolForSource(source));
  const selected = pool.slice(0, Math.min(count, pool.length));

  fcState.deck = selected;
  fcState.totalInitial = selected.length;
  fcState.learnedCount = 0;
  fcState.flipped = false;
  fcState.seenOnce = new Set();

  $('fc-summary')?.classList.add('hidden');
  $('fc-card')?.classList.remove('hidden', 'flipped');
  $('fc-repeat-btn').disabled = false;
  $('fc-know-btn').disabled = false;

  nextFlashcard();
}

function nextFlashcard() {
  const cardEl = $('fc-card');
  const barFill = $('fc-bar-fill');
  const progText = $('fc-progress-text');

  const pct = fcState.totalInitial ? Math.round((fcState.learnedCount / fcState.totalInitial) * 100) : 0;
  if (barFill) barFill.style.width = pct + '%';
  if (progText) progText.textContent = `${fcState.learnedCount} / ${fcState.totalInitial}`;

  if (fcState.deck.length === 0) {
    finishFlashcardRound();
    return;
  }

  fcState.currentCard = fcState.deck[0];
  fcState.flipped = false;
  cardEl?.classList.remove('flipped');

  const c = fcState.currentCard;
  const isEnRu = fcState.dir === 'en-ru';
  if ($('fc-front-cat')) $('fc-front-cat').textContent = c.cat || 'Словарь';
  if ($('fc-front-word')) $('fc-front-word').textContent = isEnRu ? c.en : c.ru;
  if ($('fc-back-small')) $('fc-back-small').textContent = isEnRu ? c.en : c.ru;
  if ($('fc-back-word')) $('fc-back-word').textContent = isEnRu ? c.ru : c.en;
}

function flipFlashcard() {
  if (!fcState.currentCard || !$('fc-summary')?.classList.contains('hidden')) return;
  fcState.flipped = !fcState.flipped;
  $('fc-card')?.classList.toggle('flipped', fcState.flipped);
}

function markFlashcard(known) {
  if (!fcState.currentCard || fcState.deck.length === 0) return;
  const current = fcState.deck.shift();
  const stats = getFcStats();
  stats.reviewed += 1;

  if (known) {
    fcState.learnedCount += 1;
    if (!fcState.seenOnce.has(current.key)) {
      stats.learned += 1;
    }
  } else {
    fcState.seenOnce.add(current.key);
    fcState.deck.push(current);
  }
  saveFcStats(stats);
  nextFlashcard();
}

function finishFlashcardRound() {
  const stats = getFcStats();
  stats.sessions += 1;
  saveFcStats(stats);

  $('fc-repeat-btn').disabled = true;
  $('fc-know-btn').disabled = true;
  const sum = $('fc-summary');
  if (sum) {
    sum.classList.remove('hidden');
    if ($('fc-summary-text')) {
      $('fc-summary-text').textContent = `Отличная работа! Ты разобрал все ${fcState.totalInitial} карточек раунда. Всего завершено раундов: ${stats.sessions}.`;
    }
  }
}

function initFlashcardTrainer() {
  paintFcStats();

  document.querySelectorAll('#fc-dir button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fc-dir button').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      fcState.dir = btn.getAttribute('data-dir') || 'en-ru';
      startFlashcardRound();
    });
  });

  $('fc-source')?.addEventListener('change', startFlashcardRound);
  $('fc-count')?.addEventListener('change', startFlashcardRound);
  $('fc-restart')?.addEventListener('click', startFlashcardRound);
  $('fc-again-btn')?.addEventListener('click', startFlashcardRound);

  $('fc-card')?.addEventListener('click', e => {
    if (e.target.closest('.fc-speak')) return;
    flipFlashcard();
  });

  $('fc-speak-front')?.addEventListener('click', e => {
    e.stopPropagation();
    if (fcState.currentCard) speakText(fcState.currentCard.en);
  });
  $('fc-speak-back')?.addEventListener('click', e => {
    e.stopPropagation();
    if (fcState.currentCard) speakText(fcState.currentCard.en);
  });

  $('fc-repeat-btn')?.addEventListener('click', () => markFlashcard(false));
  $('fc-know-btn')?.addEventListener('click', () => markFlashcard(true));

  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!$('modal-dict')?.classList.contains('hidden') || !$('modal-gpt')?.classList.contains('hidden')) return;

    const trainerRect = $('trainer')?.getBoundingClientRect();
    if (!trainerRect) return;
    const inView = trainerRect.top < window.innerHeight * 0.8 && trainerRect.bottom > 100;
    if (!inView) return;

    if (e.code === 'Space') {
      e.preventDefault();
      flipFlashcard();
    } else if (e.key === '1') {
      markFlashcard(false);
    } else if (e.key === '2') {
      markFlashcard(true);
    }
  });

  startFlashcardRound();
}

// === 📈 СЕКЦИЯ ПРОГРЕССА ===
const TEST_TITLES = {
  military_academy: '🎖️ Lesson I — At the Military Academy',
  military_biography: '📜 Lesson II — Biography of a Military Man',
  military_profession: '⚔️ Lesson III — Profession of a Military Man',
  usa_geography: '🗺️ Lesson IV — The USA: Geography & Economy',
  politics: '🏛️ Lesson V — Governmental Set-up',
  armed_forces: '🛡️ Lesson VI — The Armed Forces (US & UK)',
  signal_corps: '📡 Lesson VII — The Signal Corps',
  grammar: '📏 Grammar Quiz',
  vocab: '📚 Vocabulary Test'
};

function getQuizHistory() {
  try {
    const arr = JSON.parse(localStorage.getItem('linguaclip_history') || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function renderProgressSection() {
  const statsBox = $('progress-stats');
  const barsBox = $('progress-bars');
  const histBox = $('progress-history');
  if (!statsBox || !barsBox || !histBox) return;

  const history = getQuizHistory();
  const fcStats = getFcStats();
  const favCount = FavStore.getSet().size;

  const totalAttempts = history.length;
  const avgPct = totalAttempts
    ? Math.round(history.reduce((acc, h) => acc + (Number(h.percent) || 0), 0) / totalAttempts)
    : 0;
  const bestPct = totalAttempts
    ? Math.max(...history.map(h => Number(h.percent) || 0))
    : 0;

  statsBox.innerHTML = `
    <div class="stat-card"><div class="stat-icon">🧪</div><b>${totalAttempts}</b><span>тестов пройдено</span></div>
    <div class="stat-card"><div class="stat-icon">🎯</div><b>${avgPct}%</b><span>средняя точность</span></div>
    <div class="stat-card"><div class="stat-icon">🏆</div><b>${bestPct}%</b><span>лучший результат</span></div>
    <div class="stat-card"><div class="stat-icon">🃏</div><b>${fcStats.learned}</b><span>карточек выучено</span></div>
    <div class="stat-card"><div class="stat-icon">⭐</div><b>${favCount}</b><span>слов в избранном</span></div>
  `;

  // Лучшие результаты по каждому тесту
  const bestByTest = {};
  history.forEach(h => {
    if (!h || !h.testId) return;
    bestByTest[h.testId] = Math.max(bestByTest[h.testId] || 0, Number(h.percent) || 0);
  });

  const shownTests = ['military_academy', 'military_biography', 'military_profession', 'usa_geography', 'politics', 'armed_forces', 'signal_corps', 'grammar', 'vocab'];
  barsBox.innerHTML = shownTests.map(id => {
    const pct = bestByTest[id] || 0;
    const label = TEST_TITLES[id] || id;
    return `
      <div class="pb-row">
        <span class="pb-name" title="${escapeHtml(label)}">${escapeHtml(label)}</span>
        <div class="pb-track"><i style="width:${pct}%"></i></div>
        <b>${pct}%</b>
      </div>
    `;
  }).join('');

  // История попыток
  if (history.length === 0) {
    histBox.innerHTML = `<li class="hint">Пока нет пройденных тестов — открой меню 🧪 «Тесты» справа вверху и проверь знания! 🌿</li>`;
  } else {
    histBox.innerHTML = history.slice(0, 12).map(h => {
      const pct = Number(h.percent) || 0;
      const cls = pct >= 75 ? 'good' : (pct >= 50 ? 'mid' : 'bad');
      let dateStr = '';
      if (h.date) {
        try {
          const d = new Date(h.date);
          dateStr = d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }) + ' ' +
                    d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        } catch (e) {}
      }
      return `
        <li>
          <span class="ph-title">${escapeHtml(h.title || TEST_TITLES[h.testId] || h.testId)}</span>
          <span class="ph-score">${escapeHtml(h.correct)}/${escapeHtml(h.total)}</span>
          <span class="ph-pct ${cls}">${pct}%</span>
          <span class="ph-date">${escapeHtml(dateStr)}</span>
        </li>
      `;
    }).join('');
  }
}

function initProgressSection() {
  renderProgressSection();
  $('progress-clear')?.addEventListener('click', () => {
    try {
      localStorage.removeItem('linguaclip_history');
    } catch (e) {}
    renderProgressSection();
    showToast('🗑 История тестов очищена');
  });
}

// === 📚 МОДАЛЬНОЕ ОКНО СЛОВАРЯ ===
let dictState = {
  dir: 'en-ru',
  cat: 'Все',
  query: ''
};

function renderDictList() {
  const listEl = $('dict-list');
  const metaEl = $('dict-meta');
  if (!listEl) return;

  const q = dictState.query.trim().toLowerCase();
  const filtered = WORDS.filter(w => {
    if (dictState.cat !== 'Все' && w.cat !== dictState.cat) return false;
    if (!q) return true;
    if (dictState.dir === 'en-ru') {
      return w.en.toLowerCase().includes(q) || w.ru.toLowerCase().includes(q);
    } else {
      return w.ru.toLowerCase().includes(q) || w.en.toLowerCase().includes(q);
    }
  });

  if (metaEl) {
    metaEl.textContent = `Найдено слов: ${filtered.length} из ${WORDS.length} (${dictState.cat})`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="dict-empty">Ничего не найдено по запросу «${escapeHtml(dictState.query)}». Попробуйте другое слово.</div>`;
    return;
  }

  const favs = FavStore.getSet();
  listEl.innerHTML = filtered.slice(0, 120).map(w => {
    const isFav = favs.has(w.key);
    const primary = dictState.dir === 'en-ru' ? w.en : w.ru;
    const secondary = dictState.dir === 'en-ru' ? w.ru : w.en;
    return `
      <div class="dict-row">
        <div class="dict-row-main">
          <span class="dict-row-word">${escapeHtml(primary)}</span>
          <span class="dict-row-cat">${escapeHtml(w.cat)}</span>
        </div>
        <div class="dict-row-ru">${escapeHtml(secondary)}</div>
        <div class="dict-row-actions">
          <button type="button" class="dict-star ${isFav ? 'on' : ''}" data-wkey="${escapeHtml(w.key)}" aria-label="Избранное">${isFav ? '★' : '☆'}</button>
          <button type="button" class="dict-speak" data-wspeak="${escapeHtml(w.en)}" aria-label="Произнести">🔊</button>
        </div>
      </div>
    `;
  }).join('');

  bindDictRowEvents(listEl);
}

function renderFavList() {
  const favListEl = $('dict-fav-list');
  if (!favListEl) return;
  const favs = FavStore.getSet();
  const items = WORDS.filter(w => favs.has(w.key));

  if (items.length === 0) {
    favListEl.innerHTML = `<div class="dict-empty">В избранном пока пусто. Нажимай ☆ рядом со словами в словаре или в уроках!</div>`;
    return;
  }

  favListEl.innerHTML = items.map(w => `
    <div class="dict-row">
      <div class="dict-row-main">
        <span class="dict-row-word">${escapeHtml(w.en)}</span>
        <span class="dict-row-cat">${escapeHtml(w.cat)}</span>
      </div>
      <div class="dict-row-ru">${escapeHtml(w.ru)}</div>
      <div class="dict-row-actions">
        <button type="button" class="dict-star on" data-wkey="${escapeHtml(w.key)}" aria-label="Убрать из избранного">★</button>
        <button type="button" class="dict-speak" data-wspeak="${escapeHtml(w.en)}" aria-label="Произнести">🔊</button>
      </div>
    </div>
  `).join('');

  bindDictRowEvents(favListEl);
}

function bindDictRowEvents(container) {
  container.querySelectorAll('[data-wspeak]').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.getAttribute('data-wspeak')));
  });
  container.querySelectorAll('[data-wkey]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-wkey');
      const added = FavStore.toggle(k);
      btn.classList.toggle('on', added);
      btn.textContent = added ? '★' : '☆';
      renderFavList();
    });
  });
}

function renderIrregularVerbs(filterQuery = '') {
  const body = $('verb-body');
  const meta = $('verb-meta');
  if (!body) return;

  const q = filterQuery.trim().toLowerCase();
  const list = IRREGULAR_VERBS.filter(v =>
    !q ||
    v.v1.toLowerCase().includes(q) ||
    v.v2.toLowerCase().includes(q) ||
    v.v3.toLowerCase().includes(q) ||
    v.ru.toLowerCase().includes(q)
  );

  if (meta) meta.textContent = `Показано неправильных глаголов: ${list.length} из ${IRREGULAR_VERBS.length}`;

  body.innerHTML = list.map(v => `
    <tr>
      <td><b>${escapeHtml(v.v1)}</b></td>
      <td>${escapeHtml(v.v2)}</td>
      <td>${escapeHtml(v.v3)}</td>
      <td>${escapeHtml(v.ru)}</td>
      <td><button type="button" class="dict-speak" data-vspeak="${escapeHtml(v.v1)}, ${escapeHtml(v.v2.replace('/', ''))}, ${escapeHtml(v.v3.replace('/', ''))}">🔊</button></td>
    </tr>
  `).join('');

  body.querySelectorAll('[data-vspeak]').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.getAttribute('data-vspeak')));
  });
}

function initDictionaryModal() {
  if ($('dict-count')) $('dict-count').textContent = WORDS.length;
  updateFavCounters();

  // Категории словаря
  const catsBox = $('dict-cats');
  if (catsBox) {
    const categories = ['Все', ...Object.keys(RAW_CATEGORIZED_WORDS)];
    catsBox.innerHTML = categories.map((c, idx) =>
      `<button type="button" class="dict-chip ${idx === 0 ? 'active' : ''}" data-dcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join('');

    catsBox.querySelectorAll('.dict-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        catsBox.querySelectorAll('.dict-chip').forEach(x => x.classList.remove('active'));
        chip.classList.add('active');
        dictState.cat = chip.getAttribute('data-dcat') || 'Все';
        renderDictList();
      });
    });
  }

  // Вкладки словаря (Слова / Избранное / Неправильные глаголы)
  document.querySelectorAll('.dict-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.dict-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const target = tab.getAttribute('data-tab');
      $('dict-panel-words')?.classList.toggle('hidden', target !== 'words');
      $('dict-panel-favs')?.classList.toggle('hidden', target !== 'favs');
      $('dict-panel-verbs')?.classList.toggle('hidden', target !== 'verbs');
      if (target === 'favs') renderFavList();
    });
  });

  // Направление поиска EN->RU / RU->EN
  document.querySelectorAll('.dict-dir-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dict-dir-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      dictState.dir = btn.getAttribute('data-dir') || 'en-ru';
      renderDictList();
    });
  });

  const searchInput = $('dict-word');
  searchInput?.addEventListener('input', () => {
    dictState.query = searchInput.value;
    renderDictList();
  });

  $('dict-clear')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    dictState.query = '';
    renderDictList();
  });

  $('dict-random')?.addEventListener('click', () => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    if (randomWord && searchInput) {
      searchInput.value = randomWord.en;
      dictState.query = randomWord.en;
      dictState.cat = 'Все';
      document.querySelectorAll('#dict-cats .dict-chip').forEach((c, i) => c.classList.toggle('active', i === 0));
      renderDictList();
      speakText(randomWord.en);
    }
  });

  $('dict-train-favs')?.addEventListener('click', () => {
    $('modal-dict')?.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    const fcSource = $('fc-source');
    if (fcSource) {
      fcSource.value = 'favs';
      startFlashcardRound();
    }
    $('trainer')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  $('verb-search')?.addEventListener('input', e => {
    renderIrregularVerbs(e.target.value || '');
  });

  renderDictList();
  renderFavList();
  renderIrregularVerbs('');
}

// === 🌿 ПОМОЩНИК ПО ГРАММАТИКЕ И ИИ-ЧАТ ===
function formatRuleCardHtml(rule) {
  return `
    <div class="gr-answer">
      <div class="gr-title">${escapeHtml(rule.title)} <span>· ${escapeHtml(rule.ru)}</span></div>
      <div class="gr-form">${escapeHtml(rule.form)}</div>
      <p>${escapeHtml(rule.summary)}</p>
      <ul>${(rule.points || []).map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      <div class="gr-ex">
        <div class="good">✅ ${escapeHtml(rule.good)}</div>
        <div class="bad">❌ ${escapeHtml(rule.bad)}</div>
      </div>
    </div>
  `;
}

function assistantRespondHtml(question) {
  const q = question.toLowerCase().trim();

  // Сравнение Present Perfect и Past Simple
  if ((q.includes('present perfect') && q.includes('past simple')) || q.includes('отличается') || q.includes('разница')) {
    const pp = GRAMMAR_CATALOG.find(r => r.id === 'present-perfect');
    const ps = GRAMMAR_CATALOG.find(r => r.id === 'past-simple');
    if (pp && ps) {
      return `
        <div class="gr-answer">
          <div class="gr-title">Present Perfect vs Past Simple <span>· Главное отличие</span></div>
          <div class="gr-form">Past Simple (V2) = точный момент в прошлом · Present Perfect (have/has + V3) = связь с настоящим и результат</div>
          <ul>
            <li><b>Past Simple</b> отвечает на вопрос «КОГДА в прошлом?» (yesterday, in 2022, two hours ago).</li>
            <li><b>Present Perfect</b> отвечает на вопрос «ЧТО УЖЕ СДЕЛАНО к настоящему моменту?» (already, just, ever, never).</li>
          </ul>
          <div class="gr-ex">
            <div class="good">✅ Past Simple: He graduated from the military academy in 2023. (известна дата)</div>
            <div class="good">✅ Present Perfect: He has already graduated and is now an officer. (важен результат сейчас)</div>
          </div>
        </div>
      `;
    }
  }

  // Поиск по 50 правилам грамматики
  for (const rule of GRAMMAR_CATALOG) {
    if (
      q.includes(rule.title.toLowerCase()) ||
      q.includes(rule.ru.toLowerCase()) ||
      (rule.keys && rule.keys.some(k => q.includes(k)))
    ) {
      return formatRuleCardHtml(rule);
    }
  }

  // Перевод слова через чат
  if (q.includes('перевод') || q.includes('translate') || q.includes('как будет')) {
    const clean = q.replace(/перевод|translate|как будет|по-английски|по английски|на русском|слово/gi, '').trim();
    if (clean) {
      const found = WORDS.find(w => w.key === clean || w.ru.toLowerCase() === clean || w.key.includes(clean) || w.ru.toLowerCase().includes(clean));
      if (found) {
        return `<div class="gr-answer"><div class="gr-title">📚 Перевод из словаря</div><div class="gr-form">${escapeHtml(found.en)} — ${escapeHtml(found.ru)} (${escapeHtml(found.cat)})</div></div>`;
      }
    }
  }

  // Вопросы по спецкурсу (Signal Corps, Military Academy, Armed Forces, USA)
  if (q.includes('signal') || q.includes('связ')) {
    return `<div class="gr-answer"><div class="gr-title">📡 The Signal Corps (Войска связи)</div><p>The Signal Corps develops and operates military communications, radio transceivers, satellite links (SATCOM), encryption, and cyber defense. In the UK it is called the Royal Corps of Signals ('Certa Cito').</p></div>`;
  }
  if (q.includes('academy') || q.includes('академ') || q.includes('cadet') || q.includes('курсант')) {
    return `<div class="gr-answer"><div class="gr-title">🎖️ Military Academy</div><p>A military academy prepares cadets for service in the officer corps. Upon graduation, cadets take the Oath of Allegiance and are commissioned as Second Lieutenants.</p></div>`;
  }
  if (q.includes('president') || q.includes('congress') || q.includes('senate') || q.includes('конституц')) {
    return `<div class="gr-answer"><div class="gr-title">🏛️ Political Set-up of the USA</div><p>The US government is divided into three branches under the Constitution: Legislative (Congress: 100 Senators + 435 Representatives), Executive (President, elected for 4 years), and Judicial (Supreme Court).</p></div>`;
  }

  // Прямой поиск слова в словаре
  const wordMatch = WORDS.find(w => w.key === q || w.ru.toLowerCase() === q);
  if (wordMatch) {
    return `<div class="gr-answer"><div class="gr-title">📖 Слово из словаря</div><div class="gr-form">${escapeHtml(wordMatch.en)} = ${escapeHtml(wordMatch.ru)} (${escapeHtml(wordMatch.cat)})</div></div>`;
  }

  return `<div class="gr-answer"><div class="gr-title">🌿 Подсказка мятного помощника</div><p>Выбери любое из <b>50 правил грамматики</b> кнопками выше или напиши, например: <i>«Present Perfect»</i>, <i>«Passive Voice»</i>, <i>«артикли»</i>, <i>«Conditionals»</i>, <i>«перевод transceiver»</i> или <i>«Signal Corps»</i>.</p></div>`;
}

function initGrammarModal() {
  if ($('gr-count')) $('gr-count').textContent = GRAMMAR_CATALOG.length;

  const catsBox = $('gr-cats');
  const listBox = $('gr-list');
  const chatBox = $('gpt-chat');
  const inputEl = $('gpt-input');
  let activeCat = 'Все';

  const categories = ['Все', ...new Set(GRAMMAR_CATALOG.map(r => r.cat))];

  function renderRuleChips() {
    if (!listBox) return;
    const rules = GRAMMAR_CATALOG.filter(r => activeCat === 'Все' || r.cat === activeCat);
    listBox.innerHTML = rules.map(r =>
      `<button type="button" class="gr-chip" data-rule-id="${escapeHtml(r.id)}" title="${escapeHtml(r.ru)}">${escapeHtml(r.title)}</button>`
    ).join('');

    listBox.querySelectorAll('.gr-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const rule = GRAMMAR_CATALOG.find(r => r.id === chip.getAttribute('data-rule-id'));
        if (!rule || !chatBox) return;
        appendChatMsg( `${rule.title} (${rule.ru})`, true);
        appendChatHtml(formatRuleCardHtml(rule));
      });
    });
  }

  if (catsBox) {
    catsBox.innerHTML = categories.map((c, i) =>
      `<button type="button" class="gr-cat ${i === 0 ? 'active' : ''}" data-gcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
    ).join('');

    catsBox.querySelectorAll('.gr-cat').forEach(btn => {
      btn.addEventListener('click', () => {
        catsBox.querySelectorAll('.gr-cat').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-gcat') || 'Все';
        renderRuleChips();
      });
    });
  }

  function appendChatMsg(text, isUser) {
    if (!chatBox) return;
    const div = document.createElement('div');
    div.className = 'lc-gpt-msg ' + (isUser ? 'user' : 'assistant');
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function appendChatHtml(html) {
    if (!chatBox) return;
    const div = document.createElement('div');
    div.className = 'lc-gpt-msg assistant';
    div.innerHTML = html;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function handleSend() {
    if (!inputEl) return;
    const val = inputEl.value.trim();
    if (!val) return;
    appendChatMsg(val, true);
    inputEl.value = '';
    setTimeout(() => {
      appendChatHtml(assistantRespondHtml(val));
    }, 180);
  }

  $('gpt-send')?.addEventListener('click', handleSend);
  inputEl?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  });
  $('gpt-clear')?.addEventListener('click', () => {
    if (chatBox) {
      chatBox.innerHTML = `<div class="lc-gpt-msg assistant">Чат очищен 🌿 Выбери любое из 50 правил выше или задай свой вопрос по грамматике и лексике!</div>`;
    }
  });

  renderRuleChips();
}

// === Управление модальными окнами и навигацией ===
function initModalsAndNav() {
  const dictModal = $('modal-dict');
  const gptModal = $('modal-gpt');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
  }
  function closeModals() {
    dictModal?.classList.add('hidden');
    gptModal?.classList.add('hidden');
    document.body.classList.remove('no-scroll');
  }

  $('btn-dict')?.addEventListener('click', () => {
    renderDictList();
    renderFavList();
    openModal(dictModal);
  });
  $('btn-gpt')?.addEventListener('click', () => openModal(gptModal));

  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeModals);
  });

  // Выпадающее меню тестов
  const toggle = $('test-menu-toggle');
  const dropdown = $('test-menu-dropdown');
  const closeBtn = $('test-menu-close');

  function openTestMenu() {
    if (!dropdown || !toggle) return;
    dropdown.hidden = false;
    requestAnimationFrame(() => dropdown.classList.add('open'));
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
  }
  function closeTestMenu() {
    if (!dropdown || !toggle) return;
    dropdown.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    setTimeout(() => { dropdown.hidden = true; }, 240);
  }

  toggle?.addEventListener('click', e => {
    e.stopPropagation();
    dropdown?.classList.contains('open') ? closeTestMenu() : openTestMenu();
  });
  closeBtn?.addEventListener('click', e => {
    e.stopPropagation();
    closeTestMenu();
  });
  document.addEventListener('click', e => {
    if (dropdown && !dropdown.hidden && !dropdown.contains(e.target) && !toggle?.contains(e.target)) {
      closeTestMenu();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModals();
      closeTestMenu();
    }
  });
}

// === Анимации появления (.reveal), скролл-бар, параллакс и частицы ===
function initVisualEffects() {
  // 1. Появление секций .reveal и шагов инструкции .instructions li
  const revealEls = document.querySelectorAll('.reveal');
  const stepEls = document.querySelectorAll('.instructions ol li');

  if ('IntersectionObserver' in window && !reducedMotion) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => revObs.observe(el));

    const stepObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          stepObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    stepEls.forEach(el => stepObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
    stepEls.forEach(el => el.classList.add('visible'));
  }

  // 2. Скролл-бар страницы, подсветка разделов в шапке и параллакс блобов
  const topbar = $('topbar');
  const pageProgress = $('page-progress');
  const blobs = document.querySelectorAll('.blob-wrap');
  const spyLinks = document.querySelectorAll('.top-links a[data-spy]');
  const spySections = Array.from(spyLinks).map(a => $(a.getAttribute('data-spy'))).filter(Boolean);

  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY || 0;
    topbar?.classList.toggle('scrolled', y > 12);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (pageProgress && docH > 0) {
      pageProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
    }

    if (!reducedMotion) {
      blobs.forEach(b => {
        const factor = parseFloat(b.getAttribute('data-parallax') || '0');
        b.style.setProperty('--py', (y * factor).toFixed(1) + 'px');
      });
    }

    let currentId = '';
    for (const sec of spySections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 160) currentId = sec.id;
    }
    spyLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-spy') === currentId);
    });
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  // 3. Фоновые мятно-лаймовые частицы на Canvas
  const canvas = $('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const colors = ['rgba(168,213,186,', 'rgba(197,224,99,', 'rgba(212,232,154,', 'rgba(123,196,127,'];
    let W = 0, H = 0, bubbles = [], raf = null, running = false;

    const spawn = anywhere => {
      const x = Math.random() * W;
      return {
        baseX: x,
        x,
        y: anywhere ? Math.random() * H : H + 12,
        r: 1.2 + Math.random() * 3.2,
        vy: 0.18 + Math.random() * 0.42,
        wobble: Math.random() * 6.28,
        ws: 0.008 + Math.random() * 0.02,
        amp: 6 + Math.random() * 11,
        color: colors[(Math.random() * colors.length) | 0],
        alpha: 0.22 + Math.random() * 0.42
      };
    };

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      bubbles = Array.from({ length: 48 }, () => spawn(true));
      if (reducedMotion) drawStatic();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, W, H);
      for (const b of bubbles) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color + b.alpha + ')';
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y -= b.vy;
        b.wobble += b.ws;
        b.x = b.baseX + Math.sin(b.wobble) * b.amp;
        if (b.y < -12) bubbles[i] = spawn(false);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color + b.alpha + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reducedMotion) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }
}

// === Инициализация всего приложения ===
document.addEventListener('DOMContentLoaded', () => {
  initVisualEffects();
  initModalsAndNav();
  initWordOfDay();
  initDictionaryModal();
  initGrammarModal();
  initGenerator();
  initFlashcardTrainer();
  initProgressSection();
});
