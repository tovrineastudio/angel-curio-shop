'use strict';
/* Traditional Chinese (Taiwan / 繁體中文 zh-TW) localization tables for
 * 天使的珍品商 (天使の珍品商 / The Angel's Curio Cabinet).
 * Loaded alongside i18n.js by both index.html and desktop-game.html.
 */
(function (root) {
  const SHELL_ZH_TW = {
    docTitle: '天使的珍品商',
    docTitleGame: '天使的珍品商｜秋季90天經營版',
    installBtn: '安裝為應用程式',
    fsRecommend: '建議全螢幕遊玩',
    fsEnterAria: '切換為全螢幕顯示',
    fsExitAria: '結束全螢幕顯示',
    rotatePwaTitle: '請將裝置轉為橫向',
    rotatePwaBody: '此應用程式為橫向全螢幕遊玩設計。若裝置已開啟螢幕旋轉鎖定，請先解除鎖定再將裝置橫放。',
    rotateBrowserTitle: '建議以橫向畫面遊玩',
    rotateBrowserBody: '將裝置轉為橫向，即可更寬廣、清晰地瀏覽完整遊戲畫面。',
    rotateDismiss: '維持直向繼續遊玩',
    updateTitle: '已有新版本可用',
    updateBody: '可在完整保留存檔資料的情況下，安全更新至最新版本。',
    updateLater: '稍後再說',
    updateApply: '立即更新',
    close: '關閉',
    offlineBadge: '離線模式（快取中）',
    cachingBadge: '正在準備離線資料（{cached}/{total}）',
    fsExitFailTitle: '無法結束全螢幕顯示',
    fsExitFailBody: '請按下 Esc 鍵，或使用瀏覽器的返回手勢以結束全螢幕模式。',
    fsIosTitle: '關於 iPhone 全螢幕顯示',
    fsIosBody: '請點擊 Safari 的分享按鈕（□↑）並選擇「加入主畫面」，即可在不顯示網址列的狀態下以全螢幕開啟。您也可以直接在此繼續遊玩。',
    fsUnsupportedTitle: '此環境不支援全螢幕功能',
    fsUnsupportedBody: '您目前的瀏覽器或顯示模式不支援全螢幕 API，但仍可在一般畫面中正常體驗所有內容。',
    fsBlockedTitle: '無法切換至全螢幕顯示',
    fsBlockedBody: '因瀏覽器設定或內嵌環境限制而無法進入全螢幕，您仍可在一般畫面中繼續遊玩。',
    installNativeTitle: '安裝為應用程式',
    installNativeSteps: ['選擇「安裝」即可將本遊戲加入主畫面或應用程式清單。'],
    installNativeNote: '您隨時仍可透過一般瀏覽器繼續遊玩。',
    installIosTitle: '加入主畫面步驟（iPhone / iPad）',
    installIosSteps: [
      '點擊 Safari 畫面下方（iPad 為上方）的「分享按鈕（□↑）」。',
      '向下滑動選單並選擇「加入主畫面」。',
      '點擊右上角的「新增」，之後即可像應用程式一樣從主畫面直接啟動。'
    ],
    installIosNote: '※ 在 iPhone / iPad 上，Safari 與主畫面應用程式的存檔空間可能各自獨立。若需移轉進度，請使用遊戲內「設定」的存檔匯出／匯入功能。',
    installAndroidTitle: '安裝為應用程式步驟（Android）',
    installAndroidSteps: [
      '點擊 Chrome 等瀏覽器右上角的選單（⋮）。',
      '選擇「安裝應用程式」或「加到主畫面」。'
    ],
    installAndroidNote: '※ 若是透過 LINE 或社群軟體的內建瀏覽器開啟，請改用 Chrome 開啟後即可安裝。不安裝也能直接在瀏覽器遊玩。',
    installUnsupportedTitle: '關於安裝為應用程式',
    installUnsupportedSteps: [
      '您目前的瀏覽器或視窗環境不支援直接安裝功能。',
      '請使用 Google Chrome / Microsoft Edge（電腦或 Android）或 Safari（iPhone / iPad）開啟本頁，即可加入主畫面或桌面。'
    ],
    installUnsupportedNote: '無須安裝，您可直接在一般瀏覽器中暢玩所有完整功能。'
  };

  const PRODUCTS_ZH_TW = {
    dust: {
      name: '天上羽粉',
      rarity: '普及',
      desc: '傳說能提升才能的微光粉末，實際功效尚未證實。',
      comment: '哼哼，光看粉末的光澤就能分辨真偽了呢。'
    },
    tear: {
      name: '天使之淚',
      rarity: '普及',
      desc: '據傳能喚醒塵封記憶的微光蒸餾液。',
      comment: '就算是眼淚，也是講究品格的喔。'
    },
    feather: {
      name: '天使羽毛',
      rarity: '普通',
      desc: '散發柔和微光的羽毛，深受貴族與收藏家青睞。',
      comment: '真正的天使羽毛，我一眼就能認出來呢。'
    },
    blood: {
      name: '天使活血',
      rarity: '普通',
      desc: '被宣稱為萬靈藥原料的深紅液體。',
      comment: '連保存狀態都逃不過我的法眼喔。'
    },
    bone: {
      name: '翼根之骨',
      rarity: '普通',
      desc: '用於製作特殊工藝品的古老骨材。',
      comment: '就算是古老的骨頭，依然殘留著天界的氣息呢。'
    },
    voice: {
      name: '封存天使之聲的瓶',
      rarity: '珍品',
      desc: '瓶中仍隱約迴盪著被封印的微弱嗓音。',
      comment: '這可不是什麼粗製濫造的仿聲品呢。'
    },
    halo_shard: {
      name: '古老光環碎片',
      rarity: '珍品',
      desc: '刻有天上文字的古老光環殘片。',
      comment: '上頭刻著的每一個字，我都能解讀給你看喔。'
    },
    oil: {
      name: '天上香油',
      rarity: '珍品',
      desc: '蘊含光輝、香氣經久不散的芳香油。',
      comment: '光憑這股香氣，就足以證明它的價值了呢。'
    },
    eye: {
      name: '被封印的天使之眼',
      rarity: '稀有',
      desc: '被層層嚴密封印封鎖其中的天使之眼。',
      comment: '這種等級的封印，外行人可別隨便碰喔。'
    },
    silver_bone: {
      name: '白銀翼骨標本',
      rarity: '稀有',
      desc: '閃耀銀色光澤、作工精巧的翼骨標本。',
      comment: '如此端正勻稱的骨架，才稱得上是一流珍品呢。'
    },
    memory: {
      name: '天上記憶結晶',
      rarity: '稀有',
      desc: '沉睡著片斷天界記憶的神祕結晶。',
      comment: '能讀懂這份記憶的，地上恐怕只有我了吧。'
    },
    core: {
      name: '墮天使之心核',
      rarity: '傳說',
      desc: '施以重重封印的幽暗心核。',
      comment: '雖然危險，但這份價值無庸置疑呢。'
    },
    ark: {
      name: '天上聖櫃',
      rarity: '傳說',
      desc: '從未有人見過內部樣貌的神聖小匣。',
      comment: '連封印的精細工藝都讓人看得入迷呢。'
    },
    halo: {
      name: '失落光環的原型',
      rarity: '傳說',
      desc: '留存著失落光環最原始形貌的珍貴遺物。',
      comment: '這正是名副其實的天上至寶呢！'
    },
    ear: { name: '告解耳殼', rarity: '普及', desc: '', comment: '' },
    nose: { name: '芳香鼻樑', rarity: '普及', desc: '', comment: '' },
    little_finger: { name: '祈禱小指', rarity: '普通', desc: '', comment: '' },
    golden_hair: { name: '金絲遺髮', rarity: '普通', desc: '', comment: '' },
    nail: { name: '聖爪小片', rarity: '普通', desc: '', comment: '' },
    tongue: { name: '沉默聖舌', rarity: '珍品', desc: '', comment: '' },
    teeth: { name: '白瓷齒列', rarity: '珍品', desc: '', comment: '' },
    skin: { name: '聖皮薄片', rarity: '珍品', desc: '', comment: '' },
    spinal_cord: { name: '禁忌脊髓', rarity: '稀有', desc: '', comment: '' },
    trapped_soul: { name: '受囚聖魂', rarity: '傳說', desc: '', comment: '' }
  };

  const EQUIPMENT_ZH_TW = {
    shelf: { name: '增設展示架', desc: '新增3種商品／庫存上限＋8件' },
    case: { name: '附鎖展示櫃', desc: '新增3種高價商品／庫存上限＋6件' },
    cellar: { name: '地下保管庫', desc: '新增3種頂級商品／庫存上限＋12件' },
    magnifier: { name: '黃銅放大鏡', desc: '所有商品鑑定費由 15 → 12 G（省20%）' },
    book: { name: '天上文字解讀書', desc: '可鑑定光環碎片、記憶結晶、光環原型，有利高價品銷售判斷' },
    meter: { name: '光量測定器', desc: '精準顯示品質A參考價值，品質A成交賞金＋4%' },
    seal: { name: '封印鑑定台', desc: '可鑑定封印之眼、心核、聖櫃，減輕未鑑定品難售減益' },
    sign: { name: '黃銅招牌', desc: '每日來客候選＋1人' },
    ad: { name: '街角廣告看板', desc: '每日來客候選＋1人，尋找中高價品的客人增加' },
    counter: { name: '高級接待櫃台', desc: '高價商品購買率提升，售出珍品以上時小費＋6%' }
  };

  const ROUTES_ZH_TW = {
    market: { name: '地上黑市', desc: '穩定供應常態商品的標準進貨管道。' },
    peddler: { name: '墜翼者行商', desc: '價格實惠，但低品質商品比例也較高。' },
    auction: { name: '走私商地下拍賣', desc: '要價偏高，但容易入手高品質珍品。' },
    heaven: { name: '天上走私管道', desc: '少量流通稀有與傳說級商品。' }
  };

  const CUSTOMERS_ZH_TW = {
    customer_collector: { name: '灰衣收藏家', line: '讓我看看稀奇的貨色吧。' },
    customer_researcher: { name: '抱著帳本的研究者', line: '我想確認一下標本的保存狀態。' },
    customer_healer: { name: '鎮上藥師', line: '聽說這兒有上好的材料。' },
    customer_noble: { name: '披風貴族', line: '我在找真正有身價的珍品。' },
    customer_artisan: { name: '旅途工匠', line: '有沒有適合拿來收尾加工的好料？' },
    customer_seer: { name: '夜市占卜師', line: '我是循著指引來到這間店的。' },
    npc_passerby: { name: '路過客人', line: '今天架上有沒有什麼划算的好貨？' },
    npc_smuggler: { name: '走私商人', line: '今天我是以客人的身分來挑貨的，拿出來瞧瞧吧。' },
    npc_discount_peddler: { name: '行商人', line: '小姐，今天換我來當買家光顧啦。' },
    npc_regular: { name: '常客', line: '今天又來店裡逛逛囉。' },
    npc_grandmother: { name: '老婦人', line: '今天能算老婆子便宜一點嗎？' },
    npc_neighbor_merchant: { name: '鄰近商人', line: '剛順道看過隔壁店的情況，就過來瞧瞧了。' },
    npc_noble_messenger: { name: '貴族使者', line: '奉家主之命，前來尋覓合適的藏品。' },
    npc_return_customer: { name: '退貨羽毛的客人', line: '這次可真想挑一件安安靜靜的東西啊。' },
    npc_fake_peddler: { name: '可疑行商', line: '' },
    npc_wingless_child: { name: '沒有翅膀的孩子', line: '' },
    npc_covered_guest: { name: '蒙面訪客', line: '' },
    npc_masked_collector: { name: '面具收藏家', line: '' },
    npc_auctioneer: { name: '拍賣官', line: '' },
    npc_hooded_guest: { name: '兜帽訪客', line: '' },
    npc_debt_collector: { name: '討債人', line: '' }
  };

  const CLIENT_NAME_JA_TO_ZH_TW = {
    '外套の貴族': '披風貴族',
    '帳面を抱えた研究者': '抱著帳本的研究者',
    '夜市の占い師': '夜市占卜師',
    '旅の職人': '旅途工匠',
    '貴族の使い': '貴族使者'
  };

  const REPUTATION_ZH_TW = {
    1: { title: '無名小店', perkText: '標準營業' },
    2: { title: '街坊名店', perkText: '來客候選＋1人' },
    3: { title: '傳聞骨董堂', perkText: '來客候選＋1人・購買率＋3%' },
    4: { title: '王都名門店', perkText: '來客候選＋2人・購買率＋4%・小費＋4%' },
    5: { title: '傳說珍品商', perkText: '來客候選＋2人・購買率＋6%・小費＋8%' }
  };

  const BOOMS_ZH_TW = {
    ornaments: {
      name: '天上飾品風潮',
      line: '聽說最近貴族之間非常流行天上飾品呢'
    },
    specimens: {
      name: '神聖身體標本風潮',
      line: '看來研究者們正在四處收購天使的身體標本呢'
    },
    mysticism: {
      name: '天使神秘研究風潮',
      line: '研究天使神秘學的人似乎都在尋找相關珍品呢'
    },
    forbidden: {
      name: '貴族禁品風潮',
      line: '聽說地上的貴族們正在瘋狂搜刮禁忌的天界遺物呢'
    },
    prayer: {
      name: '神聖祈禱風潮',
      line: '虔誠的信徒們似乎都在尋覓神聖珍品呢'
    }
  };

  const SPEECH_ZH_TW = {
    prepare: [
      '哼哼，今天也要優雅地做生意呢。',
      '憑我一流的鑑定眼，今天肯定能大賺一筆！'
    ],
    opening: ['好了！今天也要華麗地大賺一筆喔！'],
    customer: [
      '歡迎光臨。請問您想找些什麼呢？',
      '哎呀，您可真是好眼力呢。'
    ],
    appraisalA: ['哼哼！我的鑑定眼從來不會看走眼！'],
    appraisalOther: ['這件東西的真正價值，早就在我眼底一覽無遺了呢。'],
    sold: ['非常感謝您的惠顧呢！'],
    expensive: ['哦呵呵呵！這就是本小姐的經商天賦！'],
    reject: ['真是的！竟然看不懂這件珍品的價值，真傷腦筋呢。'],
    empty: ['哎呀……已經賣完了呢，真是失禮了。'],
    zero: ['……只是今天的客人都沒什麼鑑賞眼光罷了！'],
    loss: ['奇、奇怪了……帳目怎麼對不上呢……'],
    closed: ['今天的營業就到此為止。來檢視一下帳簿吧。'],
    bought: ['真是進到了相當出色的好貨呢！'],
    repaid: ['債務又少了一截。當然，一切都在我的計畫之中喔。'],
    victory: ['終於全部還清了！這下徹底證明了我的實力！']
  };

  const AFTER_OPENING_ZH_TW = [
    '好了！我華麗的商人人生就此揭開序幕！',
    '……咳嗯。首先，得先去進點貨才行呢'
  ];

  const DEBT_CELEBRATION_ZH_TW = [
    '……終於把所有債務都還清了！',
    '哦呵呵呵！這下這間店終於名正言順地屬於我了呢！',
    '……不過，生意就這樣停在這裡未免太可惜了',
    '好不容易才守住的這間店，我要把它經營得更加氣派！',
    '累積財富、鑑定珍品，比世上任何人都更能看穿寶物的真價……',
    '接下來的目標只有一個！',
    '成為傳說中的珍品商！'
  ];

  const ENDINGS_ZH_TW = {
    ending_01: '店鋪遭沒收',
    ending_02: '驚險還清',
    ending_03: '黑市知名商人',
    ending_04: '傳說珍品商'
  };

  const MOODS_ZH_TW = {
    proud: '得意',
    happy: '微笑',
    surprised: '驚訝',
    worried: '困擾',
    angry: '不滿',
    normal: '平靜'
  };

  const SPEAKER_JA_TO_ZH_TW = {
    'リゼット': '莉潔特',
    '地の文': '旁白',
    '演出': '演出',
    '天上の声': '天界之聲',
    '老人': '老人',
    '借金取り': '討債人',
    '客': '客人',
    '客A': '客人A',
    '客B': '客人B',
    '通りすがりの客': '路過客人',
    '行商人': '行商人',
    '常連客': '常客',
    '老婆': '老婦人',
    '子ども': '孩子',
    '翼のない子ども': '沒有翅膀的孩子',
    '近隣商人': '鄰近商人',
    '使い': '使者',
    '貴族の使い': '貴族使者',
    '顔を隠した客': '蒙面訪客',
    '仮面の収集家': '面具收藏家',
    '密輸商人': '走私商人',
    '競売人': '拍賣官',
    'フードの客': '兜帽訪客'
  };

  root.I18N_ZH_TW = {
    SHELL_ZH_TW,
    PRODUCTS_ZH_TW,
    EQUIPMENT_ZH_TW,
    ROUTES_ZH_TW,
    CUSTOMERS_ZH_TW,
    CLIENT_NAME_JA_TO_ZH_TW,
    REPUTATION_ZH_TW,
    BOOMS_ZH_TW,
    SPEECH_ZH_TW,
    AFTER_OPENING_ZH_TW,
    DEBT_CELEBRATION_ZH_TW,
    ENDINGS_ZH_TW,
    MOODS_ZH_TW,
    SPEAKER_JA_TO_ZH_TW
  };
})(typeof window !== 'undefined' ? window : globalThis);
