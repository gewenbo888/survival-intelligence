import type { Bilingual } from "./framework";

export type Figure = {
  id: string;
  name: Bilingual;
  pinyin?: string;
  role: Bilingual;
  years: Bilingual;
  bio: Bilingual;            // 2-4 sentences
  contribution: Bilingual;   // why they matter to the survival-intelligence frame
  glyph: string;
};

export const LIU_BANG_FIGURES: Figure[] = [
  {
    id: "liu-bang",
    name: { en: "Liu Bang", zh: "刘邦" },
    pinyin: "Liú Bāng",
    role: { en: "Coalition leader; founding emperor of Han", zh: "联盟领袖；汉朝开国皇帝（汉高祖）" },
    years: { en: "256 – 195 BCE", zh: "前 256 – 前 195" },
    bio: {
      en: "Born to a peasant family in Pei county. A minor patrol officer who became the leader of an anti-Qin uprising and, after four years of civil war, the first emperor of Han. Plain-spoken, credited by his own ministers as not particularly gifted in any single skill — and yet the only one who could hold the coalition together.",
      zh: "出身沛县平民。曾任亭长，反秦起兵，四年内战之后成为汉朝开国皇帝。言语朴拙——其臣下亲口承认，他在任何一项具体本事上都不算出众——然而他是唯一能把联盟黏合起来的人。",
    },
    contribution: {
      en: "Demonstrated that survival intelligence is a coordination problem, not a heroic one. He delegated the things he could not do, listened to the people who could, and protected the alliance from his own pride.",
      zh: "他展示出：『生存智能』是一个协同问题——不是英雄问题。他把自己做不到的事委托出去，听那些做得到的人说话，并保护联盟不被他自己的尊严摧毁。",
    },
    glyph: "汉",
  },
  {
    id: "xiang-yu",
    name: { en: "Xiang Yu", zh: "项羽" },
    pinyin: "Xiàng Yǔ",
    role: { en: "Chu hegemon; Liu Bang's principal rival", zh: "楚霸王；刘邦主要对手" },
    years: { en: "232 – 202 BCE", zh: "前 232 – 前 202" },
    bio: {
      en: "Aristocratic descendant of the Chu generals; physically commanding, militarily brilliant, charismatic. Won most battles against Liu Bang. Lost the war.",
      zh: "楚国名将之后，魁梧勇武，军事天才，富感召力。与刘邦交战常胜其多——却输了战争。",
    },
    contribution: {
      en: "The case study in heroic idealism that fails to scale: distrustful of advisors, unable to share credit, prone to symbolic punishment, and terminally unable to convert tactical victory into institutional control.",
      zh: "他是『英雄式理想』在尺度上失败的案例：疑谋士、不愿分功、好施象征性惩罚——也终于无法把战术胜利转化为制度控制。",
    },
    glyph: "楚",
  },
  {
    id: "xiao-he",
    name: { en: "Xiao He", zh: "萧何" },
    pinyin: "Xiāo Hé",
    role: { en: "Chief minister; institutional architect", zh: "丞相；制度架构师" },
    years: { en: "d. 193 BCE", zh: "卒于前 193" },
    bio: {
      en: "When Liu Bang's army entered the Qin capital Xianyang, while others looted treasure, Xiao He looted the imperial archives — the maps, registers, and laws. Han governance was built on what he saved.",
      zh: "刘邦军入咸阳，别人去抢宝物——萧何却去抢秦廷档案：图籍、户籍、律令。汉代治理建立在他抢出来的那一摞文书之上。",
    },
    contribution: {
      en: "The example of long-term thinking embodied in a single act: the choice between gold and paperwork. The paperwork won the war.",
      zh: "长期思维体现于单一动作的范例：黄金与文书之间，他选了文书。文书赢得了那场战争。",
    },
    glyph: "萧",
  },
  {
    id: "han-xin",
    name: { en: "Han Xin", zh: "韩信" },
    pinyin: "Hán Xìn",
    role: { en: "Military commander", zh: "军事统帅" },
    years: { en: "c. 231 – 196 BCE", zh: "约前 231 – 前 196" },
    bio: {
      en: "Once so poor he survived on alms; once forced to crawl between a butcher's legs to avoid a fight. Rejected by Xiang Yu, recruited by Liu Bang on Xiao He's emphatic recommendation. Conquered five kingdoms in three years.",
      zh: "曾贫到乞食，曾忍胯下之辱。被项羽弃之不用，因萧何强荐而归刘邦——三年内夺五国。",
    },
    contribution: {
      en: "Demonstrates the cost of failing to absorb talent. Xiang Yu had Han Xin first; reading him as low-status, he could not see what Xiao He saw.",
      zh: "示范了不能吸纳人才的代价。韩信本先在项羽帐下——项羽以其出身视之，看不见萧何所看见者。",
    },
    glyph: "韩",
  },
  {
    id: "zhang-liang",
    name: { en: "Zhang Liang", zh: "张良" },
    pinyin: "Zhāng Liáng",
    role: { en: "Strategic advisor", zh: "谋略家（子房）" },
    years: { en: "c. 250 – 186 BCE", zh: "约前 250 – 前 186" },
    bio: {
      en: "Aristocratic, classically educated, the rare advisor whose counsel Liu Bang accepted unquestioningly. Architect of decisive maneuvers including the breakup of Xiang Yu's coalition and the eventual surrender at Gaixia.",
      zh: "出身贵族，受古典教养。刘邦不加质疑而采纳其计谋——少有的一位。包括分化项羽联盟、终在垓下迫降项羽，皆出其手。",
    },
    contribution: {
      en: "The advisor as load-bearing institution. Liu Bang's adaptability depended on having someone he trusted to model the situation more carefully than he could.",
      zh: "谋士作为承重的『制度』。刘邦的适应能力，依赖一位他信得过、能比他更细致地建模局势的人。",
    },
    glyph: "良",
  },
  {
    id: "lu-zhi",
    name: { en: "Empress Lü", zh: "吕雉" },
    pinyin: "Lǚ Zhì",
    role: { en: "Empress and de facto regent", zh: "皇后；事实上的摄政" },
    years: { en: "c. 241 – 180 BCE", zh: "约前 241 – 前 180" },
    bio: {
      en: "Married Liu Bang when he was an obscure local officer. Survived imprisonment by Xiang Yu. After Liu Bang's death, ran the empire for fifteen years and stabilized the dynasty long enough for the institutions to take root.",
      zh: "嫁刘邦时，他还是无名小吏。曾被项羽俘三年。刘邦死后，吕后实际执政十五年，把汉朝稳住到制度生根。",
    },
    contribution: {
      en: "The transition layer. Founders die; institutions need a custodian. The first decade after Liu Bang's death is when the Han order could most easily have unraveled — and didn't.",
      zh: "过渡层。开国者会死——制度需要一位守护者。刘邦之后的第一个十年，是汉序最易瓦解之时——而它没有瓦解。",
    },
    glyph: "吕",
  },
  {
    id: "fan-zeng",
    name: { en: "Fan Zeng", zh: "范增" },
    pinyin: "Fàn Zēng",
    role: { en: "Xiang Yu's chief advisor", zh: "项羽主要谋士" },
    years: { en: "277 – 204 BCE", zh: "前 277 – 前 204" },
    bio: {
      en: "Repeatedly counseled Xiang Yu to kill Liu Bang at the Hongmen Banquet and elsewhere. Repeatedly ignored. Driven away after a successful intelligence operation by Chen Ping made Xiang Yu suspect him.",
      zh: "屡次劝项羽于鸿门或他处除掉刘邦——屡次被无视。后陈平用反间计，项羽疑之，范增愤而出走。",
    },
    contribution: {
      en: "The tragedy of unheeded advice. A coalition is only as strong as the leader's willingness to be corrected.",
      zh: "不被采纳的劝告之悲剧。联盟的强度，止于其领导者愿意被纠正的程度。",
    },
    glyph: "范",
  },
  {
    id: "chen-ping",
    name: { en: "Chen Ping", zh: "陈平" },
    pinyin: "Chén Píng",
    role: { en: "Counselor and intelligence specialist", zh: "谋士；情报专家" },
    years: { en: "d. 178 BCE", zh: "卒于前 178" },
    bio: {
      en: "Defected from Xiang Yu to Liu Bang. Engineered the disinformation operation that broke trust between Xiang Yu and Fan Zeng — arguably the single most consequential covert action of the Chu-Han contest.",
      zh: "由楚奔汉。其反间计破坏项羽与范增之间的信任——可能是楚汉之争中最具决定意义的一次暗中行动。",
    },
    contribution: {
      en: "The case for adverse selection: Liu Bang's coalition kept absorbing what Xiang Yu's coalition kept rejecting.",
      zh: "逆向选择的案例：项羽联盟丢出去的人——刘邦联盟一一接住。",
    },
    glyph: "平",
  },
];

export type Episode = {
  id: string;
  year: number;            // BCE as negative
  title: Bilingual;
  body: Bilingual;          // 1-2 paragraphs
  dimensions: string[];     // matches framework.ts ids
};

export const LIU_BANG_EPISODES: Episode[] = [
  {
    id: "qin-fall",
    year: -209,
    title: { en: "Stranded escort, missed deadline", zh: "护送途中误期" },
    body: {
      en: "Liu Bang, a low-ranking patrol officer, is escorting conscripted laborers to the Qin emperor's mausoleum. Some escape on the road. Under Qin law, missing the deadline with a depleted party is itself a capital offense. He frees the rest, hides in the mountains, and only later joins the rebellion. The decisive trait here is not heroism — it is the willingness to abandon a sunk asset (his career) once the situation has changed.",
      zh: "刘邦时为亭长，押送徭役赴骊山。途中数人逃亡——按秦法，误期且人不足，本身已是死罪。他遂释余众，亡于芒砀之间，事后方加入反抗。决定性的品质，并非英勇——而是当局势已变，愿意舍弃沉没的资产（他的前途）。",
    },
    dimensions: ["adaptability", "realism"],
  },
  {
    id: "xianyang",
    year: -206,
    title: { en: "Entry into Xianyang — three articles, no looting", zh: "入咸阳——约法三章，秋毫无犯" },
    body: {
      en: "Reaching the Qin capital first, Liu Bang faces a choice. Standard practice for a victorious army is plunder. Instead, on advice from Zhang Liang and others, he proclaims three articles of law (death for murder, punishment for injury and theft) — abolishes the rest of Qin's punitive code, seals the treasury, and waits for Xiang Yu. The Qin populace, who had reason to dread incoming armies, instead support him.",
      zh: "他先入咸阳。常理：胜军劫掠。在张良等建议下，他与百姓约法三章——杀人者死，伤人及盗抵罪——尽除秦苛法，封存府库，候项羽至。本应惧怕新军的秦民，反为之归心。",
    },
    dimensions: ["realism", "long-term", "flexibility"],
  },
  {
    id: "hongmen",
    year: -206,
    title: { en: "The Hongmen Banquet — surviving by deference", zh: "鸿门宴——以谦顺求生" },
    body: {
      en: "Xiang Yu, with five times Liu Bang's force, summons him. Fan Zeng arranges for him to be killed during the banquet. Liu Bang attends with a small entourage, performs full-throated submission, and slips out under cover of needing the latrine. Many heroes would have refused to come, or would have come and refused to bow. Liu Bang lives because he is not committed to looking unbowed.",
      zh: "项羽兵力五倍于刘邦，召之赴会。范增设伏欲杀。刘邦从微数人而往，俯首极卑——又借如厕而走。许多英雄会拒往，或往而不肯卑——刘邦活下来，正因为他不执着于看上去不曾屈过。",
    },
    dimensions: ["realism", "adaptability"],
  },
  {
    id: "han-xin-recruit",
    year: -206,
    title: { en: "Xiao He chases Han Xin", zh: "萧何月下追韩信" },
    body: {
      en: "Han Xin, unrecognized in Liu Bang's camp, walks out one night. Xiao He rides through the dark to bring him back, then forces Liu Bang into a public ceremony to appoint him supreme commander. Liu Bang, who had not understood Han Xin's value, accepts. The decisive thing is not the talent but the institutional path that lets a noticing-Xiao-He override a not-noticing-Liu-Bang.",
      zh: "韩信在刘邦帐下不被识，月下出走。萧何夜驰追回，并迫刘邦行隆重之拜将礼。刘邦原不识韩信之能——但他接受了。关键之物不是『发现的人才』，而是那条让『识人之萧何』压过『未识人之刘邦』的制度通道。",
    },
    dimensions: ["coordination", "adaptability"],
  },
  {
    id: "negotiation",
    year: -203,
    title: { en: "The Hong Canal treaty — and breaking it", zh: "鸿沟之盟——及其反悔" },
    body: {
      en: "After years of war, Liu Bang and Xiang Yu agree to divide the empire at the Hong Canal. Xiang Yu, considering it concluded, withdraws east. Liu Bang, on advice that this is a unique opportunity to destroy a half-disengaged army, breaks the treaty and pursues. The episode is morally hard. It is also instructive about the trade-off survival-realism imposes: long-term peace required not honoring the present truce.",
      zh: "战久，二人议以鸿沟为界，分天下。项羽以为局已定，引兵东归。刘邦在谋士之劝下，以『此一时之机不可再得』为由，背盟急追。此节在道义上为难，但也清楚地呈现出生存现实主义所强加的取舍：长久之和平，要求不遵守眼前的停战。",
    },
    dimensions: ["realism", "long-term"],
  },
  {
    id: "gaixia",
    year: -202,
    title: { en: "Gaixia — encirclement and the songs of Chu", zh: "垓下——四面楚歌" },
    body: {
      en: "Xiang Yu's force is encircled. To break the will of his troops, Han soldiers — many of them former Chu soldiers — sing Chu songs in the night. Xiang Yu hears them and concludes Han has already conquered Chu. The defeat is psychological as much as military: a coalition that knows your songs has already absorbed your people.",
      zh: "项羽被围垓下。汉军中多有楚人。夜里齐歌楚声——项羽闻之，以为楚地尽失。这一败既是军事的，也是心理的：一支联盟若已会唱你的歌——它已收下了你的人。",
    },
    dimensions: ["coordination", "realism"],
  },
  {
    id: "rule-light",
    year: -202,
    title: { en: "Light governance — the deliberate moderation", zh: "轻徭薄赋——有意的节制" },
    body: {
      en: "Han rule begins with explicitly reduced taxes and labor service, mild law, and forbearance toward former Chu nobility. The motive is not generosity but recognition: an exhausted population will not tolerate another iteration of Qin. Long-term legitimacy is purchased with deliberate short-term restraint.",
      zh: "汉初施政，明文轻徭薄赋、宽刑减罚、容旧楚贵。动机不是慷慨——是认清：一个已耗尽的国民，不会再忍受第二次秦。长期合法性，需以刻意的短期节制来购买。",
    },
    dimensions: ["long-term", "flexibility"],
  },
];

export const SELF_ASSESSMENT_QUOTE: Bilingual = {
  en: "In strategy from a hundred li away, I am no match for Zhang Liang. In stabilizing the state and feeding the army, I am no match for Xiao He. In leading a million troops to certain victory, I am no match for Han Xin. These three are exceptional. The reason I won the empire is that I could employ them; the reason Xiang Yu lost it is that he could not employ even Fan Zeng.",
  zh: "夫运筹策帷帐之中，决胜于千里之外，吾不如子房；填国家，抚百姓，给馈饷，不绝粮道，吾不如萧何；连百万之军，战必胜，攻必取，吾不如韩信。三者皆人杰，吾能用之，此吾所以取天下也。项羽有一范增而不能用，此其所以为我擒也。",
};
