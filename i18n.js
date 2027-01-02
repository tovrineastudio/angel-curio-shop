'use strict';
/* Bilingual (Japanese / English) localization core for The Angel's Curio Cabinet (天使の珍品商).
 * Shared by both the outer shell (index.html) and inner game frame (desktop-game.html).
 * Stores language choice in localStorage ('angel-curio-shop-lang-v1') without modifying game save keys.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.I18N = api;
})(typeof window !== 'undefined' ? window : globalThis, (win) => {
  const LANG_KEY = 'angel-curio-shop-lang-v1';
  const listeners = new Set();

  function normalizeLang(val) {
    if (val === 'en' || val === 'es' || val === 'pt-BR' || val === 'zh-TW' || val === 'ko-KR') return val;
    if (typeof val === 'string' && /^pt(-br)?$/i.test(val.trim())) return 'pt-BR';
    if (typeof val === 'string' && /^zh(-(tw|hant|hk|mo))?$/i.test(val.trim())) return 'zh-TW';
    if (typeof val === 'string' && /^ko(-kr)?$/i.test(val.trim())) return 'ko-KR';
    return 'ja';
  }

  function isSupportedLang(val) {
    return val === 'ja' || val === 'en' || val === 'es' || val === 'pt-BR' || val === 'zh-TW' || val === 'ko-KR';
  }

  function readStoredLang() {
    try {
      const q = new URLSearchParams(win.location?.search || '').get('lang');
      if (q && (isSupportedLang(q) || /^pt(-br)?$/i.test(q) || /^zh(-(tw|hant|hk|mo))?$/i.test(q) || /^ko(-kr)?$/i.test(q))) return normalizeLang(q);
    } catch {}
    try {
      const stored = win.localStorage?.getItem(LANG_KEY);
      if (stored && (isSupportedLang(stored) || /^pt(-br)?$/i.test(stored) || /^zh(-(tw|hant|hk|mo))?$/i.test(stored) || /^ko(-kr)?$/i.test(stored))) return normalizeLang(stored);
    } catch {}
    return 'ja';
  }

  let currentLang = readStoredLang();

  function applyDocumentLang(lang) {
    try {
      const doc = win.document;
      if (!doc || !doc.documentElement) return;
      doc.documentElement.lang = lang;
      doc.documentElement.dataset.lang = lang;
    } catch {}
  }

  function getLang() {
    return currentLang;
  }

  function isEn() {
    return currentLang === 'en';
  }

  function isEs() {
    return currentLang === 'es';
  }

  function isPtBr() {
    return currentLang === 'pt-BR';
  }

  function isZhTw() {
    return currentLang === 'zh-TW';
  }

  function isKoKr() {
    return currentLang === 'ko-KR';
  }

  function pick(ja, en, es, ptBr, zhTw, koKr) {
    if (currentLang === 'ko-KR') return koKr !== undefined ? koKr : ja;
    if (currentLang === 'zh-TW') return zhTw !== undefined ? zhTw : ja;
    if (currentLang === 'pt-BR') return ptBr !== undefined ? ptBr : (en !== undefined ? en : ja);
    if (currentLang === 'es') return es !== undefined ? es : (en !== undefined ? en : ja);
    if (currentLang === 'en') return en !== undefined ? en : ja;
    return ja;
  }

  function formatTemplate(str, vars) {
    if (!vars || typeof str !== 'string') return str;
    return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
  }

  function formatNumber(n) {
    const num = Math.round(Number(n) || 0);
    return num.toLocaleString(currentLang === 'pt-BR' ? 'pt-BR' : (currentLang === 'zh-TW' ? 'zh-TW' : (currentLang === 'ko-KR' ? 'ko-KR' : (currentLang === 'ja' ? 'ja-JP' : 'en-US'))));
  }

  function formatGold(n) {
    return `${formatNumber(n)} G`;
  }

  function setLang(next, opts = {}) {
    const normalized = normalizeLang(next);
    const changed = normalized !== currentLang;
    currentLang = normalized;
    if (opts.persist !== false) {
      try {
        win.localStorage?.setItem(LANG_KEY, normalized);
      } catch {}
    }
    applyDocumentLang(normalized);
    if (opts.broadcast !== false) {
      const origin = win.location?.origin || '*';
      try {
        if (win.parent && win.parent !== win) {
          win.parent.postMessage({ type: 'game-lang-change', lang: normalized }, origin);
        }
      } catch {}
      try {
        const frame = win.document?.getElementById('game-frame');
        if (frame?.contentWindow) {
          frame.contentWindow.postMessage({ type: 'game-lang-change', lang: normalized }, origin);
        }
      } catch {}
    }
    if (changed || opts.force) {
      for (const fn of listeners) {
        try { fn(normalized); } catch {}
      }
    }
    return normalized;
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // Listen for cross-frame language sync and storage events
  if (typeof win.addEventListener === 'function') {
    win.addEventListener('message', (e) => {
      try {
        if (e.origin && win.location?.origin && e.origin !== win.location.origin) return;
      } catch {}
      if (e.data?.type === 'game-lang-change' && isSupportedLang(e.data.lang)) {
        if (e.data.lang !== currentLang) {
          setLang(e.data.lang, { persist: true, broadcast: false });
        }
      }
    });
    win.addEventListener('storage', (e) => {
      if (e.key === LANG_KEY && isSupportedLang(e.newValue) && e.newValue !== currentLang) {
        setLang(e.newValue, { persist: false, broadcast: false });
      }
    });
  }

  applyDocumentLang(currentLang);

  // =========================================================================
  // Core Game Glossary & Localized Dictionaries (EN)
  // =========================================================================
  const SHELL_EN = {
    docTitle: "The Angel's Curio Cabinet",
    docTitleGame: "The Angel's Curio Cabinet | 90-Day Autumn Edition",
    installBtn: 'Install as App',
    fsRecommend: 'Fullscreen recommended',
    fsEnterAria: 'Switch to fullscreen',
    fsExitAria: 'Exit fullscreen',
    rotatePwaTitle: 'Please rotate to landscape',
    rotatePwaBody: 'The app is designed for landscape fullscreen play. If rotation lock is enabled on your device, please disable it and turn sideways.',
    rotateBrowserTitle: 'Landscape orientation recommended',
    rotateBrowserBody: 'Rotate your device sideways for a larger, clearer view of the shop.',
    rotateDismiss: 'Continue in portrait',
    updateTitle: 'A new version is available',
    updateBody: 'Update to the latest version safely—your save data will remain intact.',
    updateLater: 'Later',
    updateApply: 'Update Now',
    close: 'Close',
    offlineBadge: 'Offline Mode (Cached)',
    cachingBadge: 'Preparing offline data ({cached}/{total})',
    fsExitFailTitle: 'Could not exit fullscreen',
    fsExitFailBody: 'Press Esc or use your browser back gesture to leave fullscreen mode.',
    fsIosTitle: 'Fullscreen on iPhone',
    fsIosBody: 'Tap Share (□↑) in Safari and select "Add to Home Screen" to launch as a fullscreen web app without the address bar. You can also continue playing normally right here.',
    fsUnsupportedTitle: 'Fullscreen is not supported here',
    fsUnsupportedBody: 'Your browser or display mode does not support the Fullscreen API. You can still enjoy the full game in standard view.',
    fsBlockedTitle: 'Could not enter fullscreen',
    fsBlockedBody: 'Browser settings or embed restrictions prevented fullscreen mode. You can continue playing in standard view.',
    installNativeTitle: 'Install as App',
    installNativeSteps: ['Select "Install" to add the game to your Home Screen or app launcher.'],
    installNativeNote: 'You can still continue playing in your regular browser at any time.',
    installIosTitle: 'Add to Home Screen (iPhone / iPad)',
    installIosSteps: [
      'Tap the Share button (□↑) at the bottom of Safari (or top on iPad).',
      'Scroll down the menu and tap "Add to Home Screen".',
      'Tap "Add" in the top right to launch directly from your Home Screen like an app.'
    ],
    installIosNote: 'Note: On iPhone/iPad, Safari and the Home Screen app may store save data separately. Use Export/Import Save inside Settings to transfer progress.',
    installAndroidTitle: 'Install as App (Android)',
    installAndroidSteps: [
      'Tap the browser menu (⋮) in the top right of Chrome or another supported browser.',
      'Select "Install app" or "Add to Home screen".'
    ],
    installAndroidNote: 'Note: If opened inside an in-app browser (such as LINE or social apps), reopen in Chrome to install. Standard browser play also works fine.',
    installUnsupportedTitle: 'About App Installation',
    installUnsupportedSteps: [
      'Direct app installation is not supported in this browser or view.',
      'Open this page in Google Chrome / Microsoft Edge (PC or Android) or Safari (iPhone / iPad) to add it to your Home Screen or desktop.'
    ],
    installUnsupportedNote: 'No installation is required—all features are fully playable right here in your browser.'
  };

  const PRODUCTS_EN = {
    dust: {
      name: 'Celestial Wing Dust',
      rarity: 'Common',
      desc: 'Luminous powder said to sharpen aptitude. Efficacy unverified.',
      comment: 'Hmph. The luster alone tells me all I need to know.'
    },
    tear: {
      name: "Angel's Tear",
      rarity: 'Common',
      desc: 'A faintly glowing distillate rumored to awaken lost memories.',
      comment: 'Even tears ought to carry a certain poise, you know.'
    },
    feather: {
      name: "Angel's Feather",
      rarity: 'Standard',
      desc: 'A softly radiant plume prized by nobles and collectors alike.',
      comment: 'A genuine angel feather? I could spot one with my eyes half-shut.'
    },
    blood: {
      name: "Angel's Lifeblood",
      rarity: 'Standard',
      desc: 'Crimson liquid hawked as a panacea ingredient.',
      comment: 'Not even the preservation state escapes my scrutiny.'
    },
    bone: {
      name: 'Wing-Root Bone',
      rarity: 'Standard',
      desc: 'An archaic bone prized in esoteric craftwork.',
      comment: 'Even old bones retain a trace of celestial presence.'
    },
    voice: {
      name: 'Bottled Angel Voice',
      rarity: 'Curio',
      desc: 'A sealed phial from which a faint voice still resonates.',
      comment: 'Authentic resonance—hardly a cheap imitation.'
    },
    halo_shard: {
      name: 'Ancient Halo Shard',
      rarity: 'Curio',
      desc: 'A fragment of halo etched with Celestial Script.',
      comment: 'I shall decipher every last glyph upon it.'
    },
    oil: {
      name: 'Celestial Balm',
      rarity: 'Curio',
      desc: 'Luminous aromatic oil whose scent lingers for hours.',
      comment: 'Its fragrance alone speaks volumes of its worth.'
    },
    eye: {
      name: 'Sealed Angel Eye',
      rarity: 'Rare',
      desc: 'An angelic eye confined behind heavy arcane seals.',
      comment: 'A seal of this caliber is no plaything for amateurs.'
    },
    silver_bone: {
      name: 'Silver Wing-Bone',
      rarity: 'Rare',
      desc: 'An exquisite wing-bone specimen gleaming like polished silver.',
      comment: 'Flawless symmetry—the unmistakable mark of quality.'
    },
    memory: {
      name: 'Celestial Memory Crystal',
      rarity: 'Rare',
      desc: 'A crystal housing fragmented memories from the Heavens.',
      comment: 'Who else on this Surface could read such memories?'
    },
    core: {
      name: 'Fallen Angel Core',
      rarity: 'Legendary',
      desc: 'A darkly luminous core restrained by layered seals.',
      comment: 'Perilous, certainly—yet undeniably valuable.'
    },
    ark: {
      name: 'Celestial Reliquary',
      rarity: 'Legendary',
      desc: 'A sacred coffer whose interior no mortal has verified.',
      comment: 'Even the craftsmanship of its seal is utterly captivating.'
    },
    halo: {
      name: 'Primordial Halo',
      rarity: 'Legendary',
      desc: 'A relic preserving the earliest known form of an angelic halo.',
      comment: 'A supreme treasure of the Heavens indeed!'
    },
    ear: { name: 'Confessional Ear', rarity: 'Common', desc: '', comment: '' },
    nose: { name: 'Fragrant Nasal Relic', rarity: 'Common', desc: '', comment: '' },
    little_finger: { name: 'Prayer Pinky', rarity: 'Standard', desc: '', comment: '' },
    golden_hair: { name: 'Golden Lock', rarity: 'Standard', desc: '', comment: '' },
    nail: { name: 'Sanctified Nail Shard', rarity: 'Standard', desc: '', comment: '' },
    tongue: { name: 'Silenced Tongue', rarity: 'Curio', desc: '', comment: '' },
    teeth: { name: 'Porcelain Teeth', rarity: 'Curio', desc: '', comment: '' },
    skin: { name: 'Sanctified Skin Strip', rarity: 'Curio', desc: '', comment: '' },
    spinal_cord: { name: 'Forbidden Spinal Cord', rarity: 'Rare', desc: '', comment: '' },
    trapped_soul: { name: 'Captive Soul', rarity: 'Legendary', desc: '', comment: '' }
  };

  const EQUIPMENT_EN = {
    shelf: { name: 'Extra Display Shelves', desc: 'Unlocks 3 Curio types / Storage +8' },
    case: { name: 'Locked Display Case', desc: 'Unlocks 3 Rare items / Storage +6' },
    cellar: { name: 'Underground Vault', desc: 'Unlocks 3 Legendary items / Storage +12' },
    magnifier: { name: 'Brass Magnifier', desc: 'Appraisal fee reduced 15 → 12 G (-20%)' },
    book: { name: 'Celestial Cipher Tome', desc: 'Appraises Halo Shards, Memory Crystals & Primordial Halos' },
    meter: { name: 'Luminance Gauge', desc: 'Exact Grade A valuation & +4% extra Grade A bonus' },
    seal: { name: 'Seal Appraisal Bench', desc: 'Appraises Sealed Eyes, Cores & Reliquaries; eases unappraised penalty' },
    sign: { name: 'Brass Signboard', desc: 'Daily visitors +1' },
    ad: { name: 'Street Billboards', desc: 'Daily visitors +1 & more mid-to-high-tier buyers' },
    counter: { name: 'Grand Service Counter', desc: 'Higher luxury sale chance & +6% tip on Curios and above' }
  };

  const ROUTES_EN = {
    market: { name: 'Surface Black Market', desc: 'Reliable wholesale route for everyday stock.' },
    peddler: { name: 'Fallen-Wing Peddler', desc: 'Cheap wares, though lower grades are common.' },
    auction: { name: "Smugglers' Auction", desc: 'Pricey, with strong odds of high-grade curios.' },
    heaven: { name: 'Celestial Smugglers', desc: 'Rare and legendary relics in limited supply.' }
  };

  const CUSTOMERS_EN = {
    customer_collector: { name: 'Ash-Cloaked Collector', line: 'Show me something rare.' },
    customer_researcher: { name: 'Ledger-Bearing Scholar', line: 'I wish to inspect the preservation state.' },
    customer_healer: { name: 'Town Apothecary', line: 'I heard you carry fine ingredients.' },
    customer_noble: { name: 'Cloaked Noble', line: 'I seek an item of true distinction.' },
    customer_artisan: { name: 'Wandering Artisan', line: 'Got anything fine enough for finishing work?' },
    customer_seer: { name: 'Night-Market Seer', line: 'Fate guided my steps to your door.' },
    npc_passerby: { name: 'Passing Customer', line: 'Any bargains on the shelves today?' },
    npc_smuggler: { name: 'Smuggler', line: 'Today I am here as a buyer. Show me your wares.' },
    npc_discount_peddler: { name: 'Peddler', line: "Hey miss—stopping by as a buyer today." },
    npc_regular: { name: 'Regular Patron', line: 'Thought I would drop in and browse again.' },
    npc_grandmother: { name: 'Elderly Woman', line: 'Going to give an old lady a little discount today?' },
    npc_neighbor_merchant: { name: 'Neighboring Merchant', line: 'Just popped over after checking next door.' },
    npc_noble_messenger: { name: "Noble's Envoy", line: 'I am procuring a piece on my master’s behalf.' },
    npc_return_customer: { name: 'Returning Feather Buyer', line: 'This time, I would prefer something quiet.' },
    npc_fake_peddler: { name: 'Shady Peddler', line: '' },
    npc_wingless_child: { name: 'Wingless Child', line: '' },
    npc_covered_guest: { name: 'Veiled Visitor', line: '' },
    npc_masked_collector: { name: 'Masked Collector', line: '' },
    npc_auctioneer: { name: 'Auctioneer', line: '' },
    npc_hooded_guest: { name: 'Hooded Visitor', line: '' },
    npc_debt_collector: { name: 'Debt Collector', line: '' }
  };

  const CLIENT_NAME_JA_TO_EN = {
    '外套の貴族': 'Cloaked Noble',
    '帳面を抱えた研究者': 'Ledger-Bearing Scholar',
    '夜市の占い師': 'Night-Market Seer',
    '旅の職人': 'Wandering Artisan',
    '貴族の使い': "Noble's Envoy"
  };

  const REPUTATION_EN = {
    1: { title: 'Obscure Little Shop', perkText: 'Standard business' },
    2: { title: 'Talk of the Street', perkText: 'Visitors +1' },
    3: { title: 'Rumored Curio House', perkText: 'Visitors +1 · Buy chance +3%' },
    4: { title: 'Prestigious Capital Boutique', perkText: 'Visitors +2 · Buy chance +4% · Tips +4%' },
    5: { title: 'Legendary Curio Merchant', perkText: 'Visitors +2 · Buy chance +6% · Tips +8%' }
  };

  const BOOMS_EN = {
    ornaments: {
      name: 'Celestial Ornaments Boom',
      line: 'Celestial ornaments are all the rage among the nobility right now.'
    },
    specimens: {
      name: 'Sacred Specimens Boom',
      line: 'Scholars are scrambling to acquire angelic anatomical specimens.'
    },
    mysticism: {
      name: 'Angelic Mysticism Boom',
      line: 'Researchers of celestial arcana are hunting down mystical curios.'
    },
    forbidden: {
      name: 'Forbidden Relics Boom',
      line: 'Surface aristocrats are quietly snapping up forbidden relics from Above.'
    },
    prayer: {
      name: 'Sacred Devotion Boom',
      line: 'The devout are eagerly seeking sanctified curios for prayer.'
    }
  };

  const SPEECH_EN = {
    prepare: [
      'Hmph. Time to conduct business with impeccable grace once again.',
      'With an appraiser’s eye as peerless as mine, profits are practically guaranteed!'
    ],
    opening: ['Now then—let us turn a splendid profit today!'],
    customer: [
      'Welcome. Pray tell, what catches your eye?',
      'My, what a discerning eye you have.'
    ],
    appraisalA: ['Hmph! My appraiser’s eye never falters!'],
    appraisalOther: ['Its true worth is plain as day to me.'],
    sold: ['Thank you most kindly for your patronage!'],
    expensive: ['Ohoho! Behold the brilliance of my merchant genius!'],
    reject: ['Honestly! How tiresome when a buyer cannot recognize true value.'],
    empty: ['Oh dear... we appear to be out of stock. How dreadfully embarrassing.'],
    zero: ['...Clearly today’s visitors simply lacked good taste!'],
    loss: ['W-Wait a moment... these numbers cannot possibly be right...'],
    closed: ['That concludes today’s business. Let us review the ledger.'],
    bought: ['A splendid acquisition, if I do say so myself!'],
    repaid: ['Another dent in the debt—precisely according to plan, of course.'],
    victory: ['Paid in full at last! Let no one doubt my talent ever again!']
  };

  const AFTER_OPENING_EN = [
    'Now then! The curtain rises on my illustrious career as a merchant!',
    '...Ahem. First, I suppose I should procure some merchandise.'
  ];

  const DEBT_CELEBRATION_EN = [
    '...At long last, the debt is completely paid off!',
    'Ohoho! Now this shop truly belongs to me in name and deed!',
    '...Still, it would be a terrible waste to stop here.',
    'This is my hard-won shop, after all. I shall make it grander still!',
    'Amassing wealth, appraising curios, discerning worth better than anyone alive...',
    'There is only one title worthy of me now!',
    'The Legendary Curio Merchant!'
  ];

  const ENDINGS_EN = {
    ending_01: 'Shop Seized',
    ending_02: 'Scraped By',
    ending_03: 'Black Market Renown',
    ending_04: 'Legendary Curio Merchant'
  };

  const MOODS_EN = {
    proud: 'Proud',
    happy: 'Smiling',
    surprised: 'Startled',
    worried: 'Flustered',
    angry: 'Indignant',
    normal: 'Calm'
  };

  function esDict() {
    return win.I18N_ES || {};
  }

  function ptBrDict() {
    return win.I18N_PT_BR || {};
  }

  function zhTwDict() {
    return win.I18N_ZH_TW || {};
  }

  function koKrDict() {
    return win.I18N_KO_KR || {};
  }

  function shell(key, jaFallback) {
    if (isKoKr()) return koKrDict().SHELL_KO_KR?.[key] ?? jaFallback;
    if (isZhTw()) return zhTwDict().SHELL_ZH_TW?.[key] ?? jaFallback;
    if (isPtBr()) return ptBrDict().SHELL_PT_BR?.[key] ?? SHELL_EN[key] ?? jaFallback;
    if (isEs()) return esDict().SHELL_ES?.[key] ?? SHELL_EN[key] ?? jaFallback;
    if (isEn()) return SHELL_EN[key] ?? jaFallback;
    return jaFallback;
  }

  // Helper getters that always respect current language cleanly (accept both obj and (id, fallback) signatures)
  function prodName(p, jaFallback) {
    if (!p) return jaFallback || '';
    const id = typeof p === 'string' ? p : p.id;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof p === 'string' ? p : (p.name || ''));
    if (isKoKr()) return koKrDict().PRODUCTS_KO_KR?.[id]?.name || fallback;
    if (isZhTw()) return zhTwDict().PRODUCTS_ZH_TW?.[id]?.name || fallback;
    if (isPtBr()) return ptBrDict().PRODUCTS_PT_BR?.[id]?.name || PRODUCTS_EN[id]?.name || fallback;
    if (isEs()) return esDict().PRODUCTS_ES?.[id]?.name || PRODUCTS_EN[id]?.name || fallback;
    if (isEn()) return PRODUCTS_EN[id]?.name || fallback;
    return fallback;
  }
  function prodDesc(p, jaFallback) {
    if (!p) return jaFallback || '';
    const id = typeof p === 'string' ? p : p.id;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof p === 'object' ? (p.desc || '') : '');
    if (isKoKr()) return koKrDict().PRODUCTS_KO_KR?.[id]?.desc ?? fallback;
    if (isZhTw()) return zhTwDict().PRODUCTS_ZH_TW?.[id]?.desc ?? fallback;
    if (isPtBr()) return ptBrDict().PRODUCTS_PT_BR?.[id]?.desc ?? PRODUCTS_EN[id]?.desc ?? fallback;
    if (isEs()) return esDict().PRODUCTS_ES?.[id]?.desc ?? PRODUCTS_EN[id]?.desc ?? fallback;
    if (isEn()) return PRODUCTS_EN[id]?.desc ?? fallback;
    return fallback;
  }
  function prodRarity(p, jaFallback) {
    if (!p) return jaFallback || '';
    const id = typeof p === 'string' ? p : p.id;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof p === 'object' ? (p.rarity || '') : '');
    if (isKoKr()) return koKrDict().PRODUCTS_KO_KR?.[id]?.rarity || fallback;
    if (isZhTw()) return zhTwDict().PRODUCTS_ZH_TW?.[id]?.rarity || fallback;
    if (isPtBr()) return ptBrDict().PRODUCTS_PT_BR?.[id]?.rarity || PRODUCTS_EN[id]?.rarity || fallback;
    if (isEs()) return esDict().PRODUCTS_ES?.[id]?.rarity || PRODUCTS_EN[id]?.rarity || fallback;
    if (isEn()) return PRODUCTS_EN[id]?.rarity || fallback;
    return fallback;
  }
  function equipName(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.name || id);
    if (isKoKr()) return koKrDict().EQUIPMENT_KO_KR?.[id]?.name || fallback;
    if (isZhTw()) return zhTwDict().EQUIPMENT_ZH_TW?.[id]?.name || fallback;
    if (isPtBr()) return ptBrDict().EQUIPMENT_PT_BR?.[id]?.name || EQUIPMENT_EN[id]?.name || fallback;
    if (isEs()) return esDict().EQUIPMENT_ES?.[id]?.name || EQUIPMENT_EN[id]?.name || fallback;
    if (isEn()) return EQUIPMENT_EN[id]?.name || fallback;
    return fallback;
  }
  function equipDesc(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.desc || '');
    if (isKoKr()) return koKrDict().EQUIPMENT_KO_KR?.[id]?.desc || fallback;
    if (isZhTw()) return zhTwDict().EQUIPMENT_ZH_TW?.[id]?.desc || fallback;
    if (isPtBr()) return ptBrDict().EQUIPMENT_PT_BR?.[id]?.desc || EQUIPMENT_EN[id]?.desc || fallback;
    if (isEs()) return esDict().EQUIPMENT_ES?.[id]?.desc || EQUIPMENT_EN[id]?.desc || fallback;
    if (isEn()) return EQUIPMENT_EN[id]?.desc || fallback;
    return fallback;
  }
  function routeName(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.name || id);
    if (isKoKr()) return koKrDict().ROUTES_KO_KR?.[id]?.name || fallback;
    if (isZhTw()) return zhTwDict().ROUTES_ZH_TW?.[id]?.name || fallback;
    if (isPtBr()) return ptBrDict().ROUTES_PT_BR?.[id]?.name || ROUTES_EN[id]?.name || fallback;
    if (isEs()) return esDict().ROUTES_ES?.[id]?.name || ROUTES_EN[id]?.name || fallback;
    if (isEn()) return ROUTES_EN[id]?.name || fallback;
    return fallback;
  }
  function routeDesc(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.desc || '');
    if (isKoKr()) return koKrDict().ROUTES_KO_KR?.[id]?.desc || fallback;
    if (isZhTw()) return zhTwDict().ROUTES_ZH_TW?.[id]?.desc || fallback;
    if (isPtBr()) return ptBrDict().ROUTES_PT_BR?.[id]?.desc || ROUTES_EN[id]?.desc || fallback;
    if (isEs()) return esDict().ROUTES_ES?.[id]?.desc || ROUTES_EN[id]?.desc || fallback;
    if (isEn()) return ROUTES_EN[id]?.desc || fallback;
    return fallback;
  }
  function customerName(c, jaFallback) {
    if (!c) return jaFallback || '';
    const id = typeof c === 'string' ? c : c.id;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof c === 'string' ? c : (c.name || ''));
    if (isKoKr() && id && koKrDict().CUSTOMERS_KO_KR?.[id]?.name) return koKrDict().CUSTOMERS_KO_KR[id].name;
    if (isZhTw() && id && zhTwDict().CUSTOMERS_ZH_TW?.[id]?.name) return zhTwDict().CUSTOMERS_ZH_TW[id].name;
    if (isPtBr() && id && ptBrDict().CUSTOMERS_PT_BR?.[id]?.name) return ptBrDict().CUSTOMERS_PT_BR[id].name;
    if (isEs() && id && esDict().CUSTOMERS_ES?.[id]?.name) return esDict().CUSTOMERS_ES[id].name;
    if (isEn() && id && CUSTOMERS_EN[id]?.name) return CUSTOMERS_EN[id].name;
    return fallback;
  }
  function customerLine(c, jaFallback) {
    if (!c) return jaFallback || '';
    const id = typeof c === 'string' ? c : c.id;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof c === 'object' ? (c.line || '') : '');
    if (isKoKr() && id && koKrDict().CUSTOMERS_KO_KR?.[id]?.line) return koKrDict().CUSTOMERS_KO_KR[id].line;
    if (isZhTw() && id && zhTwDict().CUSTOMERS_ZH_TW?.[id]?.line) return zhTwDict().CUSTOMERS_ZH_TW[id].line;
    if (isPtBr() && id && ptBrDict().CUSTOMERS_PT_BR?.[id]?.line) return ptBrDict().CUSTOMERS_PT_BR[id].line;
    if (isEs() && id && esDict().CUSTOMERS_ES?.[id]?.line) return esDict().CUSTOMERS_ES[id].line;
    if (isEn() && id && CUSTOMERS_EN[id]?.line) return CUSTOMERS_EN[id].line;
    return fallback;
  }
  function clientName(raw) {
    if (!raw) return '';
    if (isKoKr()) return koKrDict().CLIENT_NAME_JA_TO_KO_KR?.[raw] || raw;
    if (isZhTw()) return zhTwDict().CLIENT_NAME_JA_TO_ZH_TW?.[raw] || raw;
    if (isPtBr()) return ptBrDict().CLIENT_NAME_JA_TO_PT_BR?.[raw] || CLIENT_NAME_JA_TO_EN[raw] || raw;
    if (isEs()) return esDict().CLIENT_NAME_JA_TO_ES?.[raw] || CLIENT_NAME_JA_TO_EN[raw] || raw;
    if (isEn()) return CLIENT_NAME_JA_TO_EN[raw] || raw;
    return raw;
  }
  function reputationTitle(rankOrLevel, jaFallback) {
    if (rankOrLevel === null || rankOrLevel === undefined) return jaFallback || '';
    const level = typeof rankOrLevel === 'object' ? rankOrLevel.level : rankOrLevel;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof rankOrLevel === 'object' ? (rankOrLevel.title || '') : '');
    if (isKoKr()) return koKrDict().REPUTATION_KO_KR?.[level]?.title || fallback;
    if (isZhTw()) return zhTwDict().REPUTATION_ZH_TW?.[level]?.title || fallback;
    if (isPtBr()) return ptBrDict().REPUTATION_PT_BR?.[level]?.title || REPUTATION_EN[level]?.title || fallback;
    if (isEs()) return esDict().REPUTATION_ES?.[level]?.title || REPUTATION_EN[level]?.title || fallback;
    if (isEn()) return REPUTATION_EN[level]?.title || fallback;
    return fallback;
  }
  function reputationPerk(rankOrLevel, jaFallback) {
    if (rankOrLevel === null || rankOrLevel === undefined) return jaFallback || '';
    const level = typeof rankOrLevel === 'object' ? rankOrLevel.level : rankOrLevel;
    const fallback = jaFallback !== undefined ? jaFallback : (typeof rankOrLevel === 'object' ? (rankOrLevel.perkText || '') : '');
    if (isKoKr()) return koKrDict().REPUTATION_KO_KR?.[level]?.perkText || fallback;
    if (isZhTw()) return zhTwDict().REPUTATION_ZH_TW?.[level]?.perkText || fallback;
    if (isPtBr()) return ptBrDict().REPUTATION_PT_BR?.[level]?.perkText || REPUTATION_EN[level]?.perkText || fallback;
    if (isEs()) return esDict().REPUTATION_ES?.[level]?.perkText || REPUTATION_EN[level]?.perkText || fallback;
    if (isEn()) return REPUTATION_EN[level]?.perkText || fallback;
    return fallback;
  }
  function boomName(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.name || id);
    if (isKoKr()) return koKrDict().BOOMS_KO_KR?.[id]?.name || fallback;
    if (isZhTw()) return zhTwDict().BOOMS_ZH_TW?.[id]?.name || fallback;
    if (isPtBr()) return ptBrDict().BOOMS_PT_BR?.[id]?.name || BOOMS_EN[id]?.name || fallback;
    if (isEs()) return esDict().BOOMS_ES?.[id]?.name || BOOMS_EN[id]?.name || fallback;
    if (isEn()) return BOOMS_EN[id]?.name || fallback;
    return fallback;
  }
  function boomLine(id, defOrFallback) {
    const fallback = typeof defOrFallback === 'string' ? defOrFallback : (defOrFallback?.line || '');
    if (isKoKr()) return koKrDict().BOOMS_KO_KR?.[id]?.line || fallback;
    if (isZhTw()) return zhTwDict().BOOMS_ZH_TW?.[id]?.line || fallback;
    if (isPtBr()) return ptBrDict().BOOMS_PT_BR?.[id]?.line || BOOMS_EN[id]?.line || fallback;
    if (isEs()) return esDict().BOOMS_ES?.[id]?.line || BOOMS_EN[id]?.line || fallback;
    if (isEn()) return BOOMS_EN[id]?.line || fallback;
    return fallback;
  }
  function endingName(id, jaMapOrFallback) {
    const fallback = typeof jaMapOrFallback === 'string' ? jaMapOrFallback : (jaMapOrFallback?.[id] || id);
    if (isKoKr()) return koKrDict().ENDINGS_KO_KR?.[id] || fallback;
    if (isZhTw()) return zhTwDict().ENDINGS_ZH_TW?.[id] || fallback;
    if (isPtBr()) return ptBrDict().ENDINGS_PT_BR?.[id] || ENDINGS_EN[id] || fallback;
    if (isEs()) return esDict().ENDINGS_ES?.[id] || ENDINGS_EN[id] || fallback;
    if (isEn()) return ENDINGS_EN[id] || fallback;
    return fallback;
  }
  function speechList(key, jaListOrMap) {
    if (isKoKr()) return koKrDict().SPEECH_KO_KR?.[key] || koKrDict().SPEECH_KO_KR?.prepare || SPEECH_EN[key] || SPEECH_EN.prepare;
    if (isZhTw()) return zhTwDict().SPEECH_ZH_TW?.[key] || zhTwDict().SPEECH_ZH_TW?.prepare || SPEECH_EN[key] || SPEECH_EN.prepare;
    if (isPtBr()) return ptBrDict().SPEECH_PT_BR?.[key] || ptBrDict().SPEECH_PT_BR?.prepare || SPEECH_EN[key] || SPEECH_EN.prepare;
    if (isEs()) return esDict().SPEECH_ES?.[key] || esDict().SPEECH_ES?.prepare || SPEECH_EN[key] || SPEECH_EN.prepare;
    if (isEn()) return SPEECH_EN[key] || SPEECH_EN.prepare;
    if (Array.isArray(jaListOrMap)) return jaListOrMap;
    return jaListOrMap?.[key] || jaListOrMap?.prepare || [''];
  }
  function afterOpeningLine(idx, jaArrOrStr) {
    const fallback = typeof jaArrOrStr === 'string' ? jaArrOrStr : (Array.isArray(jaArrOrStr) ? (jaArrOrStr[idx] || '') : '');
    if (isKoKr()) return koKrDict().AFTER_OPENING_KO_KR?.[idx] || koKrDict().AFTER_OPENING_KO_KR?.[0] || fallback;
    if (isZhTw()) return zhTwDict().AFTER_OPENING_ZH_TW?.[idx] || zhTwDict().AFTER_OPENING_ZH_TW?.[0] || fallback;
    if (isPtBr()) return ptBrDict().AFTER_OPENING_PT_BR?.[idx] || ptBrDict().AFTER_OPENING_PT_BR?.[0] || AFTER_OPENING_EN[idx] || fallback;
    if (isEs()) return esDict().AFTER_OPENING_ES?.[idx] || esDict().AFTER_OPENING_ES?.[0] || AFTER_OPENING_EN[idx] || fallback;
    if (isEn()) return AFTER_OPENING_EN[idx] || AFTER_OPENING_EN[0] || fallback;
    return fallback;
  }
  function debtCelebrationLine(idx, jaArrOrStr) {
    const fallback = typeof jaArrOrStr === 'string' ? jaArrOrStr : (Array.isArray(jaArrOrStr) ? (jaArrOrStr[idx] || '') : '');
    if (isKoKr()) return koKrDict().DEBT_CELEBRATION_KO_KR?.[idx] || fallback;
    if (isZhTw()) return zhTwDict().DEBT_CELEBRATION_ZH_TW?.[idx] || fallback;
    if (isPtBr()) return ptBrDict().DEBT_CELEBRATION_PT_BR?.[idx] || DEBT_CELEBRATION_EN[idx] || fallback;
    if (isEs()) return esDict().DEBT_CELEBRATION_ES?.[idx] || DEBT_CELEBRATION_EN[idx] || fallback;
    if (isEn()) return DEBT_CELEBRATION_EN[idx] || fallback;
    return fallback;
  }
  function moodLabel(mood) {
    if (isKoKr()) return koKrDict().MOODS_KO_KR?.[mood] || koKrDict().MOODS_KO_KR?.normal || '평온';
    if (isZhTw()) return zhTwDict().MOODS_ZH_TW?.[mood] || zhTwDict().MOODS_ZH_TW?.normal || '平靜';
    if (isPtBr()) return ptBrDict().MOODS_PT_BR?.[mood] || ptBrDict().MOODS_PT_BR?.normal || MOODS_EN[mood] || MOODS_EN.normal;
    if (isEs()) return esDict().MOODS_ES?.[mood] || esDict().MOODS_ES?.normal || MOODS_EN[mood] || MOODS_EN.normal;
    if (isEn()) return MOODS_EN[mood] || MOODS_EN.normal;
    return ({ proud: '得意', happy: '笑顔', surprised: '驚き', worried: '困惑', angry: '不満' })[mood] || '通常';
  }
  function speakerLabel(idOrName) {
    if (isKoKr()) return koKrDict().SPEAKER_JA_TO_KO_KR?.[idOrName] || idOrName;
    if (isZhTw()) return zhTwDict().SPEAKER_JA_TO_ZH_TW?.[idOrName] || idOrName;
    if (isPtBr()) return ptBrDict().SPEAKER_JA_TO_PT_BR?.[idOrName] || idOrName;
    if (isEs()) return esDict().SPEAKER_JA_TO_ES?.[idOrName] || idOrName;
    if (!isEn()) return idOrName;
    const map = {
      'リゼット': 'Lisette',
      '地の文': 'Narration',
      '演出': 'Scene',
      '天上の声': 'Voice from Above',
      '老人': 'Old Man',
      '借金取り': 'Debt Collector',
      '客': 'Customer',
      '客A': 'Customer A',
      '客B': 'Customer B',
      '通りすがりの客': 'Passing Customer',
      '行商人': 'Peddler',
      '常連客': 'Regular Patron',
      '老婆': 'Elderly Woman',
      '子ども': 'Child',
      '翼のない子ども': 'Wingless Child',
      '近隣商人': 'Neighboring Merchant',
      '使い': "Noble's Envoy",
      '貴族の使い': "Noble's Envoy",
      '顔を隠した客': 'Veiled Visitor',
      '仮面の収集家': 'Masked Collector',
      '密輸商人': 'Smuggler',
      '競売人': 'Auctioneer',
      'フードの客': 'Hooded Visitor'
    };
    return map[idOrName] || idOrName;
  }
  function isLisetteSpeaker(s) {
    return s === 'リゼット' || s === 'Lisette' || s === '莉潔特' || s === '리제트';
  }
  function isNarratorSpeaker(s) {
    return s === '地の文' || s === 'Narration' || s === 'Narración' || s === 'Narração' || s === '旁白' || s === '내레이션' || s === null || s === '';
  }

  // Alphabetic scripts type faster (4 chars per 24ms tick vs 2 chars in JP/TC/KR) for smooth reading cadence
  function typingStep() {
    return (currentLang === 'ja' || currentLang === 'zh-TW' || currentLang === 'ko-KR') ? 2 : 4;
  }

  return {
    LANG_KEY,
    getLang,
    setLang,
    isEn,
    isEs,
    isPtBr,
    isZhTw,
    isKoKr,
    pick,
    shell,
    fmt: formatTemplate,
    formatNumber,
    formatGold,
    onChange,
    SHELL_EN,
    PRODUCTS_EN,
    EQUIPMENT_EN,
    ROUTES_EN,
    CUSTOMERS_EN,
    REPUTATION_EN,
    BOOMS_EN,
    SPEECH_EN,
    AFTER_OPENING_EN,
    DEBT_CELEBRATION_EN,
    ENDINGS_EN,
    prodName,
    prodDesc,
    prodRarity,
    equipName,
    equipDesc,
    routeName,
    routeDesc,
    customerName,
    customerLine,
    clientName,
    reputationTitle,
    reputationPerk,
    boomName,
    boomLine,
    endingName,
    speechList,
    afterOpeningLine,
    debtCelebrationLine,
    moodLabel,
    speakerLabel,
    isLisetteSpeaker,
    isNarratorSpeaker,
    typingStep
  };
});
