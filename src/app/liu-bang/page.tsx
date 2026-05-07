"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { LIU_BANG_FIGURES, LIU_BANG_EPISODES, SELF_ASSESSMENT_QUOTE } from "@/data/liu-bang";
import { LIU_VS_XIANG } from "@/data/comparisons";
import { DIMENSIONS } from "@/data/framework";
import { motion } from "framer-motion";

export default function LiuBangPage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Case I · Adaptive Leadership", zh: "案例 I · 适应性领导" }}
        title={{ en: "Liu Bang and the Han coalition.", zh: "刘邦与汉初联盟。" }}
        blurb={{
          en: "How a peasant-born patrol officer outlasted a militarily superior aristocrat and built a four-century dynasty by treating empire-building as a coordination problem.",
          zh: "一位平民出身的小亭长，如何熬过一位军事更强的贵族对手——并将『建立帝国』视作协同问题，从而开创出延续四百年的王朝。",
        }}
      />

      {/* SELF ASSESSMENT */}
      <section className="max-w-3xl mx-auto px-4 md:px-8 mb-16">
        <div className="parchment p-8 md:p-10">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
            {lang === "zh" ? "刘邦自评（《史记》）" : "Liu Bang's self-assessment (Shiji)"}
          </div>
          <blockquote className="font-display text-xl md:text-2xl leading-relaxed">
            {t(SELF_ASSESSMENT_QUOTE, lang)}
          </blockquote>
        </div>
      </section>

      {/* THE THREE HEROES + RIVAL TABLE */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 mb-20">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "联盟的人" : "The figures"}
        </div>
        <h2 className="font-display text-3xl md:text-4xl mb-8">
          {lang === "zh" ? "他和他周围的几个人。" : "Liu Bang, and the few people around him."}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)]">
          {LIU_BANG_FIGURES.map((f) => (
            <article key={f.id} className="bg-[var(--bg)] p-6 md:p-7 flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-3xl text-[var(--accent)]">{f.glyph}</span>
                <span className="font-body text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">{t(f.years, lang)}</span>
              </div>
              <h3 className="font-display text-xl leading-tight">{t(f.name, lang)}</h3>
              <div className="font-body text-[11px] tracking-wider uppercase text-[var(--ink-soft)]">{t(f.role, lang)}</div>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(f.bio, lang)}</p>
              <div className="mt-2 pt-3 border-t border-[var(--rule)] font-display text-sm leading-relaxed">
                {t(f.contribution, lang)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TIMELINE / EPISODES */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 mb-20">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "决定性事件" : "Decisive episodes"}
        </div>
        <h2 className="font-display text-3xl md:text-4xl mb-10">
          {lang === "zh" ? "适应性是如何具体发生的。" : "What adaptation actually looked like."}
        </h2>
        <ol className="relative border-l border-[var(--rule)] pl-6 md:pl-10 space-y-12">
          {LIU_BANG_EPISODES.map((ep, idx) => (
            <motion.li
              key={ep.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="relative"
            >
              <span className="absolute -left-[34px] md:-left-[46px] top-1 w-3 h-3 rounded-full bg-[var(--accent)]" />
              <div className="font-mono text-[12px] tracking-wider text-[var(--accent)]">
                {ep.year < 0 ? `${-ep.year} ${lang === "zh" ? "公元前" : "BCE"}` : ep.year}
              </div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight mt-1 mb-3">{t(ep.title, lang)}</h3>
              <p className="serif-body text-base md:text-lg">{t(ep.body, lang)}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ep.dimensions.map((dim) => {
                  const d = DIMENSIONS.find((x) => x.id === dim);
                  if (!d) return null;
                  return (
                    <span
                      key={dim}
                      className="inline-flex items-center gap-1 px-2 py-0.5 border border-[var(--rule)] font-body text-[10px] uppercase tracking-wider text-[var(--ink-soft)]"
                    >
                      <span className="text-[var(--accent)]">{d.glyph}</span>
                      {t(d.name, lang)}
                    </span>
                  );
                })}
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* LIU BANG vs XIANG YU TABLE */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 mb-24">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "刘邦 vs 项羽" : "Liu Bang vs Xiang Yu"}
        </div>
        <h2 className="font-display text-3xl md:text-4xl mb-8">
          {lang === "zh" ? "现实主义与英雄理想之分。" : "Pragmatism and heroic idealism, side by side."}
        </h2>
        <div className="border border-[var(--rule)]">
          <div className="grid grid-cols-3 font-body text-[10px] tracking-[0.3em] uppercase bg-[var(--bg-alt)] border-b border-[var(--rule)]">
            <div className="px-4 py-3 text-[var(--ink-soft)]">{lang === "zh" ? "维度" : "Axis"}</div>
            <div className="px-4 py-3 text-[var(--accent)] border-l border-[var(--rule)]">{lang === "zh" ? "刘邦" : "Liu Bang"}</div>
            <div className="px-4 py-3 text-[var(--ink-soft)] border-l border-[var(--rule)]">{lang === "zh" ? "项羽" : "Xiang Yu"}</div>
          </div>
          {LIU_VS_XIANG.map((row, i) => (
            <div key={i} className="grid grid-cols-3 border-b border-[var(--rule)] last:border-b-0">
              <div className="px-4 py-4 font-display text-base text-[var(--ink-soft)]">{t(row.axis, lang)}</div>
              <div className="px-4 py-4 font-display text-base border-l border-[var(--rule)]">{t(row.liu, lang)}</div>
              <div className="px-4 py-4 font-display text-base border-l border-[var(--rule)] text-[var(--ink-soft)]">{t(row.xiang, lang)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
