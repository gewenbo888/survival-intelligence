export type Bilingual = { en: string; zh: string };

export type Dimension = {
  id: string;
  name: Bilingual;
  glyph: string;
  oneLine: Bilingual;
  full: Bilingual;
  signals: Bilingual[];     // observable indicators
  failures: Bilingual[];    // what failure looks like
};

export const DIMENSIONS: Dimension[] = [
  {
    id: "adaptability",
    name: { en: "Adaptability", zh: "适应性" },
    glyph: "↻",
    oneLine: {
      en: "The capacity to revise strategy when reality changes faster than the plan.",
      zh: "当现实变得比计划更快时，修正策略的能力。",
    },
    full: {
      en: "Adaptability is the willingness to abandon a costly plan once the terrain has shifted. It is not weakness; it is the institutional reflex that distinguishes systems which survive shocks from those which do not. Liu Bang reorganized his alliance structure repeatedly between 209 and 202 BCE; communities in long diaspora rebuilt religious, legal, and educational institutions in form after form. Adaptability fails when identity is invested in a particular plan rather than in the underlying purpose.",
      zh: "适应性，是在地形已变之时，愿意放弃一份代价高昂的计划。它不是软弱——而是把『扛过冲击』与『被冲击瓦解』的系统分开来的制度反射。刘邦在公元前 209–202 年间多次重组其联盟结构；长期处于离散状态的群体，则一形又一形地重建其宗教、法律与教育制度。当身份认同投在某一份具体计划——而非其底层目的——之上时，适应性便会失效。",
    },
    signals: [
      { en: "Plans treated as drafts, not vows.", zh: "计划被视作草稿，而非誓言。" },
      { en: "Decentralized authority to revise locally.", zh: "授权地方层面去修订。" },
      { en: "Fast feedback loops between periphery and center.", zh: "中心与边缘之间的快速反馈环。" },
    ],
    failures: [
      { en: "Doctrine outranks evidence.", zh: "教条压过证据。" },
      { en: "Past investment dictates future direction.", zh: "过去的投入决定未来方向。" },
    ],
  },
  {
    id: "coordination",
    name: { en: "Network Coordination", zh: "网络协同" },
    glyph: "◉",
    oneLine: {
      en: "The ability to act in concert without a single command center.",
      zh: "无须单一指挥中心便能协同行动的能力。" ,
    },
    full: {
      en: "Coordination here is not the hierarchical sort. It is the ability of geographically dispersed actors — kin networks, merchant guilds, congregational councils, regional commanders — to act in rough alignment without a single command point. The Han coalition that defeated Xiang Yu was built largely by stitching together such actors. Diaspora communities have repeatedly demonstrated that mutual aid, credit networks, and information sharing can substitute for territorial sovereignty over very long horizons.",
      zh: "此处所说的协同，不是层级式的协同。它是地理上分散的行动者——宗族、商会、会众议会、地方将领——在没有单一指挥点的情况下大致同向行动的能力。击败项羽的汉初联盟，主要正是通过把这类行动者缝合起来而建成。离散群体也一再证明：互助、信用网络与信息共享，在极长的时间尺度上可替代领土主权。",
    },
    signals: [
      { en: "Shared norms and standards across nodes.", zh: "节点之间有共享的规范与标准。" },
      { en: "Trust mechanisms cheaper than enforcement.", zh: "信任机制比强制执行更便宜。" },
      { en: "Redundant pathways for information and capital.", zh: "信息与资本有多条冗余路径。" },
    ],
    failures: [
      { en: "Single point of failure at the center.", zh: "中心成为单点故障。" },
      { en: "Local interests cannot be reconciled.", zh: "地方利益无法被调和。" },
    ],
  },
  {
    id: "long-term",
    name: { en: "Long-Term Thinking", zh: "长期思维" },
    glyph: "⟶",
    oneLine: {
      en: "Privileging horizons that outlast the actor.",
      zh: "偏向那些比行动者本人活得更久的视野。",
    },
    full: {
      en: "Long-term thinking treats decisions as moves in a multi-generational game. It accepts inferior short-term outcomes when they preserve optionality. The Han founders deliberately moderated punitive law and tax to lengthen their reign. Diaspora institutions — codified law collections, beit midrash, communal endowments, hometown associations — were built to outlast the individuals who created them. Long-term thinking fails when feedback signals become detached from generational scale.",
      zh: "长期思维，把决策视作一场跨代博弈中的招式。当短期更差的结果能保住未来的选择空间时，它愿意接受。汉初统治者刻意收敛刑法与赋税，以延长其国祚。离散社群中的制度——成文法律汇编、贝特米德拉什（学习之屋）、社群基金、同乡会——都被构造为比创建者本人更长寿。当反馈信号脱离了代际尺度时，长期思维便会失效。",
    },
    signals: [
      { en: "Investment in institutions that outlast individuals.", zh: "投资于比个人寿命更长的制度。" },
      { en: "Codification of memory and rules.", zh: "记忆与规则被成文化。" },
      { en: "Patience with small compounding gains.", zh: "对小幅复利之得有耐心。" },
    ],
    failures: [
      { en: "Reward cycles tied to a single lifetime.", zh: "奖励周期被绑定在单一人生之内。" },
      { en: "Expedient violations of slowly built norms.", zh: "为权宜而违反缓慢建起的规范。" },
    ],
  },
  {
    id: "realism",
    name: { en: "Realism", zh: "现实主义" },
    glyph: "○",
    oneLine: {
      en: "Acting on the world as it is, not as it ought to be.",
      zh: "依照世界的实然——而非应然——而行动。",
    },
    full: {
      en: "Realism resists the temptation of symbolic victories. It asks what the situation will actually permit, then commits hard. Liu Bang surrendered his pride at the Hongmen Banquet so he could fight on a different day. Diaspora authorities developed shtadlanut — the practice of pragmatic representation before alien sovereigns — out of clear-eyed reading of the balance of power. Realism is not cynicism; it is the willingness to see what is, especially when seeing it is uncomfortable.",
      zh: "现实主义拒绝象征性胜利的诱惑。它先问『这局面到底允许什么』——再硬性下注。刘邦在鸿门宴上吞下尊严，是为了能在另一日再战。离散权威发展出 shtadlanut（在异邦君主面前进行务实代表）——正源于对力量对比的清醒判读。现实主义不是犬儒——它是愿意看见实然，尤其是当看见不舒服的时候。",
    },
    signals: [
      { en: "Unflattering self-assessment.", zh: "对自己作不讨喜的评估。" },
      { en: "Power is mapped, not assumed.", zh: "力量被测绘——而非被预设。" },
      { en: "Costs are denominated in the right currency.", zh: "代价以正确的货币计价。" },
    ],
    failures: [
      { en: "Mistaking the symbolic for the actual.", zh: "把象征物当作实物。" },
      { en: "Defending positions that have already lost.", zh: "守护其实已失的阵地。" },
    ],
  },
  {
    id: "memory",
    name: { en: "Knowledge Transmission", zh: "知识传承" },
    glyph: "❦",
    oneLine: {
      en: "Compounding learning across generations rather than restarting.",
      zh: "让学习跨代复利——而非每一代从头开始。",
    },
    full: {
      en: "Civilizations that survive long shocks have institutional memory deeper than the lifespan of any actor. The Han state codified law, ritual, history, and bureaucracy. Diaspora communities developed canonical texts, commentaries on those texts, and commentaries on the commentaries — a millennia-long conversation that doubled as identity infrastructure. Knowledge transmission requires media (script, codex, network) and method (apprenticeship, study circle, examination).",
      zh: "在长期冲击中存活下来的文明，其制度记忆深于任何行动者的寿命。汉朝把法律、礼仪、史书与官僚体系成文化。离散社群发展出经典文本、注释、再注释——一场延续千年的对话，同时也是身份基础设施。知识传承需要载体（文字、典籍、网络）与方法（拜师、学习圈、考试）。",
    },
    signals: [
      { en: "Texts and commentaries form a living tradition.", zh: "文本与注释构成活的传统。" },
      { en: "Apprenticeship preserves tacit knowledge.", zh: "学徒制保存默会知识。" },
      { en: "Catastrophes do not erase the corpus.", zh: "灾难不致抹去全部文本库。" },
    ],
    failures: [
      { en: "Centralized library — single point of erasure.", zh: "中央化的藏书——一处即可被毁。" },
      { en: "Apprenticeship breaks for one generation.", zh: "学徒链断了一代。" },
    ],
  },
  {
    id: "flexibility",
    name: { en: "Institutional Flexibility", zh: "制度弹性" },
    glyph: "▱",
    oneLine: {
      en: "Containers strong enough to hold change without dissolving.",
      zh: "强到能容下变化而不溃散的容器。",
    },
    full: {
      en: "Flexibility is the institutional ability to absorb new functions without losing identity. A Han magistracy could administer Qin-era law in Han-era spirit. A medieval kahal could function as taxation agent for an emperor and welfare board for the poor and rabbinical court for its own members at the same time. Institutional flexibility is what lets a civilization graft new functions onto old forms without snapping either.",
      zh: "弹性，是制度在不丢失身份的前提下吸收新功能的能力。汉代的县衙可以在『汉的精神』下执行『秦的法律』。中世纪的 kahal（社群议会）可以同时——为帝王代征赋税、为贫者发放救济、为成员执行拉比法庭。制度弹性，正是让文明能将新功能嫁接到旧形式之上、却不至于折断任何一方的那一种能力。",
    },
    signals: [
      { en: "Roles can be repurposed without tearing the fabric.", zh: "角色可被重组——而织物不至于撕裂。" },
      { en: "Same institution serves multiple stakeholders.", zh: "同一制度同时服务多方利益相关者。" },
      { en: "Form is preserved, content is renegotiated.", zh: "形式被保留——内容被重新协商。" },
    ],
    failures: [
      { en: "Brittleness — one stress and the structure shatters.", zh: "脆性——一击即碎。" },
      { en: "Form and content drift apart and the institution becomes ceremonial.", zh: "形式与内容漂移，制度沦为仪式。" },
    ],
  },
];
