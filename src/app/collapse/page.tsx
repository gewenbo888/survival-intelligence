"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { motion } from "framer-motion";

type Phase = {
  label: { en: string; zh: string };
  qin: { en: string; zh: string };
  diaspora: { en: string; zh: string };
};

const PHASES: Phase[] = [
  {
    label: { en: "Pre-collapse", zh: "崩溃前夕" },
    qin: { en: "Qin's centralized empire over-extracts: heavy law, mass corvée, sudden taxation. Brittleness becomes invisible until a single late-conscript convoy, faced with execution for missed deadline, sets off Chen Sheng's revolt of 209 BCE.", zh: "秦中央集权过度榨取：苛法、徭役、暴敛。脆性在事故发生前不可见——前 209 年陈胜押送戍卒误期，按法当死，遂揭竿而起。" },
    diaspora: { en: "Pre-70 CE Judea: Roman provincial rule frays under Zealot revolt; Temple-centered religious life is about to lose its physical center, with no portable replacement yet codified.", zh: "公元 70 年前的犹太地：罗马省制下狂热党起兵；圣殿中心的宗教生活即将失去其物理中心——彼时尚无成文的可携替代。" },
  },
  {
    label: { en: "Catastrophe", zh: "灾难" },
    qin: { en: "Qin authority collapses in three years. Multiple regional warlords compete; the population is exhausted; no central institution survives intact.", zh: "秦权威三年内崩塌。多支地方军阀并起——人口耗尽，中央制度无一完好存留。" },
    diaspora: { en: "Destruction of the Second Temple, 70 CE. Mass enslavement and dispersion. The priestly leadership class is annihilated; sacrifice as central practice ends permanently.", zh: "公元 70 年第二圣殿被毁。大规模奴役与离散——祭司领导阶层被消灭；以献祭为中心的宗教生活永久终结。" },
  },
  {
    label: { en: "Reorganization", zh: "重组" },
    qin: { en: "Liu Bang's coalition wins by inheriting Qin's administrative apparatus (via Xiao He's archives) and softening its application — the same bureaucracy under different rhetoric.", zh: "刘邦联盟得胜——靠的是承继秦的行政机器（通过萧何抢出的档案），并放软其执行：同一套官僚体系，不同的话语。" },
    diaspora: { en: "Yavneh — Yohanan ben Zakkai negotiates a study academy outside besieged Jerusalem. The center of authority shifts from Temple to text, from priest to rabbi. The Mishnah is compiled by 200 CE.", zh: "雅夫内——约哈南·本·扎卡伊在被围的耶路撒冷之外，谈判争得一所学院。权威中心由圣殿转向文本、由祭司转向拉比。约公元 200 年《密西拿》编定。" },
  },
  {
    label: { en: "Consolidation", zh: "巩固" },
    qin: { en: "Han codifies law, ritual, and history. Light governance is treated as deliberate strategy. Empress Lü holds the system together long enough for the institutions to take root.", zh: "汉成文法律、礼仪、史书。轻徭薄赋被视作刻意策略。吕后稳住整个系统，使制度得以扎根。" },
    diaspora: { en: "Babylonian Talmud completed c. 500 CE. The community now carries with it a dense legal-ethical-narrative corpus that does not require a state to function.", zh: "约公元 500 年《巴比伦塔木德》编定。这群体如今随身携带一份密度极高的法律—伦理—叙事文集——其运转无需国家。" },
  },
  {
    label: { en: "Long horizon", zh: "长期视野" },
    qin: { en: "Han lasts four centuries. Subsequent Chinese dynasties inherit and modify the same institutional template repeatedly, into the 20th century.", zh: "汉延续四百年——其后中国历代王朝反复承继并改造同一制度模板，直至 20 世纪。" },
    diaspora: { en: "Stateless institutional continuity persists for nearly two millennia, surviving expulsions, conversions under duress, and genocide. The price is high; the form holds.", zh: "无国之制度延续近两千年，挺过驱逐、被迫改宗、种族灭绝。代价极高——形式留存。" },
  },
];

export default function CollapsePage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Collapse & Reconstruction", zh: "崩溃与重建" }}
        title={{ en: "Two civilizations through the same five phases.", zh: "两个文明，走过相同的五个阶段。" }}
        blurb={{
          en: "Catastrophes that look terminal at the time often turn out to be the moment when a civilization's most durable institutions are forged. The reorganization phase is what distinguishes the systems that survive from those that do not.",
          zh: "在当时看似终结的灾难——往往正是一个文明最耐久的制度被锻成的时刻。能否完成『重组』阶段——是分开『存活』与『不存活』之系统的关键。",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-24 space-y-8">
        {PHASES.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="grid md:grid-cols-[200px_1fr_1fr] gap-px bg-[var(--rule)]"
          >
            <div className="bg-[var(--bg)] p-5 flex flex-col justify-center">
              <div className="font-mono text-[12px] tracking-wider text-[var(--accent)]">
                {String(i + 1).padStart(2, "0")} / 05
              </div>
              <div className="font-display text-2xl mt-2">{t(p.label, lang)}</div>
            </div>
            <div className="bg-[var(--bg)] p-5">
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
                {lang === "zh" ? "秦—汉过渡" : "Qin–Han transition"}
              </div>
              <p className="serif-body text-base">{t(p.qin, lang)}</p>
            </div>
            <div className="bg-[var(--bg)] p-5">
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent-2,_var(--accent))] mb-2">
                {lang === "zh" ? "犹太离散过渡" : "Jewish dispersal"}
              </div>
              <p className="serif-body text-base">{t(p.diaspora, lang)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
