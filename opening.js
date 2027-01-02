// Opening script: dialogue and assets are separate from the management game.
// Replace each image path with the corresponding finished still when available.
const OPENING_MEDIA={
  opening_01:{image:'assets/opening_01.webp',bgm:null,se:{fall:null},label:'天上からの追放',placeholder:'白亜の天上都市。天界の正装を着たリゼットが翼を奪われ、地上へ落下していく。'},
  opening_02:{image:'assets/opening_02.webp',bgm:null,se:{market:null},label:'墜落直後の裏路地',placeholder:'闇市場に隣接する荒れた裏路地。破れた天界の正装で地面に座り、片手で身体を支えるリゼット。泥と埃に汚れた背中には短い翼の根元と包帯が残る。路地の向こうでは商人たちが商品と金貨を交換している。墜落後の静寂から、遠くの市場の喧騒が聞こえてくる。'},
  opening_03:{image:'assets/opening_03.webp',bgm:null,se:{paper:null,signature:null},label:'古い骨董店',placeholder:'天使の羽根と薬瓶が並ぶ古びた骨董店。老人が契約書を差し出す。リゼットは店に残されていた黒と深緑の豪華なゴシックドレスを着て、髪と身なりを整え、有頂天になっている。'},
  opening_04:{image:'assets/opening_04.webp',bgm:null,se:{doorOpen:null,doorClose:null},label:'翌朝の取り立て',placeholder:'前夜と同じ骨董店の翌朝。黒と深緑のゴシックドレスを着たリゼットに、強面の借金取りが契約書を突きつける。借金45,000 Gを初めて知らされたリゼットは驚愕している。'}
};
const OPENING_SCENES=[
  {id:'opening_01',act:'起',title:'追放',lines:[
    ['天上の声','才能値、基準未満。追放を執行する'],
    ['リゼット','……は？'],
    ['リゼット','はああっ！？ 何かの間違いですわ！！'],
    ['リゼット','私の鑑定能力は天上随一でしてよ！？'],
    ['リゼット','こんな判定、絶対に認めませんわーーーっ！！']
  ]},
  {id:'opening_02',act:'承',title:'地上での決意',lines:[
    ['リゼット','……なんて埃っぽい場所なのかしら'],
    ['リゼット','それにしても、皆さん、あの金属片をずいぶん大切になさるのね'],
    ['リゼット','……なるほど！'],
    ['リゼット','地上では、お金を持つ者が偉いのですわね！'],
    ['リゼット','でしたら、私が一番の大金持ちになってみせますわ！'],
    ['リゼット','おーっほっほっほ！ 私の才能を思い知らせて差し上げます！']
  ]},
  {id:'opening_03',act:'転',title:'怪しい契約',lines:[
    ['老人','ほう……商売をお始めになりたいと？'],
    ['リゼット','ええ！ 私にふさわしい立派な店を探していますの！'],
    ['老人','それでしたら、こちらはいかがでしょう。天使の珍品を専門に扱う、由緒ある骨董店でございます'],
    ['リゼット','まあ……！ この羽根、本物ですわね！'],
    ['リゼット','それに、この硝子瓶も……なかなかの逸品ですこと！'],
    ['老人','おお！ さすがお目が高い！'],
    ['リゼット','当然ですわ！ 私の鑑定眼に狂いはありませんもの！'],
    ['老人','店主ともなれば、身なりも大切でございます。こちらの衣装もお譲りいたしましょう'],
    ['リゼット','まあ！ なかなか趣味のよい衣装ですこと！'],
    ['老人','では、こちらの契約書に署名を……'],
    ['リゼット','よろしくてよ！'],
    ['リゼット','ふふん！ これで私も一国一城の主ですわね！'],
    ['老人','ええ、ええ……末永くご繁盛を……']
  ]},
  {id:'opening_04',act:'結',title:'90日の返済期限',lines:[
    ['借金取り','おい。新しい店主ってのは、あんたか？'],
    ['リゼット','ええ。何かご用かしら？'],
    ['借金取り','前の店主の借金、45,000 G。契約上、あんたが引き継いだことになってる'],
    ['リゼット','…………'],
    ['リゼット','……よんまん、ごせん？'],
    ['借金取り','返済期限は90日後だ。払えなけりゃ店は没収する'],
    ['リゼット','ちょ、ちょっとお待ちなさい！！'],
    ['リゼット','そんな話、聞いておりませんわ！'],
    ['借金取り','契約書に書いてあるだろ'],
    ['リゼット','文字が小さすぎますわ！！'],
    ['借金取り','ま、せいぜい頑張るんだな'],
    ['リゼット','…………'],
    ['リゼット','ふ、ふふふ……'],
    ['リゼット','いいでしょう！ 望むところですわ！'],
    ['リゼット','90日もあれば、45,000 Gくらい簡単に稼げますもの！'],
    ['リゼット','…………'],
    ['リゼット','……ところで'],
    ['リゼット','仕入れというのは、何をすることなのかしら？']
  ]}
];

const OPENING_MEDIA_EN={
  opening_01:{label:'Exile from the Heavens',placeholder:'A white celestial city. Clad in heavenly vestments, Lisette is stripped of her wings and cast down toward the Surface.'},
  opening_02:{label:'Back Alley After the Fall',placeholder:'A rough back alley bordering the Black Market. Lisette sits on the ground in torn celestial attire, bandages across the stubs of her wings, listening to the distant clamor of coin and trade.'},
  opening_03:{label:'The Old Curio Shop',placeholder:'A dusty antique shop lined with angel feathers and phials. An old man offers a contract while Lisette—delighted in a black-and-emerald gothic gown left in the shop—beams with pride.'},
  opening_04:{label:'The Next Morning’s Collection',placeholder:'The same shop the next morning. A gruff debt collector shoves the contract before a stunned Lisette as she learns of the 45,000 G debt for the first time.'}
};

const OPENING_SCENES_EN=[
  {id:'opening_01',act:'Act I',title:'Exile',lines:[
    ['Celestial Voice','Aptitude score: below threshold. Executing sentence of exile.'],
    ['Lisette','...Excuse me?'],
    ['Lisette','Whaaat?! There must be some mistake!!'],
    ['Lisette','My eye for appraisal is unrivaled in all the Heavens!!'],
    ['Lisette','I will never—NEVER—accept such an absurd verdict!!']
  ]},
  {id:'opening_02',act:'Act II',title:'A Vow on the Surface',lines:[
    ['Lisette','...Goodness, what an intolerably dusty place.'],
    ['Lisette','Still, everyone down here fusses terribly over those little metal disks.'],
    ['Lisette','...Aha!'],
    ['Lisette','So on the Surface, whoever commands the most gold commands the greatest respect!'],
    ['Lisette','Very well, then—I shall become the wealthiest soul of all!'],
    ['Lisette','Oh-ho-ho-ho! I shall make them regret ever doubting my talent!']
  ]},
  {id:'opening_03',act:'Act III',title:'A Curious Contract',lines:[
    ['Old Man','Oho... looking to go into business for yourself, young lady?'],
    ['Lisette','Indeed! I seek a grand establishment befitting someone of my caliber!'],
    ['Old Man','Then how about this very place? A storied curio shop specializing in angelic artifacts.'],
    ['Lisette','Oh my...! This feather is genuine!'],
    ['Lisette','And this glass phial too... quite the remarkable piece!'],
    ['Old Man','Splendid! What a discerning eye you have!'],
    ['Lisette','Naturally! My appraisal eye never errs!'],
    ['Old Man','A proper proprietor ought to dress the part, too. Do take this gown as well—on the house.'],
    ['Lisette','My word! Someone here actually possesses taste!'],
    ['Old Man','Now then, if you would just sign right here on the contract...'],
    ['Lisette','With pleasure!'],
    ['Lisette','Hmph! At last, mistress of my very own domain!'],
    ['Old Man','Yes, yes... I wish you the very longest prosperity...']
  ]},
  {id:'opening_04',act:'Act IV',title:'The 90-Day Deadline',lines:[
    ['Debt Collector','Hey. You the new shopkeeper?'],
    ['Lisette','I am. And what business have you here?'],
    ['Debt Collector','The previous owner owed 45,000 G. Per this contract, you just inherited the whole tab.'],
    ['Lisette','.........'],
    ['Lisette','...Forty-five... thousand?'],
    ['Debt Collector','You have 90 days to pay it off. Miss the deadline, and we seize the shop.'],
    ['Lisette','H-Hold everything!!'],
    ['Lisette','Nobody mentioned a word of this to me!'],
    ['Debt Collector','It’s written right there in the contract.'],
    ['Lisette','The print is far too tiny!!'],
    ['Debt Collector','Well, best of luck to you, miss.'],
    ['Lisette','.........'],
    ['Lisette','H-Heh... hehehe...'],
    ['Lisette','Very well! I accept your challenge!'],
    ['Lisette','With ninety whole days, earning a mere 45,000 G will be child’s play!'],
    ['Lisette','.........'],
    ['Lisette','...By the way...'],
    ['Lisette','What, precisely, does "buying wholesale stock" entail?']
  ]}
];

function getOpeningScene(index){
  const base=OPENING_SCENES[index];
  if(!base)return null;
  if(typeof I18N!=='undefined'&&I18N.isKoKr()&&typeof window!=='undefined'&&window.STORY_KO_KR?.OPENING_SCENES_KO_KR?.[index]){
    const media=window.STORY_KO_KR.OPENING_MEDIA_KO_KR?.[base.id]||{};
    return {...base,...window.STORY_KO_KR.OPENING_SCENES_KO_KR[index],mediaEn:media};
  }
  if(typeof I18N!=='undefined'&&I18N.isZhTw()&&typeof window!=='undefined'&&window.STORY_ZH_TW?.OPENING_SCENES_ZH_TW?.[index]){
    const media=window.STORY_ZH_TW.OPENING_MEDIA_ZH_TW?.[base.id]||{};
    return {...base,...window.STORY_ZH_TW.OPENING_SCENES_ZH_TW[index],mediaEn:media};
  }
  if(typeof I18N!=='undefined'&&I18N.isPtBr()&&typeof window!=='undefined'&&window.STORY_PT_BR?.OPENING_SCENES_PT_BR?.[index]){
    const media=window.STORY_PT_BR.OPENING_MEDIA_PT_BR?.[base.id]||{};
    return {...base,...window.STORY_PT_BR.OPENING_SCENES_PT_BR[index],mediaEn:media};
  }
  if(typeof I18N!=='undefined'&&I18N.isEs()&&typeof window!=='undefined'&&window.STORY_ES?.OPENING_SCENES_ES?.[index]){
    const media=window.STORY_ES.OPENING_MEDIA_ES?.[base.id]||{};
    return {...base,...window.STORY_ES.OPENING_SCENES_ES[index],mediaEn:media};
  }
  if(typeof I18N!=='undefined'&&I18N.isEn()&&OPENING_SCENES_EN[index]){
    const media=OPENING_MEDIA_EN[base.id]||{};
    return {...base,...OPENING_SCENES_EN[index],mediaEn:media};
  }
  return base;
}

