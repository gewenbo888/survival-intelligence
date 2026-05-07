import type { Bilingual } from "./framework";

export type Diaspora = {
  id: string;
  name: Bilingual;
  shortName: Bilingual;
  origin: Bilingual;
  range: Bilingual;       // approximate temporal range
  glyph: string;
  hue: string;
  thesis: Bilingual;      // one sentence — why this case is in the comparison
  body: Bilingual;        // 4-6 paragraphs
  institutions: { name: Bilingual; explain: Bilingual }[];   // 3-5 named institutions
  dimensions: string[];   // ids of framework dimensions exemplified
  pitfalls: Bilingual;    // important honest note about what the case is NOT evidence for
};

export const DIASPORAS: Diaspora[] = [
  {
    id: "jewish",
    name: { en: "Jewish diaspora institutions", zh: "犹太离散制度" },
    shortName: { en: "Jewish", zh: "犹太" },
    origin: { en: "Judea (Roman destruction of the Second Temple, 70 CE) and earlier dispersions", zh: "犹大地（罗马毁第二圣殿，公元 70 年）及更早的离散" },
    range: { en: "70 CE – present (with antecedents back to the Babylonian exile, 6th c. BCE)", zh: "公元 70 年至今（其先声可溯至公元前 6 世纪巴比伦之囚）" },
    glyph: "ℵ",
    hue: "#446ba0",
    thesis: {
      en: "A community without a state for nearly two millennia maintained legal, educational, and communal continuity through textual canonization and decentralized self-governance.",
      zh: "一支近两千年没有国家的群体，通过经典文本的成文化与去中心化的自治，维持了法律、教育与社群层面的延续。",
    },
    body: {
      en: "After the destruction of the Second Temple in 70 CE removed the priestly and sacrificial center of Jewish religious life, leadership migrated to scholarly courts in places like Yavneh and, later, Babylonia. Over the next half millennium, the Mishnah and the two Talmuds (Jerusalem and Babylonian) compiled and codified rabbinic law, ethics, and lore in a way that made the corpus portable: it could be carried, copied, taught anywhere a community settled.\n\nLocal governance ran through the kahal (community council), responsible for taxation, charity, dispute resolution, and representation before non-Jewish authorities. The kahal coordinated with rabbinical courts (beit din) for civil and religious matters. When attacked, expelled, or pressured to convert, communities did not have to reinvent these structures: they had a standard kit of institutions to plug into a new place.\n\nEducation was treated as obligation rather than luxury. Compulsory literacy among Jewish men predated state-run schooling in most of Europe by centuries — driven by the religious requirement to read scripture and study commentary. The beit midrash (study house) was a shared institutional form across regions.\n\nFinancial life was shaped by exclusion. Restricted from owning land and from many guild-controlled trades in much of Europe, Jewish communities concentrated in long-distance commerce and credit, fields where literacy, written contracts, and trans-local kin networks were more valuable than territorial title. The institutional advantages were a response to legal disadvantage, not an essential trait.\n\nThe decentralization itself was a survival feature. No single library, court, or population center could be lost in a way that erased the tradition. The Inquisition could destroy the community of Spain in 1492 without ending the corpus — Sephardic learning regrouped in Amsterdam, Salonika, the Ottoman lands. The Holocaust murdered six million people; the institutional forms survived because they had never been concentrated in one place.\n\nThe modern story diverges, with the founding of Israel in 1948 returning state sovereignty to one part of the diaspora. The pre-modern thousand-year experiment in stateless institutional continuity is what is most relevant to a study of survival intelligence.",
      zh: "公元 70 年第二圣殿被毁，剥去了犹太宗教生活的祭司与献祭中心。领导权随之迁往雅夫内、稍后巴比伦的学者法庭。其后五百年间，《密西拿》与两部《塔木德》（耶路撒冷与巴比伦）将拉比律法、伦理与传说成文化——其结果是这部文本库变得可携带：可被抄写、被携往任何社群定居之处。\n\n地方治理通过 kahal（社群议会）运作，负责征税、济贫、争端裁决与对非犹太当局的代表。Kahal 与拉比法庭（beit din）协同处理民事与宗教事务。每当遭袭、被驱逐或被迫改宗，社群无须从头发明这些结构——他们有一套标准的制度套件，可在新地方插上即用。\n\n教育被视为义务，而非奢侈。在欧洲大部分地区，犹太男性的强制识字早于国家学校制度数百年——其动力来自必须阅读经文与研读注释的宗教要求。Beit midrash（学屋）是跨区域共享的制度形式。\n\n金融生活由排斥所塑造。在欧洲许多地方，犹太社群被禁有土地，被排斥于多数行会管制的行业之外——遂集中于长距离贸易与信贷：在这些领域里，识字、书面契约与跨地的亲族网络，比领土凭据更值钱。这些制度上的优势，是对法律上劣势的回应——而非某种本质属性。\n\n去中心化本身就是生存机制。没有任何单一的图书馆、法庭或人口中心可被一击而失，从而抹去整个传统。1492 年异端裁判所摧毁了西班牙的犹太社群，却未能断其文本库——塞法迪学统在阿姆斯特丹、萨洛尼卡、奥斯曼领土上重组。大屠杀杀害了六百万人，制度形式却仍存——因为它从未集中于一处。\n\n近代之后，1948 年以色列建国——使离散的一部分人重新获得国家主权。然而对『生存智能』的研究而言，最具参考价值的，是在『无国之千年』里所做的那一场制度连续性的实验。",
    },
    institutions: [
      {
        name: { en: "Kahal — community council", zh: "Kahal — 社群议会" },
        explain: {
          en: "Local self-governing body that handled taxation, welfare, education, and external representation. Form was portable and reproduced wherever Jews settled.",
          zh: "地方自治机构，负责征税、福利、教育与对外代表。形式可移植，在每一处定居地都可被复制。",
        },
      },
      {
        name: { en: "Beit din — rabbinical court", zh: "Beit din — 拉比法庭" },
        explain: {
          en: "Three-judge court applying halakha (Jewish law) to civil and religious disputes. Provided dispute resolution where state courts were unavailable, hostile, or unaffordable.",
          zh: "三名拉比组成的法庭，依据 halakha（犹太法）处理民事与宗教争端。在国家法庭缺席、敌意或费用过高之处提供裁决。",
        },
      },
      {
        name: { en: "Beit midrash — study house", zh: "Beit midrash — 学屋" },
        explain: {
          en: "Open study space, often attached to a synagogue. Served as both school and ongoing seminar — knowledge transmission as a daily institutional habit.",
          zh: "开放的学习场所，常附于会堂。既是学校，也是不断进行的研讨——把知识传承作为日常制度习惯。",
        },
      },
      {
        name: { en: "Responsa literature", zh: "答覆文献（responsa）" },
        explain: {
          en: "Centuries of written rabbinic answers to community questions. Created a precedent system for Jewish law without a centralized supreme court.",
          zh: "数百年间，拉比对社群提问的成文答覆。在没有中央最高法院的情况下，构建出一套犹太法的判例体系。",
        },
      },
      {
        name: { en: "Shtadlanut — pragmatic representation", zh: "Shtadlanut — 务实代表" },
        explain: {
          en: "Practice of designated intermediaries pleading the community's case before non-Jewish rulers. A clear-eyed adaptation to lacking sovereignty.",
          zh: "由指定的中间人在非犹太统治者面前为社群辩护的做法。是对『无主权』状态的清醒适应。",
        },
      },
    ],
    dimensions: ["coordination", "memory", "flexibility", "long-term"],
    pitfalls: {
      en: "This case is evidence about institutions, not about individuals or biology. Achievements that have been associated with Jewish communities at various times — disproportionate Nobel laureate counts, financial network density, scholarly output — are best read as outputs of these institutional conditions and of the particular constraints communities operated under, not as evidence of innate group differences. Conspiratorial framings (\"controls X\", \"runs Y\") are factually wrong and ethically toxic; they have killed millions of people and have no place here.",
      zh: "这个案例的证据，是关于制度的——不是关于个人或生物学的。在不同时期被与犹太社群相联系的某些成就——在诺贝尔奖名单中的占比、金融网络密度、学术产出——最好理解为上述制度条件与社群所处特定约束的输出，而不是某种内在群体差异的证据。阴谋论式的框架（『犹太人控制 X』『犹太人操纵 Y』）在事实上是错的，在伦理上是毒的——它们杀死过千千万万人——在此无立足之地。",
    },
  },
  {
    id: "armenian",
    name: { en: "Armenian diaspora networks", zh: "亚美尼亚离散网络" },
    shortName: { en: "Armenian", zh: "亚美尼亚" },
    origin: { en: "Armenian highlands; intensified after 1604 Shah Abbas deportation and 1915 genocide", zh: "亚美尼亚高原；1604 年阿巴斯一世大迁徙、1915 年种族灭绝之后大量扩散" },
    range: { en: "16th c. CE – present", zh: "公元 16 世纪至今" },
    glyph: "Ա",
    hue: "#9b4422",
    thesis: {
      en: "A merchant nation engineered long-distance trade networks held together by family firms, a shared liturgical script, and a single autocephalous church.",
      zh: "一支商业民族，靠家族企业、共享的礼仪文字与一所自主教会，构建出能跨越远距的贸易网络。",
    },
    body: {
      en: "After Shah Abbas I deported tens of thousands of Armenians to New Julfa near Isfahan in 1604, the resettled merchant community built a remarkable trans-imperial trade network. New Julfan firms operated branches and partners in Venice, Amsterdam, Marseille, Madras, Manila, and Tibet — coordinating through standardized commercial correspondence, written in Armenian script using a shorthand system shared only among trusted houses.\n\nThe Armenian Apostolic Church, autocephalous since the 4th century, provided a single ecclesiastical authority that traveled with the diaspora. The church acted as register of births, marriages, and inheritance — services normally provided by a state. The script (invented by Mesrop Mashtots c. 405 CE specifically to translate scripture) became the technology of cohesion: a person born in Smyrna and a person born in Madras could trust written instructions in a shared liturgical alphabet.\n\nThe second great dispersion was catastrophic — the genocide of 1915 in Ottoman territories killed over a million people and ended the historical concentration of Armenians in Anatolia. The institutions, however, again proved portable. Armenian schools, churches, and benevolent associations were re-established in Beirut, Aleppo, Cairo, Marseille, Boston, Buenos Aires, and Los Angeles within a generation.\n\nThe pattern is not unique to Armenians, but the New Julfa case is one of the clearest examples in the historical record of a non-state actor running a long-distance trading network successfully against — and inside — multiple competing empires.",
      zh: "1604 年，沙阿阿巴斯一世将数万亚美尼亚人迁至伊斯法罕附近的『新朱尔法』。这群被重新安置的商人，建起了一张跨帝国的贸易网络：新朱尔法的家族商号在威尼斯、阿姆斯特丹、马赛、马德拉斯、马尼拉、西藏皆设分号或合伙人——依靠标准化的商业通信、以亚美尼亚字母与一套仅在可信家族之间共享的速记体系来协调。\n\n亚美尼亚使徒教会自公元 4 世纪起即自主，为离散群体提供了一个随其而行的统一教权。教会担任出生、婚姻、继承之登记——这些通常由国家提供的服务。其文字（约公元 405 年由梅斯罗布·马什托茨为翻译经文而发明）成了凝聚力的技术：在士麦那出生的人与在马德拉斯出生的人，可以信任以共享礼仪字母写下的书面指示。\n\n第二次大离散是灾难性的——1915 年奥斯曼境内的种族灭绝杀害逾百万人，终结了亚美尼亚人在安纳托利亚的历史性聚居。然而其制度再一次证明可移植：亚美尼亚学校、教堂与慈善协会，一代之内即在贝鲁特、阿勒颇、开罗、马赛、波士顿、布宜诺斯艾利斯、洛杉矶重建。\n\n这一模式并非亚美尼亚独有——但新朱尔法案例是史上最清晰的范例之一：一个非国家行为者，在多个相互竞争的帝国之间——也在它们内部——成功地经营了一张长距离贸易网络。",
    },
    institutions: [
      { name: { en: "New Julfan family firms",        zh: "新朱尔法家族商号" }, explain: { en: "Multi-generational partnerships with branches across Eurasia, governed by written contracts and standardized accounting.", zh: "多代合伙制，跨欧亚设分号，依书面契约与标准化会计治理。" } },
      { name: { en: "Armenian Apostolic Church",      zh: "亚美尼亚使徒教会" }, explain: { en: "Single autocephalous authority providing registry and identity services across diaspora.", zh: "单一的自主教会，跨离散群体提供登记与身份认同服务。" } },
      { name: { en: "Mesropian script",               zh: "梅斯罗布字母" },     explain: { en: "Purpose-built alphabet from c. 405 CE; technology for trust at distance.", zh: "约公元 405 年专为译经而造的字母；远距离信任的技术。" } },
      { name: { en: "Hometown associations",          zh: "同乡会（compatriotic unions）" }, explain: { en: "Post-genocide mutual-aid bodies organized by Anatolian town of origin.", zh: "种族灭绝之后，按安纳托利亚原籍城镇组织的互助团体。" } },
    ],
    dimensions: ["coordination", "memory", "flexibility"],
    pitfalls: {
      en: "Genocide is not a stress test that reveals 'fitness'. The Armenian case is evidence that institutions can survive catastrophe, not that catastrophe is good for institutions. The mass-murder of 1915 was an irreplaceable loss; the survival of forms is consolation, not vindication.",
      zh: "种族灭绝不是揭示『适者』的压力测试。亚美尼亚案例所证明的，是制度可以在灾难中存活——而非灾难对制度有益。1915 年的大屠杀是无可替代的损失；制度形式的存活是慰藉——不是为之辩护。",
    },
  },
  {
    id: "parsi",
    name: { en: "Parsi (Zoroastrian) communities of India", zh: "印度帕西（琐罗亚斯德）社群" },
    shortName: { en: "Parsi", zh: "帕西" },
    origin: { en: "Zoroastrian Persia; migration to Gujarat, c. 8th–10th centuries CE", zh: "波斯琐罗亚斯德教徒；约公元 8–10 世纪迁居古吉拉特" },
    range: { en: "c. 8th c. CE – present", zh: "约公元 8 世纪至今" },
    glyph: "𐬀",
    hue: "#bd5d2c",
    thesis: {
      en: "A small religious minority that survived in India for a millennium by negotiating tightly defined accommodations with successive host polities.",
      zh: "一支极少数的宗教群体，凭借与历代东道政权所达成的一份份定义明确的安排，在印度延续千年。",
    },
    body: {
      en: "The Parsi community arrived in coastal Gujarat from Persia after the Arab conquest. The legendary 'Qissa-i Sanjan' records the negotiated terms of settlement with the local Hindu ruler — adoption of local language, dress conventions, restraint in ceremonial weapons, in exchange for permission to retain religious practice. Whether the specific story is historical or symbolic, it captures the operating logic.\n\nUnder British rule from the 18th century, Parsis became disproportionately represented in shipping, banking, and industry — figures like Jamsetji Tata effectively built modern Indian industry from this position. Demographically the community has always been tiny (now well under 100,000 worldwide). Structurally it punched well above weight by combining tightly defined identity boundaries (orthodox endogamy, fire temples, calendar ritual) with extreme civic openness (Indian patriotism, English-language education, philanthropic visibility).\n\nThe Parsi case illustrates a particular survival pattern: explicit terms with the host society, conservative interior, generous exterior. It is not a model that scales without trade-offs — current demographic decline is a real cost of strict endogamy — but the institutional design has held a distinct community visible and intact across roughly twelve centuries of Indian history.",
      zh: "阿拉伯征服波斯之后，帕西人渡海来到古吉拉特沿海。传奇的《Qissa-i Sanjan》记录了他们与当地印度教统治者所议的安置条件——采纳本地语言与服饰、节制礼仪武器，以换取保留宗教生活的许可。不论具体故事是史实还是象征，它捕捉到的，是这一群体的运行逻辑。\n\n18 世纪英国治下，帕西人在航运、银行与工业中占有的比例远超人口。塔塔（Jamsetji Tata）等人事实上从这一位置上建起了印度的现代工业。在人口上他们始终极少（如今全球不到十万）。在结构上他们却大大超出体量——靠的是把『紧定义的身份边界』（正统的内婚、火祠、节日仪礼）与『极开放的公民性』（印度爱国心、英语教育、公开慈善）结合起来。\n\n帕西案例展示了一种特殊的生存模式：与东道社会明文约定、对内保守、对外慷慨。它不是一种可无代价扩展的模式——目前的人口下降即是严格内婚的真实代价——但其制度设计，让这一独立群体在印度史的约十二个世纪间，一直可见、一直完整。",
    },
    institutions: [
      { name: { en: "Qissa-i Sanjan compact",         zh: "《Qissa-i Sanjan》之约" }, explain: { en: "Negotiated terms of co-existence with the host polity; explicit boundaries.", zh: "与东道政权议定的共存条件；明文边界。" } },
      { name: { en: "Panchayat — community council",  zh: "Panchayat — 社群议会" },     explain: { en: "Self-governance body for community matters and dispute resolution.", zh: "处理社群事务与争端的自治机构。" } },
      { name: { en: "Fire temples (Atash Behrams)",   zh: "火祠（Atash Behram）" },     explain: { en: "Ritual centers maintaining continuity of religious practice.", zh: "维持宗教生活延续的礼仪中心。" } },
      { name: { en: "Tata Trusts",                    zh: "塔塔信托" },                 explain: { en: "Industrial-scale philanthropy creating durable institutional presence in India.", zh: "工业规模的慈善捐助，使社群在印度有持久的制度存在。" } },
    ],
    dimensions: ["realism", "flexibility", "coordination"],
    pitfalls: {
      en: "Strict endogamy carries demographic cost. The Parsi case is admirable for institutional clarity but should not be cited as a template for indefinite continuity — a community can hold its institutions intact while still shrinking toward extinction.",
      zh: "严格内婚有人口学上的代价。帕西案例在制度清晰上值得敬，但不应被引为『可无限延续』的范本——一群人可以把制度保持完好——同时仍在向消亡缩减。",
    },
  },
  {
    id: "hakka",
    name: { en: "Hakka migration networks", zh: "客家迁徙网络" },
    shortName: { en: "Hakka", zh: "客家" },
    origin: { en: "Successive southward migrations from northern China, c. 4th–17th c. CE", zh: "公元 4–17 世纪间，自华北多次南迁" },
    range: { en: "c. 4th c. CE – present", zh: "公元 4 世纪至今" },
    glyph: "客",
    hue: "#3a6e62",
    thesis: {
      en: "A Han Chinese sub-population whose identity is itself a function of migration — preserved by walled communal architecture, lineage records, and education emphasis.",
      zh: "一支汉族次群体，其身份本身即为『迁徙』的函数——靠围楼式聚居、宗谱与重教传统而存续。",
    },
    body: {
      en: "The Hakka (literally 'guest families') are not a separate ethnicity from the Han Chinese majority but rather the descendants of successive southward migrations across more than a thousand years. The category itself is created by movement: those who moved south during the Han collapse, the Tang–Song transition, the Mongol invasions, the Ming–Qing transition, and finally the 19th-century Taiping aftermath, settled as outsiders to the local populations they joined and developed institutions accordingly.\n\nThe most visible such institution is the tulou, the round and rectangular fortified earthen communal house of Fujian and Guangdong — entire patrilineal clans housed in a single defensive structure with shared courtyards, granaries, and worship halls. Lineage genealogies (zupu) tracked descent over many generations and allowed clan-level coordination for marriages, charity, and conflict resolution.\n\nEducation was treated as a path of escape from outsider status. Hakka over-representation in modern Chinese revolutionary leadership — Hong Xiuquan, Sun Yat-sen, Deng Xiaoping all had Hakka roots — and in overseas Chinese commerce, particularly in Southeast Asia, is best read as a function of these institutional patterns: tightly knit local communities, strong kin networks, schooling treated as obligation, and a self-image already organized around the experience of being elsewhere.",
      zh: "客家（字面：『客之家』）并非汉族之外的另一民族——而是约一千年以上多次南迁的后裔。这一范畴本身是由迁徙制造出来的：汉末、唐宋之间、蒙古南下、明清之际，以及最终太平天国之后的 19 世纪——那些一次又一次南来的人，对本地人口而言始终是外来者，并相应地发展出自己的制度。\n\n其中最显眼的是『土楼』——福建、广东的圆形与方形夯土聚居建筑，整支父系宗族居于单一防御性建筑内，共享庭院、粮仓与祠堂。宗谱（zupu）记录世系，使整宗族层面的婚姻、慈善与争端裁断得以协调。\n\n教育被视作摆脱外来者身份的通道。客家人在近现代中国革命领导层（洪秀全、孙中山、邓小平皆有客家背景）以及在东南亚华侨商业中所占比例之高——最好理解为以下制度模式的函数：紧密的本地社群、强大的亲族网络、被视为义务的就学，以及一种『已经组织在他乡之中』的自我形象。",
    },
    institutions: [
      { name: { en: "Tulou — fortified communal house", zh: "土楼" },        explain: { en: "Multi-family defensive earthen architecture; physical embodiment of clan-scale solidarity.", zh: "多家共聚的防御性夯土建筑；宗族层面团结的物理化身。" } },
      { name: { en: "Zupu — lineage genealogy",         zh: "族谱（宗谱）" },  explain: { en: "Multi-generational written record of descent enabling cross-distance trust and coordination.", zh: "多代成文世系；使跨地的信任与协同成为可能。" } },
      { name: { en: "Hakka education emphasis",         zh: "客家重教传统" },  explain: { en: "Treating schooling as obligation, not luxury — particularly given outsider status in host regions.", zh: "把就学视为义务而非奢侈——尤当身处他乡为客之时。" } },
      { name: { en: "Overseas Chinese hometown associations", zh: "侨乡同乡会" }, explain: { en: "Network institutions in Southeast Asia and the Americas linking emigrants by ancestral village.", zh: "东南亚与美洲的华侨制度，以原籍村为纽带连结海外移民。" } },
    ],
    dimensions: ["coordination", "memory", "long-term"],
    pitfalls: {
      en: "Hakka identity is fluid and historically contested. The category should not be reified into a unified actor; the institutions described here vary substantially by region and period.",
      zh: "客家身份是流动的、史上多有争议。该范畴不应被实体化为一个统一的行动者——此处所述制度在地区与时代之间差异颇大。",
    },
  },
  {
    id: "huguenot",
    name: { en: "Huguenot diaspora", zh: "胡格诺离散" },
    shortName: { en: "Huguenot", zh: "胡格诺" },
    origin: { en: "Reformed Protestants of France; mass exodus after 1685 Revocation of the Edict of Nantes", zh: "法国新教徒；1685 年废除南特敕令后大规模出走" },
    range: { en: "16th – 19th c.", zh: "16–19 世纪" },
    glyph: "✝",
    hue: "#7a341c",
    thesis: {
      en: "A skilled religious minority's expulsion functioned as an unintended technology transfer to host countries, creating a measurable redistribution of European industrial capacity.",
      zh: "一支具备技能的宗教少数被驱逐——客观上充当了向接纳国进行的一次技术转移，造成欧洲工业能力一次可量化的再分配。",
    },
    body: {
      en: "When Louis XIV revoked the Edict of Nantes in 1685, perhaps 200,000 Huguenots — French Reformed Protestants — fled to England, Prussia, the Dutch Republic, Switzerland, the Cape, and the American colonies. They concentrated in textiles, watchmaking, banking, and military officer corps. The departures hollowed out specific French industries (most famously the silk trade of Lyon and Tours) and built up corresponding sectors elsewhere — Spitalfields silk in London, Berlin's early manufacture, Geneva watchmaking, the Bank of England.\n\nThe community brought consistory governance — a Reformed elder-council tradition — which it reproduced in each host country, providing not only worship but mutual aid, vocational matching, and credit. Within a century most Huguenot descendants assimilated into host populations, but the trades they brought and the institutions they founded persisted longer than the distinct community itself.\n\nThe Huguenot case is the clearest historical demonstration of a particular survival-intelligence conclusion: persecution that targets a productive minority is not just morally wrong; it is strategically self-defeating for the persecuting state. France's loss was Britain's, Prussia's, and the Netherlands' gain.",
      zh: "1685 年路易十四废除南特敕令——约二十万胡格诺人（法国归正宗新教徒）出逃，分散到英、普鲁士、荷兰、瑞士、好望角与美洲殖民地。他们集中于纺织、钟表、银行与军官团。出走掏空了法国的几个具体行业（最著名者是里昂与图尔的丝织），同时在他处建起对应的部门——伦敦斯皮塔尔菲尔兹的丝织、柏林的早期制造、日内瓦的钟表、英格兰银行。\n\n这一群体带来了 consistory 治理——归正宗的长老议会传统——他们在每一个接纳国都将之复制，不仅提供崇拜，还提供互助、职业匹配与信贷。一世纪之内，大多数胡格诺后裔已并入接纳国人群——但他们带去的行业、所建的制度，比独立的社群本身存在得更久。\n\n胡格诺案例最清楚地呈现了『生存智能』的一个结论：迫害一个具生产力的少数群体——不仅在道义上是错——在战略上对迫害国本身就是自我击败。法国的损失，是英国、普鲁士与荷兰的收获。",
    },
    institutions: [
      { name: { en: "Consistory governance",     zh: "Consistory 长老议会" }, explain: { en: "Reformed elder-council tradition reproduced in every host city.", zh: "归正宗长老议会传统，在每一座接纳城市被复制。" } },
      { name: { en: "Refugee guild networks",    zh: "难民行会网络" },         explain: { en: "Trade associations specifically for refugee artisans, accelerating local integration without loss of skill.", zh: "专为流亡工匠设立的行业协会，加速本地融入而不致丢失技艺。" } },
      { name: { en: "Threadneedle Street church", zh: "针线街法语教堂" },        explain: { en: "London's principal French-speaking Reformed church and a coordination point for the trade.", zh: "伦敦主要的法语归正宗教堂；行业协调点。" } },
    ],
    dimensions: ["adaptability", "coordination", "memory"],
    pitfalls: {
      en: "Assimilation was the long-run equilibrium. The Huguenots are a story of institutional gift to host societies followed by absorption into them — not a model of indefinite communal persistence.",
      zh: "长期均衡——是同化。胡格诺的故事，是把制度作为礼物赠给接纳社会——然后被吸收进去；它不是『社群无限延续』的范本。",
    },
  },
  {
    id: "overseas-chinese",
    name: { en: "Overseas Chinese commercial networks", zh: "海外华人商业网络" },
    shortName: { en: "Overseas Chinese", zh: "海外华人" },
    origin: { en: "Coastal South China; large emigration waves from 19th century onward", zh: "华南沿海；自 19 世纪起多波移民潮" },
    range: { en: "16th c. CE – present", zh: "16 世纪至今" },
    glyph: "海",
    hue: "#55a07e",
    thesis: {
      en: "Lineage- and dialect-organized commercial networks across Southeast Asia coordinated capital, credit, and labor without state backing — and frequently against state resistance.",
      zh: "在东南亚以宗族与方言为单位组织的商业网络，在没有国家支持下（且常与国家阻力对抗中）协调资本、信用与劳动力。",
    },
    body: {
      en: "Across Southeast Asia, ethnic Chinese communities — predominantly Hokkien, Teochew, Cantonese, Hainanese, and Hakka in origin — constructed business networks that handled an outsized share of regional trade for several centuries. The institutional skeleton was not a single hierarchy but overlapping membership in dialect associations (e.g. Hokkien Huay Kuan), surname associations, and hometown associations.\n\nCredit moved through informal mechanisms: chit funds (rotating savings), kongsi (partnership) structures, and remittance houses (qiaopi) that physically delivered both money and letters home to ancestral villages — a financial system spanning hostile or absent state infrastructure. Trust was anchored not in legal contracts but in reputational mechanisms within tight kin networks; default carried collective shame and economic exclusion.\n\nDuring the colonial period these networks coordinated tin mining in Malaya, sugar in the Philippines, banking in Java, and rice trade across the South China Sea. The 20th century brought episodes of violent reaction — pogroms in Indonesia (1740, 1965, 1998), expulsions from Vietnam (1978–9). Through each, the network forms regenerated, partly because so much of the institutional design existed below the level of any single state.\n\nThe relevance of this case to survival intelligence is the demonstration that decentralized, kin-anchored economic coordination can substitute for state institutions across regions and centuries — at the cost of vulnerability to scapegoating during host-society crises.",
      zh: "在整个东南亚——主要由福建、潮汕、广府、海南、客家移民组成的华人社群——构建出在数个世纪里承担当地外贸不成比例份额的商业网络。其制度骨架不是单一层级，而是重叠的成员身份：方言会馆（如福建会馆）、宗亲会、同乡会。\n\n信用通过非正式机制流动：标会（轮转储蓄）、公司（合伙）结构、以及侨批（同时把汇款与家书实物送回原籍）——一套跨越敌意或缺席的国家基础设施的金融系统。信任之锚不是法律契约，而是紧密亲族网络内的声誉机制——违约带来集体性的耻辱与经济排斥。\n\n殖民时期，这些网络协调马来亚的锡矿、菲律宾的糖业、爪哇的银行业，以及南海上的米贸易。20 世纪也带来一连串暴力反应——印尼（1740、1965、1998）的屠杀，越南（1978–9）的驱逐。每一次之后，网络形式皆能再生——部分原因是其制度设计的很大一部分本就存在于任何单一国家之下。\n\n本案例对『生存智能』的意义在于：去中心化、以亲族为锚的经济协同——可在多区域、多世纪间替代国家制度。代价是：在接纳社会陷入危机时，易被指为代罪羔羊。",
    },
    institutions: [
      { name: { en: "Dialect associations (Huay Kuan / Wuiguan)", zh: "方言会馆（华会）" }, explain: { en: "Mutual-aid and dispute-resolution bodies organized by Chinese-language dialect of origin.", zh: "按原籍方言组织的互助与争端裁断机构。" } },
      { name: { en: "Surname & hometown associations",          zh: "宗亲会与同乡会" },     explain: { en: "Kin- and place-based federations providing welfare, employment matching, and lending circles.", zh: "以姓氏与原籍地为基础的联合体，提供福利、就业匹配与互助借贷。" } },
      { name: { en: "Kongsi — partnership structures",          zh: "公司（合伙制）" },     explain: { en: "Joint commercial ventures with rotating leadership; some 18th–19th-century kongsi in Borneo functioned as proto-republics.", zh: "合伙商业组织，领导可轮替；18–19 世纪婆罗洲若干公司事实上行使着原型共和国的功能。" } },
      { name: { en: "Qiaopi — remittance & letter system",      zh: "侨批" },              explain: { en: "Cross-border physical delivery system for both money and family letters; financial infrastructure built on courier trust.", zh: "跨境实物投递的汇款兼家书系统；建立在信使信任之上的金融基础设施。" } },
    ],
    dimensions: ["coordination", "flexibility", "long-term"],
    pitfalls: {
      en: "Overseas Chinese communities have been the target of repeated state and mob violence. Citing their commercial success without naming the recurrent political risk obscures most of the picture. 'Successful diaspora' is not a stable category; it is a precarious one.",
      zh: "海外华人社群曾多次成为国家暴力与群众暴力的目标。只引述其商业上的成功，而不命名一再出现的政治风险——会遮蔽大半事实。『成功的离散』不是一个稳定的范畴——而是一个岌岌可危的范畴。",
    },
  },
];

export const DIASPORA_BY_ID: Record<string, Diaspora> = Object.fromEntries(
  DIASPORAS.map((d) => [d.id, d])
);
