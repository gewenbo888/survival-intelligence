import type { Bilingual } from "./framework";

export type ComparisonRow = {
  axis: Bilingual;
  liu: Bilingual;
  xiang: Bilingual;
};

// Liu Bang vs Xiang Yu — the central pragmatism-vs-idealism comparison
export const LIU_VS_XIANG: ComparisonRow[] = [
  {
    axis: { en: "Origin", zh: "出身" },
    liu:  { en: "Peasant; minor patrol officer.", zh: "平民；小亭长。" },
    xiang:{ en: "Aristocratic descendant of Chu generals.", zh: "楚国名将之后。" },
  },
  {
    axis: { en: "Self-image", zh: "自我形象" },
    liu:  { en: "Plain, willing to look weak.", zh: "朴拙，肯示弱。" },
    xiang:{ en: "Heroic, must look strong.", zh: "英雄气，必须显强。" },
  },
  {
    axis: { en: "Coalition", zh: "联盟" },
    liu:  { en: "Wide, flexible, kept absorbing defectors.", zh: "宽广、灵活，不断纳降。" },
    xiang:{ en: "Narrow, suspicious, expelled key advisors.", zh: "狭窄、多疑，逐其主谋。" },
  },
  {
    axis: { en: "Talent use", zh: "用人" },
    liu:  { en: "Empowered Han Xin, Xiao He, Zhang Liang to operate at scale.", zh: "授韩信、萧何、张良大权放手而为。" },
    xiang:{ en: "Could not even keep Fan Zeng, his one great advisor.", zh: "唯一的良谋范增，亦不能用。" },
  },
  {
    axis: { en: "Use of force", zh: "用兵" },
    liu:  { en: "Avoided direct battles he would lose; turned political losses into strategic wins.", zh: "避其锋芒；将政治上的失分转为战略上的得分。" },
    xiang:{ en: "Won most battles; lost the war.", zh: "战多胜——而输了战争。" },
  },
  {
    axis: { en: "Punishment", zh: "施刑" },
    liu:  { en: "Restraint at Xianyang; abolished punitive Qin code.", zh: "入咸阳秋毫无犯；废除秦苛法。" },
    xiang:{ en: "Buried 200,000 surrendered Qin soldiers alive at Xin'an.", zh: "新安坑杀降卒二十万。" },
  },
  {
    axis: { en: "Recovery from setback", zh: "败后复起" },
    liu:  { en: "Treated defeats as data; came back.", zh: "视败为信息——卷土重来。" },
    xiang:{ en: "Treated defeat as identity rupture; suicide at the river.", zh: "视败为身份裂——乌江自刎。" },
  },
  {
    axis: { en: "Successor system", zh: "继任体系" },
    liu:  { en: "Built civil bureaucracy and dynastic transition.", zh: "建文官体系与王朝过渡。" },
    xiang:{ en: "None — coalition died with him.", zh: "无——联盟随其陨。" },
  },
];

// Imperial-agrarian vs Diasporic-commercial — the macro comparison
export const SYSTEMS_MATRIX: { trait: Bilingual; agrarian: Bilingual; diasporic: Bilingual }[] = [
  {
    trait:     { en: "Source of legitimacy",    zh: "合法性来源" },
    agrarian:  { en: "Territorial sovereignty.", zh: "领土主权。" },
    diasporic: { en: "Communal recognition + host accommodation.", zh: "社群承认 + 东道接纳。" },
  },
  {
    trait:     { en: "Power container",         zh: "权力容器" },
    agrarian:  { en: "State and bureaucracy.",  zh: "国家与官僚。" },
    diasporic: { en: "Council, court, school, market.", zh: "议会、法庭、学塾、市场。" },
  },
  {
    trait:     { en: "Time horizon",            zh: "时间尺度" },
    agrarian:  { en: "Dynastic; generations.",  zh: "王朝；代际。" },
    diasporic: { en: "Trans-imperial; centuries.", zh: "跨帝国；数世纪。" },
  },
  {
    trait:     { en: "Failure mode",            zh: "失败模式" },
    agrarian:  { en: "Conquest, peasant revolt.",  zh: "征服、民变。" },
    diasporic: { en: "Pogrom, expulsion, scapegoating.", zh: "屠杀、驱逐、代罪。" },
  },
  {
    trait:     { en: "Comparative advantage",   zh: "比较优势" },
    agrarian:  { en: "Mass mobilization, infrastructure, scale.", zh: "大规模动员、基建、规模。" },
    diasporic: { en: "Information arbitrage, credit, mobility.",   zh: "信息套利、信用、流动性。" },
  },
  {
    trait:     { en: "Dependency",              zh: "依赖" },
    agrarian:  { en: "On its own elite cohesion.",  zh: "于其自身精英之凝聚。" },
    diasporic: { en: "On host polity restraint.",  zh: "于东道政权之节制。" },
  },
];

// What survival intelligence is NOT — guardrails surfaced as a comparison
export const GUARDRAILS: { claim: Bilingual; reality: Bilingual }[] = [
  {
    claim:   { en: "Some peoples are 'naturally' more adaptive.",                                         zh: "某些民族『天然』更具适应性。" },
    reality: { en: "Adaptation is institutional, not biological. Same population groups have flourished and collapsed under different rules.", zh: "适应是制度问题，不是生物问题。同一人口在不同制度下既有兴也有衰。" },
  },
  {
    claim:   { en: "Survival success means a group is morally superior.",                                zh: "生存上的成功，意味着该群体在道义上更优。" },
    reality: { en: "Survival is correlated with constraint, not virtue. Many surviving institutions originated as responses to legal exclusion.", zh: "生存与『约束条件』相关——不是与德行相关。许多存活下来的制度，其起源就是对法律排斥的回应。" },
  },
  {
    claim:   { en: "A surviving minority must therefore secretly run something.",                         zh: "存活下来的少数群体，因此必然秘密操控某物。" },
    reality: { en: "Conspiratorial framings are factually wrong; they fail elementary tests of how distributed networks actually behave.", zh: "阴谋论的框架在事实上是错的——它们连『分散网络在现实中如何行动』这一最基本的检验都过不去。" },
  },
  {
    claim:   { en: "If you study survival, you must believe in 'fittest survives'.",                     zh: "研究生存——就必信『适者生存』。" },
    reality: { en: "Many of the most adaptive cases survived through specific institutional luck and host-society restraint. Survival is not vindication.", zh: "许多最具适应性的案例——其存活靠的是具体的制度运气与东道社会的节制。生存不是为某事辩护。" },
  },
  {
    claim:   { en: "Lessons from these cases generalize to all minorities at all times.",                zh: "这些案例的教训——可推广到任何时代任何少数群体。" },
    reality: { en: "Each case is shaped by particular geography, host polity, and historical contingency. The platform is comparative, not prescriptive.", zh: "每一案例都被特定的地理、东道政权与历史偶然所塑造。本平台是比较的——不是开方的。" },
  },
];
