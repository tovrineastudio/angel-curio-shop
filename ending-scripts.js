'use strict';
// The four user-supplied formal endings. `null` speaker denotes a stage direction.
const ENDING_SCRIPTS=Object.freeze({
 ending_01:{description:'借金は返せなかった。それでも、彼女の自信だけは誰にも取り立てられない。',lines:[
  [null,'店の鐘が鳴る。借金取りが入店する。'],
  ['借金取り','……約束の日だ'],['リゼット','…………'],['借金取り','金は用意できたんだろうな？'],['リゼット','それは、その……'],['借金取り','残りの借金は、まだこれだけある'],
  [null,'借金残高：{debt} G'],['リゼット','……あと少しだったんですの'],['借金取り','約束は約束だ。店はいただく'],['リゼット','そ、そんな……！'],['借金取り','鍵を寄こしな'],
  [null,'金属製の鍵をカウンターに置く音。'],['リゼット','…………'],['借金取り','悪く思うなよ。これが地上の商売ってもんだ'],
  [null,'借金取りが立ち去る。扉が閉まる。店内が静まり返る。'],['リゼット','……私、また失敗してしまいましたのね'],['リゼット','天上でも、地上でも……'],
  [null,'短い沈黙。'],['リゼット','…………'],['リゼット','……いいえ'],['リゼット','今度こそ、商売というものが少し分かりましたわ'],['リゼット','ですから……'],['リゼット','次こそは、絶対に負けませんわ！'],
  [null,'リゼットが顔を上げる。画面がゆっくり暗転する。']
 ]},
 ending_02:{description:'残ったのはわずかな金貨と、世界で一番大切な自分の店。',lines:[
  [null,'金貨を数える音。帳簿を閉じる音。'],['借金取り','……45,000 G。確かに受け取った'],['リゼット','ふ、ふふ……'],['リゼット','当然ですわ……この私に、不可能など……'],
  ['借金取り','顔色が悪いぞ'],['リゼット','気のせいですわ……'],['借金取り','まあいい。これで借金は帳消しだ。店はあんたのものだよ'],['リゼット','……ええ'],['借金取り','じゃあな。二度とうちの世話になるなよ'],
  [null,'扉が閉まる。数秒の沈黙。'],['リゼット','…………'],['リゼット','…………助かりましたわぁ……'],[null,'リゼットがカウンターに崩れ落ちる。'],
  ['リゼット','もう……もう金貨なんて見たくありませんわ……'],[null,'店の扉の外で、客の声が聞こえる。'],['客','すみませーん。まだ営業していますか？'],['リゼット','…………'],['リゼット','……もちろんですわ！'],['リゼット','いらっしゃいませ！ 天使の珍品商へようこそ！'],
  [null,'リゼットが慌てて立ち上がる。画面暗転。']
 ]},
 ending_03:{description:'天上に見捨てられた少女は、地上で一人前の商人となった。',lines:[
  [null,'金貨袋を置く音。'],['借金取り','……確かに完済だ'],['リゼット','おーっほっほ！ 当然の結果ですわ！'],['借金取り','しかし、あのお嬢ちゃんがよくここまでやったな'],['リゼット','私の才能を甘く見ないことですわね！'],
  ['借金取り','最初は仕入れの意味すら知らなかったくせに'],['リゼット','そ、それは昔のお話ですわ！'],['借金取り','今じゃ闇市場でも、あんたの店の名前を聞くようになった'],['リゼット','まあ！ それは当然ですわ！ もっと広めてくださってよろしくてよ！'],
  ['借金取り','……相変わらずだな'],['借金取り','ただし、今度は契約書をちゃんと読めよ'],['リゼット','言われなくても分かっていますわ！！'],
  [null,'借金取りが立ち去る。店の鐘が鳴る。'],['リゼット','……ふふ'],['リゼット','この店も、ずいぶん立派になりましたわね'],['リゼット','最初はあんなに埃だらけでしたのに'],
  [null,'商品が並んだ棚をゆっくり映す。'],['リゼット','さあ、次はどんな珍品が届くのかしら！'],['リゼット','まだまだ、これからですわ！'],[null,'店内に柔らかな光が差し込む。画面暗転。']
 ]},
 ending_04:{description:'無能と呼ばれた天使は、地上で自分だけの価値を見つけた。',lines:[
  [null,'賑やかな店内のざわめき。金貨を数える音。'],['客A','あの希少品、こちらのお店でしか手に入らないそうですよ'],['客B','天上の遺物なら、まずリゼット様に見てもらえって話だ'],['リゼット','おーっほっほ！ お目が高いですわね、皆様！'],
  [null,'客が帰り、店内が静かになる。借金取りが最後の帳簿を閉じる。'],['借金取り','……完済だ。しかも、この店の繁盛ぶりときたら'],['リゼット','まだ驚くには早くてよ'],['借金取り','は？'],['リゼット','この程度で満足する私ではありませんもの！'],['借金取り','……あんた、本当に大した商人になったよ'],
  [null,'借金取りが去る。夜の静かなBGMに切り替わる。'],['リゼット','…………'],['リゼット','思えば、地上に落とされたあの日……'],['リゼット','何もかも失ったと思っていましたわ'],
  [null,'リゼットが店の商品棚を見る。'],['リゼット','けれど、ここには……私の力で見つけた宝物が、こんなにたくさん'],['リゼット','……ふふ'],[null,'リゼットが窓の外、遠い天上都市を見上げる。'],
  ['リゼット','ご覧なさい、天上の皆様'],['リゼット','私を無能と呼んだこと、後悔なさるといいですわ！'],['リゼット','才能の価値を決めるのは、あの数字ではありませんもの！'],['リゼット','この私が、それを証明して差し上げましたわ！'],
  [null,'リゼットが堂々と胸を張る。'],['リゼット','おーっほっほっほ！'],[null,'窓の向こうに天上都市が輝く。店の看板を最後に映し、ゆっくり暗転する。']
 ]}
});

const ENDING_SCRIPTS_EN=Object.freeze({
 ending_01:{description:'She could not repay the debt—yet not even the collector could repossess her pride.',lines:[
  [null,'The shop bell chimes. The debt collector steps inside.'],
  ['Debt Collector','...The promised day is here.'],['Lisette','.........'],['Debt Collector','You have the gold ready, I take it?'],['Lisette','W-Well, you see...'],['Debt Collector','You still have this much left on the books.'],
  [null,'Remaining Debt: {debt} G'],['Lisette','...I was so very close...'],['Debt Collector','A deal is a deal. The shop is ours.'],['Lisette','N-No...!'],['Debt Collector','Hand over the key.'],
  [null,'A metallic key clicks softly against the counter.'],['Lisette','.........'],['Debt Collector','No hard feelings. That is just how surface trade works.'],
  [null,'The debt collector leaves. The door clicks shut, leaving the shop in silence.'],['Lisette','...So I failed again, did I?'],['Lisette','First in the Heavens, and now on the Surface...'],
  [null,'A brief silence.'],['Lisette','.........'],['Lisette','...No.'],
  ['Lisette','This time, I finally understand a little of what commerce truly is.'],['Lisette','Therefore...'],['Lisette','Next time, I shall never lose!'],
  [null,'Lisette lifts her chin. The screen slowly fades to black.']
 ]},
 ending_02:{description:'All that remained were a handful of gold coins—and the one shop in the world that was truly hers.',lines:[
  [null,'The clink of counted gold. The heavy thud of a closing ledger.'],['Debt Collector','...45,000 G. Counted and received in full.'],['Lisette','H-Heh...'],['Lisette','Naturally... Nothing is impossible for someone of my...'],
  ['Debt Collector','You look half dead on your feet.'],['Lisette','Your imagination...'],['Debt Collector','Suit yourself. Your slate is wiped clean. The shop is all yours now.'],['Lisette','...Yes.'],['Debt Collector','Take care. Try not to end up in my ledger again.'],
  [null,'The door shuts. A few seconds of quiet.'],['Lisette','.........'],['Lisette','.........I actually survived...!'],[null,'Lisette collapses face-first onto the counter.'],
  ['Lisette','I never... want to see another gold coin again...'],[null,'Outside the door, a customer’s voice calls out.'],['Customer','Excuse me—are you still open?'],['Lisette','.........'],['Lisette','...Of course we are!'],['Lisette',"Welcome, welcome to The Angel's Curio Cabinet!"],
  [null,'Lisette scrambles upright in a fluster. Fade to black.']
 ]},
 ending_03:{description:'The girl forsaken by the Heavens stood tall on the Surface as a true merchant.',lines:[
  [null,'A heavy pouch of gold lands upon the counter.'],['Debt Collector','...Paid in full, down to the last coin.'],['Lisette','Oh-ho-ho! The only outcome worthy of me!'],['Debt Collector','Gotta hand it to you—never thought a sheltered miss like you would pull it off.'],['Lisette','Let that teach you never to underestimate my talent!'],
  ['Debt Collector','You did not even know what "wholesale stock" meant on day one.'],['Lisette','Th-That is ancient history!'],['Debt Collector','Even down in the Black Market, folks are tossing your shop’s name around now.'],['Lisette','Oh my! Why, of course they are! Do feel free to spread the word even further!'],
  ['Debt Collector','...Never change, huh.'],['Debt Collector','Just do yourself a favor and read the fine print next time.'],['Lisette','I hardly need you to remind me!!'],
  [null,'The debt collector departs. The shop bell rings brightly.'],['Lisette','...Heh.'],['Lisette','This little shop has grown rather grand, has it not?'],['Lisette','To think how dusty it was when I first arrived.'],
  [null,'The gaze drifts slowly across shelves brimming with curios.'],['Lisette','Now then—what wondrous curios will find their way here next?'],['Lisette','My story is only just beginning!'],[null,'Warm light spills across the shop floor. Fade to black.']
 ]},
 ending_04:{description:'The angel once branded incompetent discovered a worth entirely her own upon the Surface.',lines:[
  [null,'A lively murmur fills the bustling shop, accompanied by the chime of gold coins.'],['Customer A','They say this rare piece can only be found right here!'],['Customer B','When it comes to heavenly relics, everyone says to have Lady Lisette appraise it first.'],['Lisette','Oh-ho-ho! What exquisite taste you all possess!'],
  [null,'The guests depart and quiet returns. The debt collector closes the final ledger.'],['Debt Collector','...Paid in full. And look at how this place is thriving.'],['Lisette','It is far too soon to look impressed.'],['Debt Collector','Huh?'],['Lisette','You surely do not think I intend to stop here!'],['Debt Collector','...You really turned into one hell of a merchant.'],
  [null,'The debt collector leaves. Soft evening music drifts through the shop.'],['Lisette','.........'],['Lisette','When I think back to the day I was cast down to the Surface...'],['Lisette','I believed I had lost everything.'],
  [null,'Lisette gazes across the gleaming display cabinets.'],['Lisette','Yet look around me—all these treasures discovered by my own two eyes.'],['Lisette','...Heh.'],[null,'Lisette looks out the window toward the distant celestial city high above.'],
  ['Lisette','Look down and behold, citizens of the Heavens.'],['Lisette','Feel free to regret ever calling me incompetent!'],['Lisette','No mere score ever gets to decide the value of a soul’s talent!'],['Lisette','And I have proven it beyond a shadow of a doubt!'],
  [null,'Lisette draws herself up proudly.'],['Lisette','Oh-ho-ho-ho!'],[null,'Beyond the window, the celestial city glimmers. The shop signboard lingers on screen as the scene slowly fades to black.']
 ]}
});

function getEndingScript(id){
 const base=ENDING_SCRIPTS[id];
 if(!base)return null;
 if(typeof I18N!=='undefined'&&I18N.isKoKr()&&typeof window!=='undefined'&&window.STORY_KO_KR?.ENDING_SCRIPTS_KO_KR?.[id]){
  return window.STORY_KO_KR.ENDING_SCRIPTS_KO_KR[id];
 }
 if(typeof I18N!=='undefined'&&I18N.isZhTw()&&typeof window!=='undefined'&&window.STORY_ZH_TW?.ENDING_SCRIPTS_ZH_TW?.[id]){
  return window.STORY_ZH_TW.ENDING_SCRIPTS_ZH_TW[id];
 }
 if(typeof I18N!=='undefined'&&I18N.isPtBr()&&typeof window!=='undefined'&&window.STORY_PT_BR?.ENDING_SCRIPTS_PT_BR?.[id]){
  return window.STORY_PT_BR.ENDING_SCRIPTS_PT_BR[id];
 }
 if(typeof I18N!=='undefined'&&I18N.isEs()&&typeof window!=='undefined'&&window.STORY_ES?.ENDING_SCRIPTS_ES?.[id]){
  return window.STORY_ES.ENDING_SCRIPTS_ES[id];
 }
 if(typeof I18N!=='undefined'&&I18N.isEn()&&ENDING_SCRIPTS_EN[id]){
  return ENDING_SCRIPTS_EN[id];
 }
 return base;
}

