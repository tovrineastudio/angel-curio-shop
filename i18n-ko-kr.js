'use strict';
/* Korean (South Korea / 한국어 ko-KR) localization tables for
 * 천사의 진품상 (天使の珍品商 / The Angel's Curio Cabinet).
 * Loaded alongside i18n.js by both index.html and desktop-game.html.
 */
(function (root) {
  const SHELL_KO_KR = {
    docTitle: '천사의 진품상',
    docTitleGame: '천사의 진품상｜가을 90일 경영판',
    installBtn: '앱으로 설치',
    fsRecommend: '전체 화면 플레이 권장',
    fsEnterAria: '전체 화면으로 전환',
    fsExitAria: '전체 화면 종료',
    rotatePwaTitle: '기기를 가로로 돌려 주세요',
    rotatePwaBody: '이 앱은 가로 전체 화면 플레이에 최적화되어 있습니다. 화면 회전 잠금이 켜져 있다면 해제한 뒤 기기를 가로로 돌려 주세요.',
    rotateBrowserTitle: '가로 화면 플레이를 권장합니다',
    rotateBrowserBody: '기기를 가로로 돌리면 가게 화면을 더 넓고 선명하게 보실 수 있습니다.',
    rotateDismiss: '세로 화면으로 계속 플레이',
    updateTitle: '새 버전이 준비되었습니다',
    updateBody: '저장 데이터를 그대로 유지한 채 최신 버전으로 안전하게 업데이트할 수 있습니다.',
    updateLater: '나중에',
    updateApply: '지금 업데이트',
    close: '닫기',
    offlineBadge: '오프라인 모드 (캐시 사용 중)',
    cachingBadge: '오프라인 데이터 준비 중 ({cached}/{total})',
    fsExitFailTitle: '전체 화면을 종료할 수 없습니다',
    fsExitFailBody: 'Esc 키를 누르거나 브라우저의 뒤로 가기 제스처로 전체 화면을 종료해 주세요.',
    fsIosTitle: 'iPhone 전체 화면 안내',
    fsIosBody: 'Safari의 공유 버튼(□↑)을 눌러 "홈 화면에 추가"를 선택하면 주소창 없이 전체 화면 앱처럼 실행할 수 있습니다. 지금 화면에서 그대로 플레이하셔도 괜찮습니다.',
    fsUnsupportedTitle: '전체 화면을 지원하지 않는 환경입니다',
    fsUnsupportedBody: '현재 브라우저나 표시 모드에서는 전체 화면 API를 지원하지 않습니다. 일반 화면에서도 모든 기능을 정상적으로 플레이하실 수 있습니다.',
    fsBlockedTitle: '전체 화면으로 전환할 수 없습니다',
    fsBlockedBody: '브라우저 설정이나 임베드 환경 제한으로 전체 화면 전환이 차단되었습니다. 일반 화면에서 계속 플레이해 주세요.',
    installNativeTitle: '앱으로 설치',
    installNativeSteps: ['"설치"를 누르면 홈 화면이나 앱 목록에 게임이 추가됩니다.'],
    installNativeNote: '일반 브라우저에서도 언제든지 계속 플레이할 수 있습니다.',
    installIosTitle: '홈 화면에 추가하는 방법 (iPhone / iPad)',
    installIosSteps: [
      'Safari 화면 하단(iPad는 상단)의 "공유 버튼(□↑)"을 탭합니다.',
      '메뉴를 아래로 스크롤하여 "홈 화면에 추가"를 선택합니다.',
      '오른쪽 상단의 "추가"를 탭하면 홈 화면에서 앱처럼 바로 실행할 수 있습니다.'
    ],
    installIosNote: '※ iPhone / iPad에서는 Safari와 홈 화면 앱의 저장 공간이 분리될 수 있습니다. 데이터를 옮기려면 게임 내 "설정"의 저장 데이터 내보내기/불러오기 기능을 이용해 주세요.',
    installAndroidTitle: '앱으로 설치하는 방법 (Android)',
    installAndroidSteps: [
      'Chrome 등 브라우저 오른쪽 상단의 메뉴(⋮)를 탭합니다.',
      '"앱 설치" 또는 "홈 화면에 추가"를 선택해 주세요.'
    ],
    installAndroidNote: '※ 카카오톡이나 SNS의 인앱 브라우저로 열었다면 Chrome에서 다시 열어 설치해 주세요. 설치하지 않고 브라우저에서 그대로 플레이하셔도 됩니다.',
    installUnsupportedTitle: '앱 설치 안내',
    installUnsupportedSteps: [
      '현재 브라우저나 표시 환경에서는 직접 설치 기능을 지원하지 않습니다.',
      'Google Chrome / Microsoft Edge(PC·Android) 또는 Safari(iPhone·iPad)로 열면 홈 화면이나 바탕 화면에 앱으로 추가할 수 있습니다.'
    ],
    installUnsupportedNote: '별도로 설치하지 않아도 일반 브라우저에서 모든 기능을 그대로 즐기실 수 있습니다.'
  };

  const PRODUCTS_KO_KR = {
    dust: {
      name: '천상의 깃가루',
      rarity: '보급',
      desc: '재능을 높여 준다고 전해지는 미세한 가루. 효능은 확인되지 않았다.',
      comment: '후훗, 가루의 빛깔만 봐도 진품인지 바로 알 수 있답니다.'
    },
    tear: {
      name: '천사의 눈물',
      rarity: '보급',
      desc: '잊힌 기억을 되살린다고 소문난 희미한 빛의 증류액.',
      comment: '눈물에도 품격이라는 게 있는 법이랍니다.'
    },
    feather: {
      name: '천사의 깃털',
      rarity: '일반',
      desc: '은은한 빛을 머금은 깃털. 귀족과 수집가들이 즐겨 찾는다.',
      comment: '진짜 천사의 깃털은 한눈에 알아볼 수 있어요.'
    },
    blood: {
      name: '천사의 생혈',
      rarity: '일반',
      desc: '만병통치약의 원료라고 선전되는 붉은 액체.',
      comment: '보존 상태까지 제 눈을 피할 순 없답니다.'
    },
    bone: {
      name: '날개뿌리 뼈',
      rarity: '일반',
      desc: '특수한 공예품 제작에 쓰이는 오래된 뼈 재료.',
      comment: '오래된 뼈에도 천상의 기운이 은은히 남아 있군요.'
    },
    voice: {
      name: '천사의 목소리를 담은 병',
      rarity: '진품',
      desc: '봉인된 목소리가 유리병 속에서 희미하게 울린다.',
      comment: '어설픈 흉내품이 아니에요. 진짜 울림이군요.'
    },
    halo_shard: {
      name: '오래된 광륜 조각',
      rarity: '진품',
      desc: '고대 천상 문자가 새겨진 광륜의 파편.',
      comment: '새겨진 문자의 뜻까지 전부 읽어 드리지요.'
    },
    oil: {
      name: '천상의 향유',
      rarity: '진품',
      desc: '빛을 머금은 향기가 오래도록 남는 고급 향유.',
      comment: '이 향기만으로도 가치가 고스란히 전해지는군요.'
    },
    eye: {
      name: '봉인된 천사의 눈',
      rarity: '희귀',
      desc: '삼엄한 봉인 너머에 갇혀 있는 천사의 눈.',
      comment: '이런 수준의 봉인은 아마추어가 함부로 손댈 물건이 아니랍니다.'
    },
    silver_bone: {
      name: '백은 날개뼈 표본',
      rarity: '희귀',
      desc: '은빛 광택을 띠는 정교한 날개뼈 표본.',
      comment: '이렇게 균형 잡힌 골격이야말로 일류의 증거랍니다.'
    },
    memory: {
      name: '천상의 기억 결정',
      rarity: '희귀',
      desc: '단편적인 천상의 기억이 잠들어 있는 신비한 결정.',
      comment: '이 기억을 읽어 낼 수 있는 사람은 지상에 저뿐일 거예요.'
    },
    core: {
      name: '타천사의 심핵',
      rarity: '전설',
      desc: '겹겹이 봉인이 둘러진 어두운 빛의 심핵.',
      comment: '위험하긴 하지만, 그 가치만큼은 의심할 여지가 없군요.'
    },
    ark: {
      name: '천상의 성궤',
      rarity: '전설',
      desc: '아무도 내용물을 본 적 없는 성스러운 작은 함.',
      comment: '봉인의 정교함만 봐도 넋을 잃게 되는군요.'
    },
    halo: {
      name: '잃어버린 광륜의 원형',
      rarity: '전설',
      desc: '사라진 광륜의 태초 형태를 간직한 전설의 유물.',
      comment: '그야말로 천상의 지보(至寶)로군요!'
    },
    ear: { name: '고해의 귓바퀴', rarity: '보급', desc: '', comment: '' },
    nose: { name: '향기로운 콧날', rarity: '보급', desc: '', comment: '' },
    little_finger: { name: '기도의 새끼손가락', rarity: '일반', desc: '', comment: '' },
    golden_hair: { name: '금실 유발', rarity: '일반', desc: '', comment: '' },
    nail: { name: '성스러운 손톱 조각', rarity: '일반', desc: '', comment: '' },
    tongue: { name: '침묵의 성설', rarity: '진품', desc: '', comment: '' },
    teeth: { name: '백자 치열', rarity: '진품', desc: '', comment: '' },
    skin: { name: '성피의 얇은 조각', rarity: '진품', desc: '', comment: '' },
    spinal_cord: { name: '금지된 척수', rarity: '희귀', desc: '', comment: '' },
    trapped_soul: { name: '사로잡힌 성혼', rarity: '전설', desc: '', comment: '' }
  };

  const EQUIPMENT_KO_KR = {
    shelf: { name: '진열대 증설', desc: '신규 상품 3종 해금 / 보관 한도 +8개' },
    case: { name: '잠금식 진열장', desc: '고가 상품 3종 해금 / 보관 한도 +6개' },
    cellar: { name: '지하 보관고', desc: '최상급 상품 3종 해금 / 보관 한도 +12개' },
    magnifier: { name: '황동 돋보기', desc: '모든 상품 감정비 15 → 12 G (20% 할인)' },
    book: { name: '천상 문자 해독서', desc: '광륜 조각·기억 결정·광륜 원형 감정 가능 / 고가품 판매 판단에 유리' },
    meter: { name: '광량 측정기', desc: '품질 A 참고 가치 정밀 표시 / 품질 A 축하금 +4%' },
    seal: { name: '봉인 감정대', desc: '봉인된 눈·심핵·성궤 감정 가능 / 미감정품 판매 페널티 완화' },
    sign: { name: '황동 간판', desc: '하루 방문 손님 후보 +1명' },
    ad: { name: '길모퉁이 광고판', desc: '하루 방문 손님 후보 +1명 / 중고~고가품을 찾는 손님 증가' },
    counter: { name: '고급 접객 카운터', desc: '고가 상품 구매율 상승 / 진품 이상 판매 시 팁 +6%' }
  };

  const ROUTES_KO_KR = {
    market: { name: '지상의 암시장', desc: '기본 상품을 안정적으로 취급하는 표준 입고처.' },
    peddler: { name: '날개 잃은 행상인', desc: '가격이 저렴하지만 저품질 상품 비율도 높다.' },
    auction: { name: '밀수상인의 지하 경매', desc: '값비싸지만 고품질 진품을 노려볼 수 있다.' },
    heaven: { name: '천상 밀수 루트', desc: '희귀·전설 등급 상품을 소량 취급한다.' }
  };

  const CUSTOMERS_KO_KR = {
    customer_collector: { name: '잿빛 망토의 수집가', line: '진귀한 물건 좀 보여 주시겠소.' },
    customer_researcher: { name: '장부를 안은 연구자', line: '표본의 보존 상태를 확인하고 싶습니다.' },
    customer_healer: { name: '마을 약사', line: '좋은 재료가 있다고 듣고 왔습니다.' },
    customer_noble: { name: '외투 차림의 귀족', line: '제값 하는 격조 높은 물건을 찾고 있네.' },
    customer_artisan: { name: '떠돌이 장인', line: '마감 작업에 쓸 만한 괜찮은 재료 있소?' },
    customer_seer: { name: '야시장 점술사', line: '이끌림을 따라 이 가게로 왔습니다.' },
    npc_passerby: { name: '지나가던 손님', line: '오늘은 뭐 건질 만한 물건 있나?' },
    npc_smuggler: { name: '밀수상인', line: '오늘은 손님으로 왔으니 물건 좀 구경해 볼까.' },
    npc_discount_peddler: { name: '행상인', line: '아가씨, 오늘은 내가 손님으로 들렀어.' },
    npc_regular: { name: '단골손님', line: '오늘도 가게 구경하러 들렀지.' },
    npc_grandmother: { name: '노파', line: '오늘은 좀 깎아 줄 거지?' },
    npc_neighbor_merchant: { name: '이웃 상인', line: '옆 가게 분위기 보고 잠깐 들렀어.' },
    npc_noble_messenger: { name: '귀족의 심부름꾼', line: '주인님을 위해 마땅한 물건을 찾고 있습니다.' },
    npc_return_customer: { name: '깃털을 환불한 손님', line: '이번에는 제발 얌전한 물건으로 고르고 싶군요.' },
    npc_fake_peddler: { name: '수상한 행상인', line: '' },
    npc_wingless_child: { name: '날개 없는 아이', line: '' },
    npc_covered_guest: { name: '얼굴을 가린 손님', line: '' },
    npc_masked_collector: { name: '가면 쓴 수집가', line: '' },
    npc_auctioneer: { name: '경매사', line: '' },
    npc_hooded_guest: { name: '후드를 쓴 손님', line: '' },
    npc_debt_collector: { name: '빚쟁이', line: '' }
  };

  const CLIENT_NAME_JA_TO_KO_KR = {
    '外套の貴族': '외투 차림의 귀족',
    '帳面を抱えた研究者': '장부를 안은 연구자',
    '夜市の占い師': '야시장 점술사',
    '旅の職人': '떠돌이 장인',
    '貴族の使い': '귀족의 심부름꾼'
  };

  const REPUTATION_KO_KR = {
    1: { title: '무명의 작은 가게', perkText: '표준 영업' },
    2: { title: '거리의 소문난 가게', perkText: '방문 후보 +1명' },
    3: { title: '유명 골동품당', perkText: '방문 후보 +1명 · 구매율 +3%' },
    4: { title: '왕도의 명문점', perkText: '방문 후보 +2명 · 구매율 +4% · 팁 +4%' },
    5: { title: '전설의 진품상', perkText: '방문 후보 +2명 · 구매율 +6% · 팁 +8%' }
  };

  const BOOMS_KO_KR = {
    ornaments: {
      name: '천상 장식품 유행',
      line: '요즘 귀족들 사이에서 천상 장식품이 크게 유행한다더군요.'
    },
    specimens: {
      name: '성스러운 신체 표본 유행',
      line: '연구자들이 천사의 신체 표본을 앞다투어 모으고 있는 모양이에요.'
    },
    mysticism: {
      name: '천사 신비 연구 유행',
      line: '천사의 신비를 연구하는 이들이 관련 진품을 찾고 있나 봐요.'
    },
    forbidden: {
      name: '귀족 금제품 유행',
      line: '지상의 귀족들이 금기시된 천상 유물을 은밀히 사들이고 있다더군요.'
    },
    prayer: {
      name: '신성한 기도 유행',
      line: '독실한 신도들이 성스러운 진품을 애타게 찾고 있는 모양이에요.'
    }
  };

  const SPEECH_KO_KR = {
    prepare: [
      '후훗, 오늘도 우아하게 장사해 보겠어요.',
      '일류 감정안이 있으니 오늘도 틀림없이 큰돈을 벌 수 있을 거예요!'
    ],
    opening: ['자! 오늘도 화려하게 벌어 보겠어요!'],
    customer: [
      '어서 오세요. 어떤 물건을 찾으시나요?',
      '어머, 안목이 대단하시군요.'
    ],
    appraisalA: ['후훗! 제 감정안은 단 한 번도 빗나간 적이 없답니다!'],
    appraisalOther: ['이 물건의 진가는 제 눈에 훤히 보인답니다.'],
    sold: ['구매해 주셔서 진심으로 감사드려요!'],
    expensive: ['오호호호! 이것이 바로 제 장사 수완이랍니다!'],
    reject: ['어머나! 진품의 가치를 못 알아보다니 참 곤란한 손님이군요.'],
    empty: ['어머…… 품절이네요. 이건 실례가 많았습니다.'],
    zero: ['……오늘은 그저 손님들에게 보는 눈이 없었을 뿐이에요!'],
    loss: ['이, 이상하네요…… 계산이 맞지 않아요……'],
    closed: ['오늘 영업은 여기까지예요. 장부를 확인해 볼까요.'],
    bought: ['아주 훌륭한 물건을 손에 넣었어요!'],
    repaid: ['빚이 줄어들었군요. 물론 전부 제 계산대로랍니다.'],
    victory: ['드디어 전액 상환! 제 재능을 보란 듯이 증명해 냈어요!']
  };

  const AFTER_OPENING_KO_KR = [
    '자! 저의 화려한 상인 인생이 지금부터 시작이에요!',
    '……으흠. 일단 물건부터 들여와야겠군요.'
  ];

  const DEBT_CELEBRATION_KO_KR = [
    '……드디어 빚을 전부 갚았어요!',
    '오호호호! 이제 이 가게는 명실상부 제 것이랍니다!',
    '……하지만 여기서 장사를 멈추기엔 너무 아깝잖아요.',
    '어렵게 지켜 낸 이 가게를 한층 더 근사하게 키워 보겠어요!',
    '부를 쌓고, 진품을 감정하며, 세상 누구보다 보물의 진가를 꿰뚫어 보는 상인……',
    '이제 다음 목표는 단 하나예요!',
    '전설의 진품상이 되는 것이랍니다!'
  ];

  const ENDINGS_KO_KR = {
    ending_01: '가게 몰수',
    ending_02: '간신히 완납',
    ending_03: '암시장의 명상인',
    ending_04: '전설의 진품상'
  };

  const MOODS_KO_KR = {
    proud: '득의양양',
    happy: '미소',
    surprised: '놀람',
    worried: '곤혹',
    angry: '불만',
    normal: '평온'
  };

  const SPEAKER_JA_TO_KO_KR = {
    'リゼット': '리제트',
    '地の文': '내레이션',
    '演出': '연출',
    '天上の声': '천상의 목소리',
    '老人': '노인',
    '借金取り': '빚쟁이',
    '客': '손님',
    '客A': '손님 A',
    '客B': '손님 B',
    '通りすがりの客': '지나가던 손님',
    '行商人': '행상인',
    '常連客': '단골손님',
    '老婆': '노파',
    '子ども': '아이',
    '翼のない子ども': '날개 없는 아이',
    '近隣商人': '이웃 상인',
    '使い': '심부름꾼',
    '貴族の使い': '귀족의 심부름꾼',
    '顔を隠した客': '얼굴을 가린 손님',
    '仮面の収集家': '가면 쓴 수집가',
    '密輸商人': '밀수상인',
    '競売人': '경매사',
    'フードの客': '후드를 쓴 손님'
  };

  root.I18N_KO_KR = {
    SHELL_KO_KR,
    PRODUCTS_KO_KR,
    EQUIPMENT_KO_KR,
    ROUTES_KO_KR,
    CUSTOMERS_KO_KR,
    CLIENT_NAME_JA_TO_KO_KR,
    REPUTATION_KO_KR,
    BOOMS_KO_KR,
    SPEECH_KO_KR,
    AFTER_OPENING_KO_KR,
    DEBT_CELEBRATION_KO_KR,
    ENDINGS_KO_KR,
    MOODS_KO_KR,
    SPEAKER_JA_TO_KO_KR
  };
})(typeof window !== 'undefined' ? window : globalThis);
