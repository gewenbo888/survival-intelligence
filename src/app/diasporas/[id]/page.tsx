"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { DIASPORA_BY_ID, DIASPORAS } from "@/data/diasporas";
import { DIMENSIONS } from "@/data/framework";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";

export default function DiasporaPage() {
  const { lang } = useApp();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const d = id ? DIASPORA_BY_ID[id] : undefined;
  if (!d) return notFound();

  const dims = d.dimensions
    .map((dim) => DIMENSIONS.find((x) => x.id === dim))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <SectionHeader
        eyebrow={{
          en: `Diaspora · ${d.range.en}`,
          zh: `离散 · ${d.range.zh}`,
        }}
        title={d.name}
        blurb={d.thesis}
      />

      <div className="max-w-4xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-10 mb-16">
        <aside className="space-y-6">
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
              {lang === "zh" ? "起源" : "Origin"}
            </div>
            <div className="font-display text-base leading-snug">{t(d.origin, lang)}</div>
          </div>
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
              {lang === "zh" ? "时间范围" : "Range"}
            </div>
            <div className="font-display text-base leading-snug">{t(d.range, lang)}</div>
          </div>
          <div>
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-2">
              {lang === "zh" ? "维度示例" : "Dimensions exemplified"}
            </div>
            <ul className="space-y-1">
              {dims.map((dim) => (
                <li key={dim.id} className="font-body text-sm flex items-center gap-2">
                  <span className="text-[var(--accent)]">{dim.glyph}</span>
                  {t(dim.name, lang)}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="md:col-span-2">
          <article className="serif-body text-base md:text-lg">
            {t(d.body, lang).split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </article>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 md:px-8 mb-16">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
          {lang === "zh" ? "支撑制度" : "Load-bearing institutions"}
        </div>
        <div className="grid sm:grid-cols-2 gap-px bg-[var(--rule)]">
          {d.institutions.map((inst, i) => (
            <div key={i} className="bg-[var(--bg)] p-5 flex flex-col gap-2">
              <div className="font-display text-lg">{t(inst.name, lang)}</div>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(inst.explain, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-8 mb-24">
        <div className="border-l-4 p-5 md:p-6 bg-[var(--bg-alt)]/50" style={{ borderColor: d.hue }}>
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--ink-soft)] mb-2">
            {lang === "zh" ? "诚实备注" : "Honest note"}
          </div>
          <p className="font-display text-base md:text-lg leading-relaxed">{t(d.pitfalls, lang)}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-8 pb-24">
        <div className="dotted-rule mb-8" />
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
          {lang === "zh" ? "其他案例" : "Other cases"}
        </div>
        <div className="flex flex-wrap gap-2">
          {DIASPORAS.filter((x) => x.id !== d.id).map((x) => (
            <Link
              key={x.id}
              href={`/diasporas/${x.id}`}
              className="font-body text-xs uppercase tracking-wider px-3 py-1.5 border border-[var(--rule)] hover:border-[var(--accent)]"
            >
              {t(x.shortName, lang)}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
