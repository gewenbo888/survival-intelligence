"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";
import { DIASPORAS } from "@/data/diasporas";
import { LIU_BANG_FIGURES } from "@/data/liu-bang";

export default function NetworksPage() {
  const { lang } = useApp();

  const han = LIU_BANG_FIGURES.slice(0, 6).map((f) => ({
    id: f.id,
    label: t(f.name, lang),
    glyph: f.glyph,
  }));
  const dia = DIASPORAS.map((d) => ({
    id: d.id,
    label: t(d.shortName, lang),
    glyph: d.glyph,
    hue: d.hue,
  }));

  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Network civilization layer", zh: "网络文明层" }}
        title={{ en: "Coordination without a central command.", zh: "无中央指挥的协同。" }}
        blurb={{
          en: "Both the Han coalition and diasporic communities operated as networks — not hierarchies. The visualization below shows two such networks side by side: load-bearing nodes whose loss is survivable precisely because none of them is alone.",
          zh: "汉初联盟与离散社群都以网络方式运作——不是层级。下图并置两种网络——其每一节点之缺失之所以可被吸收，正因任何一处都非孤立。",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 md:px-8 mb-12">
        <div className="parchment p-6 md:p-10 relative aspect-[16/9]">
          <svg viewBox="0 0 1000 560" className="absolute inset-0 w-full h-full p-4">
            {/* Han cluster on left */}
            <g>
              {han.map((n, i) => {
                const angle = (i / han.length) * Math.PI * 2;
                const cx = 250 + Math.cos(angle) * 140;
                const cy = 280 + Math.sin(angle) * 140;
                return (
                  <g key={n.id}>
                    <line x1="250" y1="280" x2={cx} y2={cy} stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="0.8" />
                    <circle cx={cx} cy={cy} r="20" fill="var(--bg)" stroke="var(--accent)" />
                    <text x={cx} y={cy + 5} textAnchor="middle" fill="var(--accent)" className="font-display" fontSize="14">
                      {n.glyph}
                    </text>
                    <text x={cx} y={cy + 38} textAnchor="middle" fill="currentColor" fontSize="10" className="font-body">
                      {n.label}
                    </text>
                  </g>
                );
              })}
              <circle cx="250" cy="280" r="34" fill="var(--accent)" />
              <text x="250" y="286" textAnchor="middle" fill="var(--bg)" fontSize="14" className="font-body">
                {lang === "zh" ? "汉" : "HAN"}
              </text>
            </g>

            {/* Diaspora cluster on right — no center, fully distributed */}
            <g>
              {dia.map((n, i) => {
                const angle = (i / dia.length) * Math.PI * 2;
                const cx = 750 + Math.cos(angle) * 160;
                const cy = 280 + Math.sin(angle) * 160;
                // connect each to its neighbors
                const next = dia[(i + 1) % dia.length];
                const nA = ((i + 1) / dia.length) * Math.PI * 2;
                const nx = 750 + Math.cos(nA) * 160;
                const ny = 280 + Math.sin(nA) * 160;
                return (
                  <g key={n.id}>
                    <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="var(--accent-2,_var(--accent))" strokeOpacity="0.5" strokeWidth="0.8" />
                    <circle cx={cx} cy={cy} r="20" fill="var(--bg)" stroke={n.hue || "var(--accent-2,_var(--accent))"} />
                    <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" className="font-display" fill={n.hue || "var(--accent-2,_var(--accent))"}>
                      {n.glyph}
                    </text>
                    <text x={cx} y={cy + 38} textAnchor="middle" fill="currentColor" fontSize="10" className="font-body">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Labels */}
            <text x="250" y="50" textAnchor="middle" fontSize="11" fill="var(--accent)" className="font-body" letterSpacing="3">
              {(lang === "zh" ? "中心—辐条" : "HUB & SPOKE").toUpperCase()}
            </text>
            <text x="750" y="50" textAnchor="middle" fontSize="11" fill="var(--accent-2,_var(--accent))" className="font-body" letterSpacing="3">
              {(lang === "zh" ? "网状去中心" : "DISTRIBUTED MESH").toUpperCase()}
            </text>
            <text x="250" y="540" textAnchor="middle" fontSize="11" fill="currentColor" className="font-body" opacity="0.6">
              {lang === "zh" ? "失去中心 → 系统瘫痪" : "Loss of center → system paralysis"}
            </text>
            <text x="750" y="540" textAnchor="middle" fontSize="11" fill="currentColor" className="font-body" opacity="0.6">
              {lang === "zh" ? "失去任一节点 → 网络重连" : "Loss of any node → mesh reroutes"}
            </text>
          </svg>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 pb-24 serif-body text-base md:text-lg">
        <p>
          {lang === "zh"
            ? "刘邦联盟在结构上仍是中心—辐条式的：辐条够长、够多——但断了刘邦本人，系统会陷入危机。这正是吕后此后十五年所做之事的重要性所在——她维持了那枚『中心』的延续，使制度得以从『围绕一人』变为『围绕一种治理方式』。"
            : "Liu Bang's coalition was still hub-and-spoke in shape: many long spokes, but cut Liu Bang himself and the system enters crisis. This is why Empress Lü's 15-year regency mattered — she preserved the hub long enough for the institution to migrate from 'organized around one man' to 'organized around a way of governing'."}
        </p>
        <p>
          {lang === "zh"
            ? "离散制度则相反——其设计前提便是无中心。塞法迪的学统在 1492 年西班牙驱逐令下并未消失——它在阿姆斯特丹、萨洛尼卡、奥斯曼境内重组。新朱尔法的家族商号在某个港口被关，便依靠其他港口的同伴持续经营。这种网络在每一笔具体交易上效率较低——但它的失败模式更温和。"
            : "Diaspora institutions are designed without a center. Sephardic learning did not vanish with the Spanish expulsion of 1492; it regrouped in Amsterdam, Salonika, and Ottoman lands. New Julfan family firms shut out of one port operated through partners in the next. The network is less efficient on any individual transaction; its failure mode is gentler."}
        </p>
        <p>
          {lang === "zh"
            ? "对比所揭示的不是一种比另一种好——而是它们的优劣方向相反：中心化系统在峰值更强而在崩溃中更脆；分布式系统在峰值更慢而在崩溃中更稳。"
            : "What the comparison reveals is not that one form is better. Their strengths are diagonally opposite: centralized systems are stronger at peak and more fragile in collapse; distributed systems are slower at peak and more durable in collapse."}
        </p>
      </div>
    </>
  );
}
