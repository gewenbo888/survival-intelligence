"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useApp, t } from "@/contexts/Providers";
import { DIMENSIONS } from "@/data/framework";
import { DIASPORAS } from "@/data/diasporas";
import { useEffect, useState } from "react";

export default function Home() {
  const { lang, reducedMotion } = useApp();
  const fullTitle =
    lang === "zh"
      ? "怎样的文明能挺过冲击？"
      : "What kind of civilization survives shocks?";
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (reducedMotion) {
      setTyped(fullTitle);
      return;
    }
    setTyped("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(fullTitle.slice(0, i));
      if (i >= fullTitle.length) clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, [fullTitle, reducedMotion]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18"/>
                <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.05"/>
              </linearGradient>
            </defs>
            {/* Faux network of dots and lines */}
            {Array.from({ length: 28 }).map((_, i) => {
              const cx = ((i * 137) % 1000);
              const cy = ((i * 73) % 600);
              return <circle key={i} cx={cx} cy={cy} r="2" fill="url(#grad)" />;
            })}
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-20 md:pt-32 pb-20 md:pb-28">
          <div className="font-body text-[11px] tracking-[0.4em] uppercase text-[var(--accent)] mb-6">
            {lang === "zh" ? "比较文明 · 制度路径 · 双语" : "Comparative · Institutional · Bilingual"}
          </div>
          <h1 className="font-display text-5xl md:text-7xl xl:text-8xl leading-[1.05] tracking-tight max-w-5xl">
            {typed}
            <span className="inline-block w-[0.5ch] h-[0.85em] -mb-[0.05em] ml-1 bg-[var(--accent)] animate-shimmer align-baseline" />
          </h1>

          <p className="mt-8 max-w-2xl font-body text-base md:text-lg text-[var(--ink-soft)] leading-relaxed">
            {lang === "zh"
              ? "这不是关于哪一群人比另一群人更强的网站。它研究的是制度——议会、法庭、学塾、贸易网、亲族链——以及具备『协同优于英雄』直觉的领导者。它把刘邦的崛起，与跨多个时代、多个大陆的若干离散社群案例并置——以观察使长期生存得以可能的、可重复的模式。"
              : "This is not a site about which peoples are better than others. It studies institutions — councils, courts, schools, trade networks, kin systems — and leaders whose intuition was that coordination beats heroism. It places Liu Bang's rise alongside several diaspora cases across centuries and continents to look at the repeatable patterns that make long-run survival possible."}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/framework"
              className="inline-flex items-center gap-3 border border-[var(--accent)] px-7 py-3 font-body text-sm tracking-[0.2em] uppercase hover:bg-[var(--accent)] hover:text-[var(--bg)] transition-colors"
            >
              {lang === "zh" ? "进入框架" : "Read the framework"} →
            </Link>
            <Link
              href="/method"
              className="inline-flex items-center gap-3 border border-[var(--rule)] px-7 py-3 font-body text-sm tracking-wider uppercase hover:border-[var(--accent)] transition-colors"
            >
              {lang === "zh" ? "本平台不主张什么" : "What this site is not"}
            </Link>
          </div>
        </div>
      </section>

      {/* THE EQUATION */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
            {lang === "zh" ? "工作定义" : "Working definition"}
          </div>
          <h2 className="font-display text-3xl md:text-5xl leading-tight max-w-4xl">
            {lang === "zh" ? "生存智能是几样东西，加起来。" : "Survival intelligence is the sum of several things."}
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-px bg-[var(--rule)]">
            {DIMENSIONS.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-[var(--bg)] p-7 flex flex-col gap-3 min-h-[14rem]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-[var(--accent)]">{d.glyph}</span>
                  <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[var(--ink-soft)]">{i + 1}/6</span>
                </div>
                <h3 className="font-display text-xl leading-tight">{t(d.name, lang)}</h3>
                <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(d.oneLine, lang)}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 font-body text-sm text-[var(--ink-soft)]">
            <Link href="/framework" className="hover:text-[var(--accent)]">
              {lang === "zh" ? "完整框架 →" : "Full framework →"}
            </Link>
          </div>
        </div>
      </section>

      {/* TWO STRANDS */}
      <section>
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-px bg-[var(--rule)]">
          <Link href="/liu-bang" className="group bg-[var(--bg)] p-9 md:p-12 hover:bg-[var(--bg-alt)] transition-colors">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
              {lang === "zh" ? "案例 I · 适应性领导" : "Case I · Adaptive leadership"}
            </div>
            <h3 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              {lang === "zh" ? "刘邦与汉的协同结构" : "Liu Bang and the Han coalition"}
            </h3>
            <p className="font-body text-sm md:text-base text-[var(--ink-soft)] leading-relaxed mb-6">
              {lang === "zh"
                ? "一位平民出身的领导者——他几乎在每一项具体本事上都不如对手——却赢了内战、立了帝国，原因在于他能够把比自己强的人组织起来。"
                : "A peasant-born leader who, on almost every individual skill, was inferior to his rival — and yet won the civil war and founded an empire by knowing how to organize people stronger than himself."}
            </p>
            <span className="font-body text-xs uppercase tracking-wider text-[var(--accent)]">
              {lang === "zh" ? "进入 →" : "Open →"}
            </span>
          </Link>

          <Link href="/diasporas" className="group bg-[var(--bg)] p-9 md:p-12 hover:bg-[var(--bg-alt)] transition-colors">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
              {lang === "zh" ? "案例 II · 去中心化延续" : "Case II · Decentralized continuity"}
            </div>
            <h3 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              {lang === "zh" ? "六支离散群体的制度" : "Six diaspora institutions"}
            </h3>
            <p className="font-body text-sm md:text-base text-[var(--ink-soft)] leading-relaxed mb-6">
              {lang === "zh"
                ? "犹太、亚美尼亚、帕西、客家、胡格诺、海外华人——六个由迁徙塑造的群体，分别如何构建出在没有领土主权时仍可保住延续性的可携制度。"
                : "Jewish, Armenian, Parsi, Hakka, Huguenot, and Overseas Chinese — six communities shaped by movement, each of which built portable institutions that preserved continuity without territorial sovereignty."}
            </p>
            <span className="font-body text-xs uppercase tracking-wider text-[var(--accent)]">
              {lang === "zh" ? "进入 →" : "Open →"}
            </span>
          </Link>
        </div>
      </section>

      {/* DIASPORA STRIP */}
      <section className="border-y border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-6">
            {lang === "zh" ? "六支离散" : "The six diasporas"}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[var(--rule)]">
            {DIASPORAS.map((d) => (
              <Link
                key={d.id}
                href={`/diasporas/${d.id}`}
                className="bg-[var(--bg)] p-5 hover:bg-[var(--bg-alt)] transition-colors flex flex-col gap-2 min-h-[10rem]"
              >
                <span className="font-display text-3xl" style={{ color: d.hue }}>{d.glyph}</span>
                <span className="font-display text-base leading-tight">{t(d.shortName, lang)}</span>
                <span className="font-body text-[10px] tracking-wider text-[var(--ink-soft)] mt-auto">
                  {t(d.range, lang)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GUARDRAILS */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-6">
          {lang === "zh" ? "本平台不主张什么" : "What this platform is not"}
        </div>
        <div className="space-y-4 font-display text-xl md:text-2xl leading-snug">
          <p className="border-l-2 border-[var(--rule)] pl-5">
            {lang === "zh" ? "不是种族优越论的网站。" : "Not a site about ethnic superiority."}
          </p>
          <p className="border-l-2 border-[var(--rule)] pl-5">
            {lang === "zh" ? "不依赖生物学解释。" : "Not reliant on biological explanations."}
          </p>
          <p className="border-l-2 border-[var(--rule)] pl-5">
            {lang === "zh" ? "对阴谋论框架明确拒绝。" : "Explicitly rejecting conspiratorial framings."}
          </p>
          <p className="border-l-2 border-[var(--accent)] pl-5">
            {lang === "zh" ? "强调制度、激励与历史。" : "Emphasizing institutions, incentives, and history."}
          </p>
        </div>
        <div className="mt-8">
          <Link href="/method" className="font-body text-sm uppercase tracking-wider text-[var(--accent)] hover:underline">
            {lang === "zh" ? "完整方法论 →" : "Full methodology →"}
          </Link>
        </div>
      </section>

      {/* PORTABLE SOVEREIGN INFRASTRUCTURE */}
      <section className="border-t border-[var(--rule)] bg-[var(--bg-alt)]/50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-3xl mb-10">
            <div className="font-body text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-3">
              {lang === "zh" ? "可携制度 · PORTABLE INFRASTRUCTURE" : "PORTABLE INSTITUTIONS · EXECUTION STACK"}
            </div>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              {lang === "zh"
                ? "没有自有基础设施，再强的个体也会被平台抽成与封号淘汰。"
                : "Without owned rails, even resilient builders bleed 10% to platform lock-in."}
            </h2>
            <p className="mt-4 font-body text-sm md:text-base text-[var(--ink-soft)] leading-relaxed">
              {lang === "zh"
                ? "依赖单点租借平台每周白白损失 20 小时与 $1,739 分散订阅费（含 12% 抽成）。经过 30 天实测 83 套在线 MCP 与 x402 工具，但是大多数创作者仍缺少可携收款与算力制度，因此我们把全套体系压缩为两条直连 ?sku= 路径。"
                : "Rented SaaS & 12% platform cuts drain $1,739 and 20+ hours a week. After 30 days testing 83 live MCP & x402 services, however, most indie builders still lack portable payment and execution rails — so we packaged two direct ?sku= sovereign paths."}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="https://psyverse.fun/pay?src=survival-intelligence&sku=master"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[var(--accent)]/50 bg-[var(--bg)] p-7 hover:border-[var(--accent)] transition-colors"
            >
              <div className="font-body text-[10px] tracking-[0.26em] uppercase text-[var(--accent)] mb-2">
                {lang === "zh" ? "五卷全集 · ¥99 / ¥199 · 1v1 ¥2,999" : "Master Edition · $29 / $49 · 1v1 $499"}
              </div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight group-hover:text-[var(--accent)] transition-colors">
                {lang === "zh" ? "《现实主权：一人工业联合体》" : "Reality Sovereignty"}
              </h3>
              <p className="mt-3 font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "18 万字五卷本实践论 + 离线交互 Web-Book + Obsidian 双链知识库，面向个人工业联合体与硅基智能体架构。"
                  : "180,000-word 5-volume treatise + offline Web-Book + Obsidian dual-link vault for building an autonomous, portable operation."}
              </p>
              <div className="mt-5 font-body text-xs tracking-[0.18em] uppercase text-[var(--accent)]">
                {lang === "zh" ? "直达自贩机解锁 ?sku=master →" : "Unlock Master Edition via ?sku=master →"}
              </div>
            </a>
            <a
              href="https://psyverse.fun/pay?src=survival-intelligence&sku=sovereign-ai#arsenal"
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[var(--rule)] bg-[var(--bg)] p-7 hover:border-[var(--accent)] transition-colors"
            >
              <div className="font-body text-[10px] tracking-[0.26em] uppercase text-[var(--ink-soft)] mb-2">
                {lang === "zh" ? "81 件套源码 · $59 打包（单买 $1,739 · 省 $1,680）" : "All-81-Kit Bundle · $59 vs $1,739 (Save $1,680)"}
              </div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight group-hover:text-[var(--accent)] transition-colors">
                {lang === "zh" ? "Sovereign AI Hub（83 工具 · 81 源码包）" : "Sovereign AI Hub (83 Tools · 81 Kits)"}
              </h3>
              <p className="mt-3 font-body text-sm text-[var(--ink-soft)] leading-relaxed">
                {lang === "zh"
                  ? "83 款在线 Base USDC x402 API 与 MCP 端点 + 81 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签，零平台抽成。"
                  : "83 live Base USDC x402 APIs & MCP endpoints plus 81 self-hosted Node/CLI kits with 5-chain USDC/USDT verification."}
              </p>
              <div className="mt-5 font-body text-xs tracking-[0.18em] uppercase text-[var(--ink)] group-hover:text-[var(--accent)]">
                {lang === "zh" ? "直达解锁 81 件套 ($59) →" : "Unlock All-81-Kit ($59) via ?sku=sovereign-ai →"}
              </div>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 font-body text-xs tracking-[0.16em] uppercase text-[var(--ink-soft)]">
            <a href="https://sovereign-ai.psyverse.fun/?src=survival-intelligence" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline transition-colors">
              {lang === "zh" ? "浏览 83 款在线 x402 工具 ↗" : "Browse 83 Live x402 Tools ↗"}
            </a>
            <a href="https://psyverse.fun/pay?src=survival-intelligence&sku=solofoundry#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors">
              {lang === "zh" ? "Solo Foundry 独立建造包 (¥99/$29) ↗" : "Solo Foundry Kit ($29) ↗"}
            </a>
            <a href="https://ai-for-money.psyverse.fun/?src=survival-intelligence" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors">
              {lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}
            </a>
            <a href="https://psyverse.fun/payment?src=survival-intelligence" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors">
              {lang === "zh" ? "微信 · 支付宝 · Base USDC · PayPal ↗" : "WeChat · Alipay · Base USDC · PayPal ↗"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
