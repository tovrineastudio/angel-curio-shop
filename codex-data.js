// Curio encyclopedia manuscript Ver.2. Display-only; never used by the economy.
// Keys are permanent product IDs, independent of the shelf or page order.
const CODEX_MANUSCRIPT={
 dust:{number:1,category:'天上の残滓',stars:1,description:[
  '天使の翼から剥がれ落ちたと伝えられる、淡い光を帯びた微細な粉末。',
  '古くから才能を高める霊薬の材料として取引されてきたが、その効能を裏付ける確かな記録はない。',
  '天上由来の珍品としては流通量が多く、駆け出しの鑑定士が最初に手にする標本の一つでもある。'],
  memo:'才能が粉を振りかけるだけで手に入るなら、天上の試験なんて必要ありませんわね',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 tear:{number:2,category:'天上の霊液',stars:1,description:[
  '天使の涙を蒸留したものと伝えられる、微かな光を宿す液体。',
  '失われた記憶を呼び覚ますという言い伝えがあり、古い文献には、これを一滴口にした者が遠い過去の夢を見たという逸話も残る。',
  'しかし、それが液体の作用によるものなのか、飲み手の思い込みなのかは明らかになっていない。'],
  memo:'天使も泣くのか、ですって？ もちろんですわ。泣くほどの価値がある出来事なら、ですけれど',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 feather:{number:3,category:'天使の身体遺物',stars:2,description:[
  '天使の翼から抜け落ちたとされる一枚の羽根。',
  '白い羽軸には淡い光が宿り、見る角度によって金色の輝きを帯びることがある。',
  '貴族や収集家の間では幸運を招く装飾品として人気が高い。一方、古い記録には、持ち主のいない羽根から夜更けに泣き声が聞こえたという奇妙な逸話も残されている。'],
  memo:'美しい羽根でしょう？ もっとも、元の持ち主まで美しかったとは限りませんけれど',
  acquisition:['地上の闇市場','墜翼者の行商人','通常イベントN03では、選択肢Bで品質B以上を確認して購入した場合に鑑定済みとして登録される','店舗拡張は不要']},
 blood:{number:4,category:'天上の霊液',stars:2,description:[
  '天使の血液を保存したと称される、赤い光沢を持つ液体。',
  '古くから万能薬の材料として喧伝されてきたが、実際の薬効については疑問が残る。',
  '長期間保存しても凝固しにくい標本があり、それを天上由来の証拠とする説もある。しかし、特殊な調合によって再現された模造品ではないかという異論も根強い。'],
  memo:'万能薬ですって？ 万能という言葉を使う商人ほど、まず疑ってかかるべきですわ',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 bone:{number:5,category:'天使の身体遺物',stars:2,description:[
  '天使の翼を支えていたと伝えられる、特殊な形状の骨。',
  '地上の生物には見られない独特の湾曲を持つとされ、古い工房ではその構造を模した祭具や装飾品が制作されていたという。',
  '真贋の判定には形状だけでなく、骨の表面に残る微かな光の反応を慎重に調べる必要がある。'],
  memo:'翼を支えていた骨ですもの。見た目以上に働き者だったのでしょうね',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 voice:{number:6,category:'封印された天上現象',stars:3,description:[
  '天使の声を硝子瓶の内部に封じ込めたとされる珍品。',
  '耳を近づけると、かすかな旋律や囁きに似た音が聞こえることがあるという。',
  'それが祝福の歌なのか、祈りなのか、あるいは助けを求める声なのか。記録によって証言は異なり、その正体は明らかになっていない。',
  '栓を開けた場合に何が起こるのかについても、信頼できる鑑定記録は存在しない。'],
  memo:'声を瓶に閉じ込めるなんて、ずいぶん強引な保存方法ですわね。鑑定する側の苦労も考えていただきたいものです',
  acquisition:['地上の闇市場','墜翼者の行商人','密輸商人の地下競売','展示棚の増設が必要']},
 halo_shard:{number:7,category:'天上の聖遺物',stars:3,description:[
  'かつて天使の頭上に浮かんでいた光輪の一部とされる、金属とも結晶ともつかない破片。',
  '表面には古い天上文字が刻まれているが、その意味を正確に読み取れる者は少ない。',
  '光輪は天使の位階を示すものだったという説があるものの、破片だけで元の持ち主を特定することはできない。',
  '欠けた状態でも微かな光を放つ標本は、収集家の間で高く評価される。'],
  memo:'欠けていても光輪は光輪。完全なものばかりに価値があると思うのは、浅はかですわ',
  acquisition:['地上の闇市場','墜翼者の行商人','密輸商人の地下競売','展示棚の増設が必要','鑑定には「天上文字の解読書」が必要']},
 oil:{number:8,category:'天上の霊液',stars:3,description:[
  '柔らかな光と甘い香りを宿す、天上由来と伝えられる香油。',
  '布にわずかに染み込ませるだけで、長時間ほのかな香りが残るという。',
  '古い儀式では祝福や清めに用いられたとされるが、その正確な製法は伝わっていない。',
  '容器にも精巧な装飾が施されている場合があり、香油そのものだけでなく、保存瓶の意匠を重んじる収集家も存在する。'],
  memo:'良い香りですわね。けれど、香りに惑わされて価値を見誤るほど、私は未熟ではありませんわ',
  acquisition:['地上の闇市場','墜翼者の行商人','密輸商人の地下競売','展示棚の増設が必要']},
 eye:{number:9,category:'封印された身体遺物',stars:4,description:[
  '厳重な封印が施された硝子容器に収められた、天使のものと伝えられる眼球。',
  '深い青色の虹彩は、光の当たり方によって生きているかのような輝きを見せる。',
  '持ち主を失ってなお周囲を見つめ続けるという伝承があり、展示中に視線を感じたと訴える者も少なくない。',
  '封印を解くことは推奨されず、鑑定には専用の設備と慎重な取り扱いが求められる。'],
  memo:'……こちらを見ていますわね。結構ですわ。鑑定される側にも、鑑定士の腕前をよく見ていただきましょう',
  acquisition:['密輸商人の地下競売','天上の密輸ルート','鍵付き展示ケースが必要','鑑定には「封印鑑定台」が必要','特別イベントS04では、選択肢Aで封印強化・鑑定済み処理が行われた場合に図鑑登録される']},
 silver_bone:{number:10,category:'天使の身体遺物',stars:4,description:[
  '銀白色の輝きを帯びた、翼骨の精巧な標本。',
  '通常の翼骨とは異なる光沢を持ち、角度によっては磨かれた金属のように見えるという。',
  '古い収集記録では位階の高い天使に由来するものとされていたが、その説を裏付ける確かな証拠はない。',
  '保存状態のよい標本は少なく、骨格そのものの造形美からも高く評価される。'],
  memo:'骨まで美しいとは、天使というものもなかなか捨てたものではありませんわね',
  acquisition:['密輸商人の地下競売','天上の密輸ルート','鍵付き展示ケースが必要']},
 memory:{number:11,category:'天上の記憶媒体',stars:4,description:[
  '天上の記憶が結晶化したと伝えられる、透明度の高い珍品。',
  '光にかざすと、内部に風景や人影のような模様が浮かび上がることがあるという。',
  'それが実際の記憶なのか、見る者の想像が映し出されたものなのかについては議論が絶えない。',
  '表面に古い天上文字が残る標本もあり、鑑定には専門的な解読技術が求められる。'],
  memo:'記憶まで商品になるなんて、地上の商売は本当に奥が深いですわね。もっとも、私の記憶には値段など付けられませんけれど',
  acquisition:['密輸商人の地下競売','天上の密輸ルート','鍵付き展示ケースが必要','鑑定には「天上文字の解読書」が必要','特別イベントS05では、選択肢Aで鑑定済みの品質Aを購入した場合に図鑑登録される']},
 core:{number:12,category:'禁忌の身体遺物',stars:5,description:[
  '堕天使の内部から取り出されたと伝えられる、暗い輝きを宿す心核。',
  '表面には厳重な封印が施され、近づいた者によって異なる反応を見せるという報告がある。',
  'それが生命を支えていた器官なのか、堕落の際に生じた別種の結晶なのかは判明していない。',
  '天上でも地上でも扱いを忌避されたという記録が残されており、希少性だけでなく、その危険性からも厳重な管理が求められる。'],
  memo:'堕ちた者の心、ですか。天上では忌むべき品なのでしょうけれど、価値を決めるのは天上だけではありませんわ',
  acquisition:['天上の密輸ルート','地下保管庫が必要','鑑定には「封印鑑定台」が必要']},
 ark:{number:13,category:'天上の聖遺物',stars:5,description:[
  '天上の古い儀式で用いられたと伝えられる、精巧な装飾が施された小さな聖櫃。',
  '内部には重大な秘密が収められていると語られるが、その中身を確かめたという信頼できる記録は見つかっていない。',
  '櫃そのものにも希少な材質と高度な加工技術が用いられているとされ、内容物の真偽とは別に、工芸品としても極めて高い価値を持つ。'],
  memo:'中身が分からないから価値がない？ 逆ですわ。未知であることにも、立派な価値があるのです',
  acquisition:['天上の密輸ルート','地下保管庫が必要','鑑定には「封印鑑定台」が必要']},
 halo:{number:14,category:'天上の原初聖遺物',stars:5,description:[
  '現存する光輪の意匠よりも古い形状を伝える、伝説的な天上遺物。',
  'その構造には複雑な天上文字と幾重もの装飾が組み込まれており、現在の鑑定技術でもすべてを読み解くことは難しい。',
  'かつて光輪は、天使の位階や天上における役割を示していたという説がある。',
  'もしこの遺物が本物であるならば、天上が定めてきた価値の仕組みそのものを知る手掛かりになるかもしれない。'],
  memo:'光輪が価値を決めるのではありませんわ。価値を見抜ける者が、光輪の真価を決めるのです',
  acquisition:['天上の密輸ルート','地下保管庫が必要','鑑定には「天上文字の解読書」が必要']},
 ear:{number:15,category:'天使の身体遺物',stars:1,description:[
  '天使の頭部から切り離されたと伝えられる、白磁のように滑らかな片耳の標本。',
  '天上では、天使は人々の祈りだけでなく、口に出せない罪の告白にも耳を傾けるとされている。',
  'そのため、耳殻には聞き届けた秘密が残されているという俗説がある。',
  'しかし、標本そのものから声や音が聞こえたという確かな記録はなく、実際には繊細な形状と保存状態が鑑定価値を左右する。'],
  memo:'秘密を聞きすぎた耳、ですか。お気の毒に。商売をするなら、聞かなかったふりをする技術も必要ですわ',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 nose:{number:16,category:'天使の身体遺物',stars:1,description:[
  '天使の顔から採取されたと称される、鼻梁を中心とした小さな保存標本。',
  'ごく一部の標本からは、花や香草に似た微かな芳香が漂うという。',
  '古い商人の記録には、天使は罪や偽りを匂いによって識別できたと記されているが、その能力を裏付ける証拠はない。',
  '香りを再現した模造品も多く、外見だけでなく、採取面や保存処理の痕跡も慎重に調べる必要がある。'],
  memo:'嘘の匂いが分かる鼻ですって？ それが本当なら、地上の商人たちはずいぶん困るでしょうね',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 little_finger:{number:17,category:'天使の身体遺物',stars:2,description:[
  '祈りを捧げる姿勢のまま保存されたと伝えられる、天使の小指。',
  '細い指には地上の人間には見られない独特の関節構造があり、祈祷に用いられた個体には微かな光が残るという。',
  '貴族の間では、小指を装飾箱に収めて家門の守護品とする風習があったとされる。',
  'ただし、祈りを叶える力が宿るという主張については、鑑定上の根拠が見つかっていない。'],
  memo:'指一本で祈りが叶うなら、ずいぶんお手軽な奇跡ですわね。もっとも、値段までお手軽とは限りませんけれど',
  acquisition:['地上の闇市場','店舗拡張は不要']},
 golden_hair:{number:18,category:'天使の毛髪遺物',stars:2,description:[
  '天使の頭髪を束ねたとされる、金糸のような輝きを持つ毛髪標本。',
  '一本一本が極めて細く、光の当たり方によって金色から淡い白銀色へと色合いを変えることがある。',
  'かつて天上では、切り落とした髪を地上へ持ち出すことが禁じられていたという伝承が残る。',
  'その真偽は不明だが、装飾品や刺繍の材料として需要があり、特に長さと光沢が揃った束は高く評価される。'],
  memo:'髪まで売り物になるなんて、天使も気の休まる暇がありませんわね。……私の髪には触れないでくださいまし',
  acquisition:['墜翼者の行商人','店舗拡張は不要']},
 nail:{number:19,category:'天使の硬質組織',stars:2,description:[
  '天使の指先から採取されたとされる、半透明の爪の小片。',
  '薄い標本であっても微かな輝きを保ち、角度によって内部に細い光の筋が現れることがある。',
  '古い記録では、天使が地上に触れた証しとして爪を保存する習慣があったとされる。',
  '指そのものを保存した遺物とは異なり、爪の標本では透明度、欠損の少なさ、表面に残る微細な紋様が鑑定の対象となる。'],
  memo:'爪の先まで神聖だなんて、天使という肩書きも大したものですわ。問題は、本当にそれだけの価値があるかどうかですけれど',
  acquisition:['地上の闇市場','墜翼者の行商人','店舗拡張は不要']},
 tongue:{number:20,category:'封印された身体遺物',stars:3,description:[
  'かつて祝福の言葉を紡いだと伝えられる、天使の舌を保存した標本。',
  '厳重な保存容器の中では、表面に刻まれた細かな紋様がときおり淡く輝くという。',
  '天使の声を封じた瓶とは異なり、こちらは発声に用いられた身体器官そのものとされる。',
  '舌を失った天使が二度と祝福を告げられなくなるという伝承もあるが、確かな記録は残されていない。'],
  memo:'沈黙にも値段が付くのですわね。余計なことを喋らずに済むなら、案外悪くない取引かもしれませんわ',
  acquisition:['墜翼者の行商人','密輸商人の地下競売','展示棚の増設が必要']},
 teeth:{number:21,category:'天使の硬質組織',stars:3,description:[
  '天使のものと伝えられる歯を、精巧な標本台に並べて保存した一品。',
  '白磁を思わせる滑らかな表面と、地上の人間とは異なる微細な形状が特徴とされる。',
  '天使は地上の食物を必要としないという伝承があるため、歯がどのような役割を果たしていたのかについては諸説ある。',
  '骨格標本とは異なり、歯の標本は一本ごとの摩耗や生え替わりの痕跡から、元の持ち主について推測できる点が珍重される。'],
  memo:'食事をしない天使にも歯があるなんて、不思議ですわね。もっとも、天上には噛みつきたくなるような相手もおりますけれど',
  acquisition:['密輸商人の地下競売','展示棚の増設が必要']},
 skin:{number:22,category:'天使の皮膚遺物',stars:3,description:[
  '天使の身体から採取されたと称される、薄い皮膚を保存した標本。',
  '光を透かすと、地上の生物には見られない繊細な模様が浮かび上がることがあるという。',
  '古い鑑定記録には、天使の皮膚には傷が残らないという記述がある一方、切除された標本には明確な採取痕が認められるものもある。',
  'その矛盾は、標本の真贋や天使の身体に関する研究で、長く議論の対象となっている。'],
  memo:'傷つかないはずの皮膚に、切り取られた跡がある。……伝承というものは、時々ずいぶん都合よくできていますわね',
  acquisition:['密輸商人の地下競売','展示棚の増設が必要']},
 spinal_cord:{number:23,category:'禁忌の神経遺物',stars:4,description:[
  '天使の脊柱内部から取り出されたと伝えられる、細長い神経組織の保存標本。',
  '翼骨やその他の骨格遺物とは異なり、こちらは身体の働きを伝える組織と考えられている。',
  '一部の記録には、保存容器に触れた者が、自分の背中に存在しない翼の感覚を覚えたという報告が残る。',
  'その現象が神経組織に由来するものなのか、封印の影響なのかは判明していない。',
  '採取経緯に不明な点が多く、地下の収集家の間でも取り扱いを避ける者がいる。'],
  memo:'翼を動かしていたのは骨だけではありませんものね。……触れてもいないのに、背中がむずむずするのは気のせいかしら',
  acquisition:['密輸商人の地下競売','天上の密輸ルート','鍵付き展示ケースが必要']},
 trapped_soul:{number:24,category:'禁忌の霊的遺物',stars:5,description:[
  '天使の魂そのものを封じ込めたと伝えられる、極めて希少な封印容器。',
  '内部には明確な形を持たない淡い光が漂い、ときおり人影にも似た輪郭を結ぶという。',
  '天上の記憶結晶が記憶の断片を保存したものとされるのに対し、こちらは持ち主の存在そのものを留めていると主張されている。',
  'しかし、魂というものを地上の鑑定技術で証明する手段は存在せず、容器の中に意識が残っているかどうかも定かではない。',
  '天上の存在さえも所有物として扱おうとする地上の商取引を象徴する品として、一部の収集家から熱狂的に求められている。'],
  memo:'魂にまで値札を付けるなんて、地上の商人は恐ろしいですわね。……けれど、その価値を決める権利まで、買い手に渡した覚えはありませんわ',
  acquisition:['天上の密輸ルート','地下保管庫が必要']}
};
const CODEX_RARITY_LABELS=['一般','上等','珍品','希少','伝説'];
const CODEX_RARITY_LABELS_EN=['Common','Fine','Curio','Rare','Legendary'];

const CODEX_MANUSCRIPT_EN={
 dust:{
  category:'Celestial Remnant',
  description:[
   'A fine, faintly luminous powder said to have flaked away from angelic wings.',
   'Long traded as an ingredient for elixirs said to sharpen aptitude, though no reliable record confirms any such effect.',
   'As one of the most widely circulated curios of celestial origin, it is often the very first specimen a novice appraiser handles.'
  ],
  memo:'If aptitude could be acquired simply by dusting oneself with powder, the celestial examinations would hardly have been necessary.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 tear:{
  category:'Celestial Elixir',
  description:[
   'A dimly glowing liquid purported to be distilled from angelic tears.',
   'Folklore claims it awakens lost memories; older chronicles speak of drinkers dreaming vividly of long-forgotten years.',
   'Whether that owes to any true property of the liquid or merely to the drinker’s suggestibility remains unresolved.'
  ],
  memo:'Do angels weep, you ask? Of course we do—provided the occasion is genuinely worth the trouble.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 feather:{
  category:'Angelic Anatomical Relic',
  description:[
   'A single plume said to have been shed from an angel’s wing.',
   'Its pale shaft carries a gentle luminescence that shifts toward gold depending on the angle of light.',
   'Prized among nobles and collectors as a charm of good fortune, though older records whisper of masterless feathers weeping softly late at night.'
  ],
  memo:'A lovely feather, is it not? Though I cannot vouch that its former owner was half as lovely.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','Registered as appraised in Normal Event N03 when inspected (Grade B+) via Choice B','No shop expansion required']
 },
 blood:{
  category:'Celestial Elixir',
  description:[
   'A crimson liquid with a subtle sheen, peddled as preserved angelic blood.',
   'Touted for centuries as a panacea ingredient, yet its actual medicinal merit remains doubtful.',
   'Some specimens resist coagulation even after long storage—cited by believers as proof of heavenly origin, though skeptics suspect alchemical counterfeits.'
  ],
  memo:'A panacea, indeed? The moment a merchant utters the word "cure-all," you ought to start suspecting them.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 bone:{
  category:'Angelic Anatomical Relic',
  description:[
   'An unusually shaped bone believed to have anchored an angel’s wing.',
   'Its distinct curvature is unseen in terrestrial creatures, inspiring old workshops to copy its lines for ritual tools and ornaments.',
   'Authentication requires inspecting not only the silhouette, but also the faint luminous response clinging to the bone’s surface.'
  ],
  memo:'A bone that bore the weight of wings. Hardly glamorous, yet far harder-working than it looks.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 voice:{
  category:'Sealed Celestial Phenomenon',
  description:[
   'A curio said to hold an angel’s voice sealed inside a glass phial.',
   'Hold it near your ear, and you may catch a faint melody or something akin to a whisper.',
   'Accounts disagree on whether it is a hymn of blessing, a prayer, or a plea for help—its true nature remains unknown.',
   'No trustworthy appraisal record exists regarding what happens if the stopper is pulled.'
  ],
  memo:'Stuffing a voice into a bottle is a rather heavy-handed method of preservation. One might spare a thought for the appraiser.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler',"Smugglers' Auction",'Requires Extra Display Shelves']
 },
 halo_shard:{
  category:'Celestial Sacred Relic',
  description:[
   'A shard neither wholly metal nor crystal, believed to have broken from a halo once suspended above an angel’s brow.',
   'Ancient Celestial Script is engraved across its surface, though few living souls can read its meaning accurately.',
   'Some theorize halos denoted angelic rank, yet a lone fragment can never identify its former bearer.',
   'Specimens that still emit a soft glow despite being chipped fetch high regard among collectors.'
  ],
  memo:'Chipped or not, a halo remains a halo. How shallow to imagine only intact objects possess worth.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler',"Smugglers' Auction",'Requires Extra Display Shelves','Appraisal requires Celestial Cipher Tome']
 },
 oil:{
  category:'Celestial Elixir',
  description:[
   'A fragrant oil of supposed heavenly provenance, glowing softly with a sweet aroma.',
   'Even a single drop soaked into cloth is said to leave a delicate scent lingering for hours.',
   'Old rites reportedly used it for blessing and purification, though its true preparation has been lost.',
   'Its phials are often exquisitely wrought; many collectors value the vessel’s artistry as highly as the oil itself.'
  ],
  memo:'A pleasant scent, certainly. Yet I am scarcely green enough to let perfume cloud my valuation.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler',"Smugglers' Auction",'Requires Extra Display Shelves']
 },
 eye:{
  category:'Sealed Anatomical Relic',
  description:[
   'An eyeball attributed to an angel, housed inside a heavily sealed glass vessel.',
   'Its deep blue iris catches the light with an unsettlingly lifelike brilliance.',
   'Legends say it continues watching its surroundings long after losing its owner, and many visitors complain of feeling its gaze during display.',
   'Breaking the seal is strongly discouraged; proper appraisal demands specialized gear and utmost care.'
  ],
  memo:'...It is staring right at me. Very well—let the specimen observe a master appraiser at work.',
  acquisition:["Smugglers' Auction",'Celestial Smugglers','Requires Locked Display Case','Appraisal requires Seal Appraisal Bench','Registered in Special Event S04 when reinforced & appraised via Choice A']
 },
 silver_bone:{
  category:'Angelic Anatomical Relic',
  description:[
   'An exquisite wing-bone specimen gleaming with a silvery-white luster.',
   'Unlike ordinary wing bones, its sheen resembles burnished metal from certain angles.',
   'Old collection ledgers attributed such specimens to high-ranking angels, though concrete proof is lacking.',
   'Well-preserved examples are rare and prized as much for their sculptural elegance as for their lineage.'
  ],
  memo:'Lovely down to the very marrow. Perhaps angels are not entirely without redeeming qualities.',
  acquisition:["Smugglers' Auction",'Celestial Smugglers','Requires Locked Display Case']
 },
 memory:{
  category:'Celestial Memory Medium',
  description:[
   'A remarkably clear crystal said to be a solidified fragment of heavenly memory.',
   'Held against the light, silhouettes of landscapes or figures sometimes shimmer within.',
   'Scholars still debate whether these visions are genuine recollections or mere projections of the viewer’s imagination.',
   'Certain specimens retain archaic Celestial Script along their facets, demanding specialist cipher work to appraise.'
  ],
  memo:'Even memories turned into merchandise—surface commerce truly knows no bounds. Though no coin could ever buy mine.',
  acquisition:["Smugglers' Auction",'Celestial Smugglers','Requires Locked Display Case','Appraisal requires Celestial Cipher Tome','Registered in Special Event S05 when purchased as appraised Grade A via Choice A']
 },
 core:{
  category:'Forbidden Anatomical Relic',
  description:[
   'A darkly gleaming core rumored to have been extracted from a fallen angel.',
   'Layered seals cover its surface, yet observers report it reacting differently depending on who draws near.',
   'Whether it once sustained life or crystallized during the moment of falling remains unknown.',
   'Shunned in both the Heavens and the Surface alike, it demands strict containment for its peril as much as its rarity.'
  ],
  memo:'The heart of one who fell, is it? Detested above, no doubt—yet the Heavens do not hold a monopoly on judging value.',
  acquisition:['Celestial Smugglers','Requires Underground Vault','Appraisal requires Seal Appraisal Bench']
 },
 ark:{
  category:'Celestial Sacred Relic',
  description:[
   'A small, intricately ornamented reliquary said to have served in ancient celestial ceremonies.',
   'Rumors insist a momentous secret sleeps inside, yet no verifiable record confirms anyone has ever looked within.',
   'Crafted from rare materials with masterwork filigree, the coffer commands immense value as an art object regardless of its contents.'
  ],
  memo:'Worthless because its contents are unknown? Quite the opposite—mystery itself carries a princely price.',
  acquisition:['Celestial Smugglers','Requires Underground Vault','Appraisal requires Seal Appraisal Bench']
 },
 halo:{
  category:'Primordial Celestial Relic',
  description:[
   'A legendary relic preserving a halo design far older than any surviving form.',
   'Intricate Celestial Script and layered ornamentation weave through its ring—even modern appraisal methods struggle to decode it completely.',
   'Some claim halos once signified both rank and office in the Heavens.',
   'If genuine, this artifact may hold the key to how the Heavens themselves defined worth.'
  ],
  memo:'A halo does not dictate worth. It is the one with eyes to judge who determines a halo’s true value.',
  acquisition:['Celestial Smugglers','Requires Underground Vault','Appraisal requires Celestial Cipher Tome']
 },
 ear:{
  category:'Angelic Anatomical Relic',
  description:[
   'A single ear specimen, smooth as white porcelain, purported to have been severed from an angel.',
   'In the Heavens, angels are said to listen not only to prayers, but also to unspoken confessions of guilt.',
   'Popular superstition therefore claims the ear still harbors overheard secrets.',
   'No verified record reports sound ever emerging from one; appraisal rests upon delicate contour and preservation.'
  ],
  memo:'An ear that heard too many secrets? How unfortunate. In trade, knowing how to pretend one heard nothing is an essential skill.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 nose:{
  category:'Angelic Anatomical Relic',
  description:[
   'A small preserved specimen centering on the nasal bridge, allegedly taken from an angelic face.',
   'A rare handful emit a faint aroma reminiscent of blossoms or wild herbs.',
   'Old merchant journals claim angels could scent sin and falsehood, though no proof supports the tale.',
   'Perfumed counterfeits abound; appraisers must scrutinize the excision plane and preservation marks with care.'
  ],
  memo:'A nose that smells out lies? If that were true, half the merchants on the Surface would be out of business overnight.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 little_finger:{
  category:'Angelic Anatomical Relic',
  description:[
   'An angel’s little finger preserved in the delicate curve of prayer.',
   'Its slender joints differ subtly from mortal anatomy, and specimens said to have served in devotion retain a faint glow.',
   'Nobles once kept such fingers in jeweled caskets as household talismans.',
   'No appraisal evidence, however, supports claims that it grants prayers.'
  ],
  memo:'A miracle granted by a single pinky? How wonderfully convenient—though the price tag is seldom quite so modest.',
  acquisition:['Surface Black Market','No shop expansion required']
 },
 golden_hair:{
  category:'Angelic Hair Relic',
  description:[
   'A bundled lock of hair shining like spun gold, said to have been shorn from an angel.',
   'Each strand is gossamer-fine, shifting from rich gold to pale silver depending on the light.',
   'Tradition holds that bringing shorn celestial hair down to the Surface was once strictly forbidden.',
   'Whatever the truth, artisans prize matched, lustrous locks for jewelry and fine embroidery.'
  ],
  memo:'Even hair turned into stock—angels truly get no peace. ...And kindly keep your hands off mine.',
  acquisition:['Fallen-Wing Peddler','No shop expansion required']
 },
 nail:{
  category:'Angelic Hard Tissue',
  description:[
   'A translucent shard of fingernail said to have been clipped from an angel’s fingertip.',
   'Even paper-thin fragments keep a faint sheen, revealing slender threads of light within when tilted.',
   'Old chronicles mention a custom of preserving such parings as proof an angel had touched the Surface.',
   'Unlike whole-finger relics, nail specimens are judged by clarity, completeness, and microscopic surface markings.'
  ],
  memo:'Sacred down to the very nail parings—what a grandiose title "angel" is. Whether it merits the price is another matter entirely.',
  acquisition:['Surface Black Market','Fallen-Wing Peddler','No shop expansion required']
 },
 tongue:{
  category:'Sealed Anatomical Relic',
  description:[
   'A preserved tongue attributed to an angel who once spoke words of blessing.',
   'Within its heavy containment vessel, fine markings along the surface occasionally glimmer.',
   'Unlike a bottled voice, this relic purports to be the very organ of speech itself.',
   'Lore whispers that an angel deprived of their tongue can never utter a blessing again, though no firm record endures.'
  ],
  memo:'So even silence commands a price. If it spares me from listening to drivel, that hardly sounds like a bad bargain.',
  acquisition:['Fallen-Wing Peddler',"Smugglers' Auction",'Requires Extra Display Shelves']
 },
 teeth:{
  category:'Angelic Hard Tissue',
  description:[
   'A set of teeth attributed to an angel, neatly arranged upon an ornate specimen mount.',
   'Notable for a porcelain-smooth enamel and subtle contours unlike human dentition.',
   'Because angels are said to require no mortal food, scholars endlessly debate what purpose such teeth served.',
   'Unlike skeletal pieces, individual wear and replacement marks let appraisers speculate about the original bearer.'
  ],
  memo:'Strange that beings who never dine still possess teeth. Mind you, there were plenty of faces in the Heavens I would gladly have bitten.',
  acquisition:["Smugglers' Auction",'Requires Extra Display Shelves']
 },
 skin:{
  category:'Angelic Dermal Relic',
  description:[
   'A thin strip of preserved skin claimed to have been taken from an angel.',
   'Held before a lamp, delicate patterns unknown to terrestrial biology appear faintly across the membrane.',
   'Old treatises insist angelic skin can never be scarred—yet excised specimens clearly display cutting marks.',
   'That contradiction remains a lasting point of contention in both authentication and anatomical scholarship.'
  ],
  memo:'Unscarred skin bearing neat excision marks... Folklore has a curious habit of remembering only what is convenient.',
  acquisition:["Smugglers' Auction",'Requires Extra Display Shelves']
 },
 spinal_cord:{
  category:'Forbidden Neural Relic',
  description:[
   'A slender neural specimen reportedly drawn from within an angel’s spine.',
   'Unlike wing bones or skeletal artifacts, this tissue is thought to have transmitted bodily motion.',
   'Some records note that people who touch the vessel experience the phantom sensation of wings upon their own backs.',
   'Whether that stems from the tissue itself or from the seal remains unknown.',
   'Given the murky circumstances of its harvest, even seasoned underground collectors hesitate to handle it.'
  ],
  memo:'It took more than bone alone to move those wings... Why is my back prickling when I have not even touched the jar?',
  acquisition:["Smugglers' Auction",'Celestial Smugglers','Requires Locked Display Case']
 },
 trapped_soul:{
  category:'Forbidden Spiritual Relic',
  description:[
   'An extraordinarily rare containment vessel rumored to imprison an angel’s soul itself.',
   'A shapeless pale radiance drifts inside, occasionally coalescing into the faint outline of a figure.',
   'Where a Celestial Memory Crystal holds mere fragments of recollection, this relic claims to hold the bearer’s very existence.',
   'Yet terrestrial appraisal has no means of proving what a soul is, nor whether any consciousness remains within.',
   'Coveted feverishly by certain collectors as the ultimate emblem of surface commerce claiming even heavenly beings as property.'
  ],
  memo:'Slapping a price tag even on a soul—how terrifyingly brazen surface merchants are. ...Still, I never granted any buyer the right to decide its worth.',
  acquisition:['Celestial Smugglers','Requires Underground Vault']
 }
};

function getCodexEntry(id){
 const base=CODEX_MANUSCRIPT[id];
 if(!base)return null;
 if(typeof I18N!=='undefined'&&I18N.isKoKr()&&typeof window!=='undefined'&&window.STORY_KO_KR?.CODEX_MANUSCRIPT_KO_KR?.[id]){
  return {...base,...window.STORY_KO_KR.CODEX_MANUSCRIPT_KO_KR[id]};
 }
 if(typeof I18N!=='undefined'&&I18N.isZhTw()&&typeof window!=='undefined'&&window.STORY_ZH_TW?.CODEX_MANUSCRIPT_ZH_TW?.[id]){
  return {...base,...window.STORY_ZH_TW.CODEX_MANUSCRIPT_ZH_TW[id]};
 }
 if(typeof I18N!=='undefined'&&I18N.isPtBr()&&typeof window!=='undefined'&&window.STORY_PT_BR?.CODEX_MANUSCRIPT_PT_BR?.[id]){
  return {...base,...window.STORY_PT_BR.CODEX_MANUSCRIPT_PT_BR[id]};
 }
 if(typeof I18N!=='undefined'&&I18N.isEs()&&typeof window!=='undefined'&&window.STORY_ES?.CODEX_MANUSCRIPT_ES?.[id]){
  return {...base,...window.STORY_ES.CODEX_MANUSCRIPT_ES[id]};
 }
 if(typeof I18N!=='undefined'&&I18N.isEn()&&CODEX_MANUSCRIPT_EN[id]){
  return {...base,...CODEX_MANUSCRIPT_EN[id]};
 }
 return base;
}

function codexRarityLabel(stars){
 const idx=Math.max(0,Math.min(4,(Number(stars)||1)-1));
 if(typeof I18N!=='undefined'&&I18N.isKoKr()&&typeof window!=='undefined'&&window.STORY_KO_KR?.CODEX_RARITY_LABELS_KO_KR){
  return window.STORY_KO_KR.CODEX_RARITY_LABELS_KO_KR[idx]||window.STORY_KO_KR.CODEX_RARITY_LABELS_KO_KR[0];
 }
 if(typeof I18N!=='undefined'&&I18N.isZhTw()&&typeof window!=='undefined'&&window.STORY_ZH_TW?.CODEX_RARITY_LABELS_ZH_TW){
  return window.STORY_ZH_TW.CODEX_RARITY_LABELS_ZH_TW[idx]||window.STORY_ZH_TW.CODEX_RARITY_LABELS_ZH_TW[0];
 }
 if(typeof I18N!=='undefined'&&I18N.isPtBr()&&typeof window!=='undefined'&&window.STORY_PT_BR?.CODEX_RARITY_LABELS_PT_BR){
  return window.STORY_PT_BR.CODEX_RARITY_LABELS_PT_BR[idx]||window.STORY_PT_BR.CODEX_RARITY_LABELS_PT_BR[0];
 }
 if(typeof I18N!=='undefined'&&I18N.isEs()&&typeof window!=='undefined'&&window.STORY_ES?.CODEX_RARITY_LABELS_ES){
  return window.STORY_ES.CODEX_RARITY_LABELS_ES[idx]||window.STORY_ES.CODEX_RARITY_LABELS_ES[0];
 }
 if(typeof I18N!=='undefined'&&I18N.isEn()){
  return CODEX_RARITY_LABELS_EN[idx]||CODEX_RARITY_LABELS_EN[0];
 }
 return CODEX_RARITY_LABELS[idx]||CODEX_RARITY_LABELS[0];
}

