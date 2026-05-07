"use client";

import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { DIASPORAS } from "@/data/diasporas";

export default function DiasporasIndex() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Case II · Decentralized Continuity", zh: "案例 II · 去中心化的延续" }}
        title={{ en: "Six diaspora institutions, compared.", zh: "六支离散群体的制度——并置对比。" }}
        blurb={{
          en: "These cases differ in geography, religion, and historical context. They share an underlying institutional pattern: continuity preserved across centuries without territorial sovereignty, through portable legal, educational, and communal forms.",
          zh: "这些案例在地理、宗教与历史脉络上各异。它们共享一个底层的制度图样——在没有领土主权的情况下，通过可携的法律、教育与社群形式，使延续得以跨越数世纪。",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)] mb-24">
        {DIASPORAS.map((d) => (
          <Link
            key={d.id}
            href={`/diasporas/${d.id}`}
            className="group bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-7 md:p-8 flex flex-col gap-3 min-h-[16rem]"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl" style={{ color: d.hue }}>{d.glyph}</span>
              <span className="font-body text-[10px] tracking-wider uppercase text-[var(--ink-soft)]">
                {t(d.range, lang)}
              </span>
            </div>
            <h3 className="font-display text-2xl leading-tight">{t(d.name, lang)}</h3>
            <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(d.thesis, lang)}</p>
            <span className="mt-auto font-body text-[10px] uppercase tracking-wider text-[var(--accent)]">
              {lang === "zh" ? "进入 →" : "Open →"}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
