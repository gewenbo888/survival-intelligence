"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { DIMENSIONS } from "@/data/framework";
import { motion } from "framer-motion";

export default function FrameworkPage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Framework", zh: "框架" }}
        title={{ en: "Six dimensions of survival intelligence.", zh: "生存智能的六个维度。" }}
        blurb={{
          en: "Decomposed for analytic use. None of these dimensions is sufficient on its own; the failure of any one tends to drag the others down with it.",
          zh: "为便于分析而拆解。任何单一维度都不足以独立成立——其中任何一个失效，往往会把其他拽下水。",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 md:px-8 mb-12">
        <div className="parchment p-8 md:p-12 font-display text-xl md:text-2xl leading-relaxed text-center">
          <span className="block font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
            {lang === "zh" ? "等式" : "The equation"}
          </span>
          <span className="text-[var(--accent)]">
            {lang === "zh" ? "生存智能 = " : "Survival Intelligence = "}
          </span>
          {lang === "zh"
            ? "适应性 + 网络协同 + 长期思维 + 现实主义 + 知识传承 + 制度弹性"
            : "Adaptability + Coordination + Long-Term Thinking + Realism + Knowledge Transmission + Institutional Flexibility"}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 md:px-8 pb-24 space-y-10">
        {DIMENSIONS.map((d, i) => (
          <motion.article
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="border-l-2 border-[var(--accent)] pl-6 md:pl-8"
          >
            <div className="flex items-baseline gap-4 mb-2">
              <span className="font-display text-3xl text-[var(--accent)]">{d.glyph}</span>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)]">
                {String(i + 1).padStart(2, "0")} / 06
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl mb-3">{t(d.name, lang)}</h2>
            <p className="font-display italic text-lg md:text-xl text-[var(--ink-soft)] mb-4">
              {t(d.oneLine, lang)}
            </p>
            <p className="serif-body text-base md:text-lg">{t(d.full, lang)}</p>

            <div className="grid sm:grid-cols-2 gap-6 mt-6">
              <div>
                <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
                  {lang === "zh" ? "可观察的信号" : "Signals"}
                </div>
                <ul className="space-y-2 font-body text-sm">
                  {d.signals.map((s, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="text-[var(--accent)]">+</span>
                      <span>{t(s, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)] mb-2">
                  {lang === "zh" ? "失效的样子" : "Failure looks like"}
                </div>
                <ul className="space-y-2 font-body text-sm">
                  {d.failures.map((s, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="text-[var(--ink-soft)]">−</span>
                      <span>{t(s, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </>
  );
}
