"use client";

import Link from "next/link";
import { useApp, t } from "@/contexts/Providers";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const NAV: { href: string; label: { en: string; zh: string } }[] = [
  { href: "/",                label: { en: "Overview",       zh: "概览" } },
  { href: "/framework",       label: { en: "Framework",      zh: "框架" } },
  { href: "/liu-bang",        label: { en: "Liu Bang",       zh: "刘邦" } },
  { href: "/diasporas",       label: { en: "Diasporas",      zh: "离散群体" } },
  { href: "/comparison",      label: { en: "Comparison",     zh: "对比" } },
  { href: "/collapse",        label: { en: "Collapse",       zh: "崩溃与重建" } },
  { href: "/networks",        label: { en: "Networks",       zh: "网络" } },
  { href: "/memory",          label: { en: "Memory",         zh: "记忆" } },
  { href: "/essays",          label: { en: "Essays",         zh: "文集" } },
  { href: "/method",          label: { en: "Method",         zh: "方法论" } },
];

export default function Chrome({ children }: { children: React.ReactNode }) {
  const { lang, setLang, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/75 border-b border-[var(--rule)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative inline-block w-7 h-7">
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <circle cx="16" cy="16" r="11" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5"/>
                <line x1="2" y1="16" x2="30" y2="16" stroke="var(--accent)" strokeWidth="0.8" opacity="0.6"/>
                <line x1="16" y1="2" x2="16" y2="30" stroke="var(--accent)" strokeWidth="0.8" opacity="0.6"/>
                <circle cx="16" cy="16" r="3" fill="var(--accent)"/>
              </svg>
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-lg tracking-tight">Survival Intelligence</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)] font-body">生存智能</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 font-body text-[12px]">
            {NAV.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors uppercase tracking-wider"
              >
                {t(item.label, lang)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "zh" : "en")}
              className="font-body text-[12px] tracking-wider px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--accent)] transition-colors uppercase"
            >
              {lang === "en" ? "中文" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="font-body text-[12px] px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--accent)] transition-colors"
              aria-label="toggle theme"
            >
              {theme === "dark" ? "☾" : "☀"}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden font-body text-[12px] px-2.5 py-1 border border-[var(--rule)] hover:border-[var(--accent)] transition-colors"
              aria-label="open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--bg)]/95 backdrop-blur-lg"
            onClick={() => setOpen(false)}
          >
            <div className="max-w-md mx-auto px-8 pt-24" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 font-body text-sm px-3 py-1 border border-[var(--rule)]"
              >
                ✕
              </button>
              <ul className="space-y-3">
                {NAV.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-display text-2xl border-b border-[var(--rule)]"
                    >
                      {t(it.label, lang)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-[80vh]">{children}</main>

      <footer className="border-t border-[var(--rule)] mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 font-body text-[12px] text-[var(--ink-soft)] grid md:grid-cols-3 gap-6">
          <div>
            <div className="font-display text-base text-[var(--ink)]">Survival Intelligence · 生存智能</div>
            <div className="mt-1 opacity-70">
              {lang === "zh"
                ? "适应性领导、去中心化协同与长期韧性的比较研究。"
                : "A comparative study of adaptive leadership and decentralized resilience."}
            </div>
          </div>
          <div className="text-[11px] leading-relaxed opacity-80 max-w-md">
            {lang === "zh"
              ? "本平台明确反对种族优越论与阴谋论框架。所述案例皆以制度、激励与历史为依据，而非以生物学或本质化的群体特征为依据。"
              : "This platform explicitly rejects ethnic-superiority and conspiratorial framings. All cases here are presented through institutions, incentives, and history — not biology or essentialized group traits."}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
            <a href="https://psyverse.fun/pay?src=survival-intelligence&sku=master" className="hover:text-[var(--accent)]" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "《现实主权》(¥99/¥199)" : "Reality Sovereignty ($29/$49)"}
            </a>
            <a href="https://psyverse.fun/pay?src=survival-intelligence&sku=sovereign-ai#arsenal" className="hover:text-[var(--accent)]" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "81 套 AI 源码 ($59)" : "81 AI Kits ($59)"}
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=survival-intelligence" className="hover:text-[var(--accent)]" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "83 款 x402 API" : "83 Live x402 APIs"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=survival-intelligence" className="hover:text-[var(--accent)]" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "AI 搞钱配方" : "AI for Money"}
            </a>
            <a href="https://psyverse.fun/payment?src=survival-intelligence" className="hover:text-[var(--accent)]" target="_blank" rel="noopener noreferrer">
              {lang === "zh" ? "统一收款" : "Payment"}
            </a>
            <Link href="/method" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "方法论与守则" : "Method & guardrails"}
            </Link>
            <a href="https://psyverse.fun" className="hover:text-[var(--accent)]" target="_blank" rel="noreferrer">
              psyverse.fun
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
