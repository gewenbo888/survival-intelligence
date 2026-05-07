"use client";

import { useApp, t } from "@/contexts/Providers";
import SectionHeader from "@/components/SectionHeader";

const ARTIFACTS: { era: { en: string; zh: string }; year: string; name: { en: string; zh: string }; body: { en: string; zh: string } }[] = [
  { era: { en: "Han bureaucracy", zh: "汉初官制" },        year: "c. 200 BCE", name: { en: "Codified Han law (jiu zhang lü)",         zh: "汉九章律" },                body: { en: "Built on archives Xiao He saved from Qin. Made governance reproducible across magistrates.", zh: "建立于萧何保下的秦档案之上。使治理在不同县令之间得以可复制。" } },
  { era: { en: "Han history",     zh: "汉史" },           year: "c. 90 BCE",  name: { en: "Sima Qian's Shiji",                       zh: "司马迁《史记》" },         body: { en: "First systematic Chinese history. Made political memory portable beyond the court.",          zh: "中国第一部纪传体通史。把政治记忆带出宫廷，使其可携。" } },
  { era: { en: "Rabbinic",        zh: "拉比传统" },        year: "c. 200 CE",  name: { en: "Mishnah",                                 zh: "《密西拿》" },              body: { en: "Compiles centuries of oral tradition into written form precisely after the Temple's destruction.", zh: "在圣殿被毁之后——把数百年口传传统编为成文。" } },
  { era: { en: "Rabbinic",        zh: "拉比传统" },        year: "c. 500 CE",  name: { en: "Babylonian Talmud",                       zh: "《巴比伦塔木德》" },        body: { en: "Adds layered commentary; the corpus becomes a study object as well as a legal text.",         zh: "增以层层注释；该文本同时是法律文本，也成为学习对象本身。" } },
  { era: { en: "Armenian",        zh: "亚美尼亚" },        year: "c. 405 CE",  name: { en: "Mesropian alphabet",                      zh: "梅斯罗布字母" },            body: { en: "Purpose-built script for translation; later, technology of trust at distance.",                  zh: "为翻译而专造的字母——后来成为远距离信任的技术。" } },
  { era: { en: "Tang/Song",       zh: "唐宋" },           year: "605 / 960 CE", name: { en: "Imperial examinations (keju)",         zh: "科举制" },                  body: { en: "Selects bureaucrats by canonical text mastery, not birth. Memory of texts becomes path to power.", zh: "以经籍熟练度——而非出身——选拔官员。文本记忆成为通向权力之路。" } },
  { era: { en: "Medieval",        zh: "中世纪" },          year: "c. 11th c.", name: { en: "Responsa literature",                     zh: "答覆文献（responsa）" },     body: { en: "Written rabbinic answers to community questions; precedent without a supreme court.",          zh: "拉比对社群问题的成文答覆——无最高法院的判例体系。" } },
  { era: { en: "Diaspora",        zh: "离散" },           year: "16th c. CE", name: { en: "Lineage genealogies (zupu)",              zh: "族谱" },                    body: { en: "Hakka and southern Chinese clans recorded descent over many generations to enable cross-distance trust.", zh: "客家与华南宗族世代登记族谱，以使跨地之信任成为可能。" } },
  { era: { en: "Early modern",    zh: "近代早期" },        year: "17th c. CE", name: { en: "New Julfan commercial code",              zh: "新朱尔法商规" },            body: { en: "Standardized accounting and shorthand correspondence enabled trans-imperial trade.",            zh: "标准化的会计与速记通信——使跨帝国贸易得以可行。" } },
  { era: { en: "Reformation",     zh: "宗教改革" },        year: "16th c. CE", name: { en: "Consistory minutes",                       zh: "Consistory 议事录" },        body: { en: "Reformed elder-council written records made governance reproducible in any host city.",          zh: "归正宗长老议会的成文记录——使治理在任一接纳城市都可被复制。" } },
];

export default function MemoryPage() {
  const { lang } = useApp();
  return (
    <>
      <SectionHeader
        eyebrow={{ en: "Memory & education", zh: "记忆与教育" }}
        title={{ en: "Civilizations are texts that found a way to keep being read.", zh: "文明，是找到方法继续被读下去的文本。" }}
        blurb={{
          en: "Knowledge transmission is the engineering problem behind survival intelligence. The cultures that survive long shocks tend to have written what mattered, taught it on a fixed schedule, and made the corpus too distributed to be erased by a single defeat.",
          zh: "知识传承是『生存智能』背后的工程问题。挺过长期冲击的文化，通常都把要紧之事写下来，按固定的节奏传授——并把整个文本库分散到无法被单一败局抹去的程度。",
        }}
      />

      <section className="max-w-5xl mx-auto px-4 md:px-8 mb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)]">
          {ARTIFACTS.map((a, i) => (
            <article key={i} className="bg-[var(--bg)] p-6 flex flex-col gap-2">
              <div className="font-mono text-[12px] text-[var(--accent)]">{a.year}</div>
              <h3 className="font-display text-xl leading-tight">{t(a.name, lang)}</h3>
              <div className="font-body text-[10px] tracking-wider uppercase text-[var(--ink-soft)]">
                {t(a.era, lang)}
              </div>
              <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed mt-2">{t(a.body, lang)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-8 pb-24 serif-body text-base md:text-lg">
        <h2 className="font-display text-2xl md:text-3xl mb-6">
          {lang === "zh" ? "三种把知识做成基础设施的方式。" : "Three ways to build knowledge as infrastructure."}
        </h2>
        <p>
          <strong>{lang === "zh" ? "1. 成文化 — " : "1. Codification — "}</strong>
          {lang === "zh"
            ? "把口传变成书面。它把知识从『某个人记得』变成『任何人都可读』。汉律、密西拿、塔木德、答覆文献、族谱——都属于这一类。"
            : "writing what was previously oral. This converts knowledge from 'a particular person remembers' to 'any person can read'. Han law, the Mishnah, the Talmuds, responsa literature, and lineage genealogies all belong here."}
        </p>
        <p>
          <strong>{lang === "zh" ? "2. 学习作为日常仪式 — " : "2. Daily-ritual study — "}</strong>
          {lang === "zh"
            ? "Beit midrash、四书五经的诵读、儒家的家训——这些把每日的学习编织进生活节奏，使没有任何一代人能在不学的情况下把传统传下去。"
            : "the beit midrash, the recitation of the Four Books and Five Classics, the Confucian household precept — these weave daily study into the rhythm of life, ensuring no generation can pass on the tradition without learning it."}
        </p>
        <p>
          <strong>{lang === "zh" ? "3. 冗余的副本 — " : "3. Redundant copies — "}</strong>
          {lang === "zh"
            ? "把同一份文本放在许多地方。亚历山大图书馆只有一座——一旦烧掉，就没了。塔木德则散布在每一个犹太社群里——任一处的损失都无法终结其整体。"
            : "the same text in many places. The Library of Alexandria existed in one location; when it burned, that was the end. The Talmud existed in every Jewish community; the loss of any one could not end the whole."}
        </p>
        <p>
          {lang === "zh"
            ? "这三种机制——成文化、日常学习、冗余副本——共同构成了使一种文化在没有国家保护的情况下也能延续的最小制度集。"
            : "These three mechanisms — codification, daily study, redundancy — together constitute the minimum institutional kit that lets a culture persist without state protection."}
        </p>
      </section>
    </>
  );
}
