"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { ESSAYS } from "@/data/essays";

export default function EssaysPage() {
  const { lang } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const essay = open ? ESSAYS.find((e) => e.id === open) : null;

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Essays", zh: "文集" }}
        title={{ en: "Three long readings.", zh: "三篇长文。" }}
        blurb={{
          en: "Pulling the threads together — what survival intelligence is, what Liu Bang understood, and what civilizations without states have to teach us.",
          zh: "把线索合一——『生存智能』究竟为何、刘邦看懂了什么、以及那些没有国家的文明能教给我们什么。",
        }}
      />
      <div className="max-w-5xl mx-auto px-4 md:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)] mb-24">
        {ESSAYS.map((e) => (
          <button
            key={e.id}
            onClick={() => setOpen(e.id)}
            className="bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors p-7 md:p-8 text-left flex flex-col gap-4 min-h-[16rem]"
          >
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)]">
              {e.readingMin} {lang === "zh" ? "分钟读" : "min read"}
            </div>
            <h3 className="font-display text-2xl leading-tight">{t(e.title, lang)}</h3>
            <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(e.subtitle, lang)}</p>
            <span className="mt-auto font-body text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
              {lang === "zh" ? "翻开 →" : "Open →"}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {essay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--bg)]/97 backdrop-blur-md overflow-y-auto"
            onClick={() => setOpen(null)}
          >
            <article className="max-w-2xl mx-auto px-6 py-16 md:py-24" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setOpen(null)}
                className="font-body text-xs tracking-wider uppercase border border-[var(--rule)] px-3 py-1 mb-10 hover:border-[var(--accent)]"
              >
                ← {lang === "zh" ? "合上" : "Close"}
              </button>
              <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
                {essay.readingMin} {lang === "zh" ? "分钟读" : "min read"}
              </div>
              <h1 className="font-display text-4xl md:text-6xl leading-tight mb-4">{t(essay.title, lang)}</h1>
              <p className="font-display italic text-xl text-[var(--ink-soft)] mb-10">{t(essay.subtitle, lang)}</p>
              <div className="serif-body text-lg md:text-xl">
                {t(essay.body, lang).split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
