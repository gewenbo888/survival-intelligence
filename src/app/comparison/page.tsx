"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { SYSTEMS_MATRIX, LIU_VS_XIANG } from "@/data/comparisons";
import { DIMENSIONS } from "@/data/framework";
import { DIASPORAS } from "@/data/diasporas";

export default function ComparisonPage() {
  const { lang } = useApp();

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Comparative matrices", zh: "比较矩阵" }}
        title={{ en: "Two systems, side by side.", zh: "两种系统，并置而看。" }}
        blurb={{
          en: "Imperial-agrarian and diasporic-commercial are not opposites; they are two ways of solving the same survival problem. Most actual societies sit somewhere on the spectrum between them.",
          zh: "帝国农业与离散商业并非对立——它们是同一个生存问题的两种解法。多数真实社会都处于二者之间的某一处。",
        }}
      />

      {/* Imperial vs Diasporic */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 mb-20">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "帝国农业 vs 离散商业" : "Imperial-agrarian vs Diasporic-commercial"}
        </div>
        <div className="border border-[var(--rule)]">
          <div className="grid grid-cols-3 font-body text-[10px] tracking-[0.3em] uppercase bg-[var(--bg-alt)] border-b border-[var(--rule)]">
            <div className="px-4 py-3 text-[var(--ink-soft)]">{lang === "zh" ? "性状" : "Trait"}</div>
            <div className="px-4 py-3 text-[var(--accent)] border-l border-[var(--rule)]">{lang === "zh" ? "帝国农业" : "Imperial-agrarian"}</div>
            <div className="px-4 py-3 text-[var(--accent-2,_var(--accent))] border-l border-[var(--rule)]">{lang === "zh" ? "离散商业" : "Diasporic-commercial"}</div>
          </div>
          {SYSTEMS_MATRIX.map((row, i) => (
            <div key={i} className="grid grid-cols-3 border-b border-[var(--rule)] last:border-b-0">
              <div className="px-4 py-4 font-display text-base text-[var(--ink-soft)]">{t(row.trait, lang)}</div>
              <div className="px-4 py-4 font-display text-base border-l border-[var(--rule)]">{t(row.agrarian, lang)}</div>
              <div className="px-4 py-4 font-display text-base border-l border-[var(--rule)]">{t(row.diasporic, lang)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dimension × Diaspora coverage */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 mb-20">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "维度 × 案例" : "Dimensions × Cases"}
        </div>
        <h2 className="font-display text-2xl md:text-3xl mb-6">
          {lang === "zh" ? "每个案例最强烈地呈现的维度。" : "Which dimensions each case most clearly demonstrates."}
        </h2>
        <div className="overflow-x-auto no-scrollbar">
          <div className="min-w-[640px] border border-[var(--rule)]">
            <div className="grid grid-cols-[160px_repeat(6,_1fr)] font-body text-[10px] tracking-[0.2em] uppercase bg-[var(--bg-alt)] border-b border-[var(--rule)]">
              <div className="px-3 py-3 text-[var(--ink-soft)]">{lang === "zh" ? "案例" : "Case"}</div>
              {DIMENSIONS.map((d) => (
                <div key={d.id} className="px-3 py-3 text-[var(--accent)] border-l border-[var(--rule)] text-center">
                  {d.glyph}
                </div>
              ))}
            </div>
            {DIASPORAS.map((dia) => (
              <div key={dia.id} className="grid grid-cols-[160px_repeat(6,_1fr)] border-b border-[var(--rule)] last:border-b-0">
                <div className="px-3 py-3 font-display text-sm">{t(dia.shortName, lang)}</div>
                {DIMENSIONS.map((d) => (
                  <div key={d.id} className="px-3 py-3 border-l border-[var(--rule)] text-center">
                    {dia.dimensions.includes(d.id) ? (
                      <span className="text-[var(--accent)]">●</span>
                    ) : (
                      <span className="text-[var(--ink-soft)] opacity-30">○</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Liu vs Xiang */}
      <section className="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "刘邦 vs 项羽" : "Liu Bang vs Xiang Yu"}
        </div>
        <div className="border border-[var(--rule)]">
          <div className="grid grid-cols-3 font-body text-[10px] tracking-[0.3em] uppercase bg-[var(--bg-alt)] border-b border-[var(--rule)]">
            <div className="px-4 py-3 text-[var(--ink-soft)]">{lang === "zh" ? "维度" : "Axis"}</div>
            <div className="px-4 py-3 text-[var(--accent)] border-l border-[var(--rule)]">{lang === "zh" ? "刘邦" : "Liu Bang"}</div>
            <div className="px-4 py-3 text-[var(--ink-soft)] border-l border-[var(--rule)]">{lang === "zh" ? "项羽" : "Xiang Yu"}</div>
          </div>
          {LIU_VS_XIANG.map((row, i) => (
            <div key={i} className="grid grid-cols-3 border-b border-[var(--rule)] last:border-b-0">
              <div className="px-4 py-3 font-display text-base text-[var(--ink-soft)]">{t(row.axis, lang)}</div>
              <div className="px-4 py-3 font-display text-base border-l border-[var(--rule)]">{t(row.liu, lang)}</div>
              <div className="px-4 py-3 font-display text-base border-l border-[var(--rule)] text-[var(--ink-soft)]">{t(row.xiang, lang)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
