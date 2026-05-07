"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { GUARDRAILS } from "@/data/comparisons";

export default function MethodPage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Method & guardrails", zh: "方法论与守则" }}
        title={{ en: "What this site is — and what it refuses to be.", zh: "本平台是什么——又拒绝成为什么。" }}
        blurb={{
          en: "Comparative civilizational analysis is a serious scholarly genre. Done badly, it slides into ethnic essentialism. The method statement below is meant to keep this platform on the better side of that line.",
          zh: "比较文明研究是一门正经的学术体裁。做得不好——它会滑入种族本质主义。下面这份方法声明，是为了让本平台站在那条线的较好一侧。",
        }}
      />

      <section className="max-w-3xl mx-auto px-4 md:px-8 mb-16 serif-body text-base md:text-lg">
        <h2 className="font-display text-2xl md:text-3xl mt-2 mb-5">
          {lang === "zh" ? "本平台是什么。" : "What this platform is."}
        </h2>
        <p>
          {lang === "zh"
            ? "本平台是一项关于『可复用的制度模式』的研究——这些模式让在压力之下的社会得以保持其行动能力。它把刘邦在秦汉之际所建立的协同结构，与若干离散群体在较长时间尺度上发展出的可携制度形式作对比。其问题是：当中心垮掉、当主权缺席、当地形以你不曾预见的速度变化时——什么是仍然有效的？"
            : "This platform is a study of repeatable institutional patterns that let societies under pressure preserve their capacity to act. It compares the coordination structures Liu Bang built during the Qin–Han transition with the portable institutional forms several diaspora communities developed over longer horizons. The question is: when the center collapses, when sovereignty is absent, when the terrain changes faster than your plan, what continues to work?"}
        </p>
        <h2 className="font-display text-2xl md:text-3xl mt-10 mb-5">
          {lang === "zh" ? "本平台拒绝什么。" : "What this platform refuses."}
        </h2>
        <p>
          {lang === "zh"
            ? "本平台拒绝种族优越论的框架——明确地拒绝。我们所引述的每一项成就、所考察的每一种制度，皆以历史脉络与制度激励为依据，而非以本质化的群体特征为依据。把生存上的成功读作群体内在德行的论调——既在事实上是错的，也在伦理上是有害的；二十世纪已经为我们示范过那种读法的代价。"
            : "This platform refuses ethnic-superiority framings, explicitly and without qualification. Every achievement cited and every institution examined here is presented in historical context and through institutional incentives, not as evidence of essentialized group traits. Reading survival success as innate group virtue is factually wrong and ethically harmful; the 20th century demonstrated, comprehensively, the cost of that reading."}
        </p>
        <p>
          {lang === "zh"
            ? "本平台同样拒绝阴谋论的框架。任何指称某一离散群体『秘密操控』金融、媒体或政治的说法，都连关于分布式网络在现实中如何运作的最基本检验都过不去——更不用说它已经杀过千千万万人了。这里所述的每一种网络制度，都是公开的，是对法律排斥与历史偶然性的回应——绝不是某种集体阴谋的工具。"
            : "It also refuses conspiratorial framings. Any claim that a diaspora community 'secretly controls' finance, media, or politics fails the most basic test of how distributed networks actually operate — and it has, additionally, killed millions of people. Every network institution described here was visible, was a response to legal exclusion and historical contingency, and was never an instrument of some collective conspiracy."}
        </p>
        <h2 className="font-display text-2xl md:text-3xl mt-10 mb-5">
          {lang === "zh" ? "学术债务。" : "Intellectual debts."}
        </h2>
        <p>
          {lang === "zh"
            ? "汉初部分的引述大多取自司马迁的《史记》（约公元前 90 年）以及围绕它的现代历史学讨论。离散制度部分依凭于多种地区性历史学传统——犹太、亚美尼亚、印度（帕西）、华南（客家）、欧洲（胡格诺）以及东南亚华侨史——的诸多个别研究者在过去一个世纪里所做的工作。本平台是把这些研究合成一处的二阶解读——它本身不主张原创的史料发现。每一项断言都可以追溯到这些既有学术传统中的某一处。"
            : "The Han-era material draws on Sima Qian's Shiji (c. 90 BCE) and the modern historiography that has grown around it. The diaspora-institutions material relies on many individual scholars working in distinct regional historical traditions over the past century — Jewish, Armenian, Indian (Parsi), South Chinese (Hakka), European (Huguenot), and Southeast Asian Chinese diaspora history. This platform is a second-order synthesis of that scholarship; it does not claim original archival findings. Every assertion here is traceable to one of those scholarly traditions."}
        </p>
        <h2 className="font-display text-2xl md:text-3xl mt-10 mb-5">
          {lang === "zh" ? "对错误模式的预期。" : "Expected errors."}
        </h2>
        <p>
          {lang === "zh"
            ? "比较跨越数千年的不同社会，注定会简化。读者所看到的每一处概括——背后皆有学者会出于充分理由而提出的反例。这不是缺陷，是体裁——但它在这里被诚实地说出来，是为了请读者把本平台的结论作为『可被驳斥的命题』来读，而不是『定论』。每一份案例笔记中诚实的『风险标注』，正是这一精神的体现。"
            : "Comparing societies across thousands of years inevitably simplifies. Every generalization on this site has counter-examples that a scholar could, with good reason, raise. This is the genre, not a flaw — but it is named here so that conclusions are taken as falsifiable propositions rather than as settled truths. The honest 'pitfall' notes on each case page are written in the same spirit."}
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-8 pb-24">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "误读 → 正读" : "Misreading → reading"}
        </div>
        <h2 className="font-display text-2xl md:text-3xl mb-8">
          {lang === "zh" ? "若你抓住这些案例去支持以下任何一句——你抓错了。" : "If you take these cases as supporting any of the following claims — you have misread."}
        </h2>
        <div className="space-y-4">
          {GUARDRAILS.map((g, i) => (
            <div key={i} className="grid md:grid-cols-2 border border-[var(--rule)]">
              <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-[var(--rule)] bg-[var(--bg-alt)]/40">
                <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)] mb-2">
                  {lang === "zh" ? "误读" : "The misreading"}
                </div>
                <div className="font-display text-base leading-relaxed line-through opacity-80">{t(g.claim, lang)}</div>
              </div>
              <div className="p-5 md:p-6">
                <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
                  {lang === "zh" ? "实际是" : "What is actually true"}
                </div>
                <div className="font-display text-base leading-relaxed">{t(g.reality, lang)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
