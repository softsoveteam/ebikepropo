"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  ChartIcon,
  CloseIcon,
  FolderIcon,
  FunnelIcon,
  SearchIcon,
  SeoIcon,
  ShieldIcon,
  WalletIcon,
} from "./icons";

type ModuleId = "overview" | "audit" | "keywords" | "content" | "authority" | "merchant";

type Finding = {
  id: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  copy: string;
  fix: string;
};

type Keyword = {
  term: string;
  volume: string;
  difficulty: number;
  intent: string;
  tier: "Tier 1" | "Tier 2" | "Tier 3";
};

const findings: Finding[] = [
  {
    id: "F-01",
    title: "Broken canonical on the pillow page",
    severity: "Critical",
    copy: "The product page tells Google its real address is a URL that returns an error. That can stop the most important page from being indexed.",
    fix: "Point every canonical at itself and 301 the dead URL in week 1.",
  },
  {
    id: "F-02",
    title: "Search Console, Bing and GA4 not connected",
    severity: "Critical",
    copy: "Google, Bing and Yahoo publish free performance data. None of it is being collected, so every decision so far has been made blind.",
    fix: "Verify GSC, Bing Webmaster Tools and GA4 in week 1. Bing also covers Yahoo.",
  },
  {
    id: "F-03",
    title: "Missing legal and trust pages",
    severity: "Critical",
    copy: "No privacy, terms, shipping or returns. Google looks for these on a health-adjacent product, and ads / Merchant Center need them.",
    fix: "Write and footer-link privacy, terms, shipping and returns in week 2.",
  },
  {
    id: "F-04",
    title: "No Product, Review or FAQ schema",
    severity: "High",
    copy: "Price, stars and FAQs cannot appear in results. AI engines also cannot read the pillow reliably.",
    fix: "Ship Product, Review, FAQ, Organization and Breadcrumb schema on every key page.",
  },
  {
    id: "F-05",
    title: "Google Merchant Center not connected",
    severity: "High",
    copy: "The product is not in Shopping or free listings. Commercial queries never see a Dr.Prime product card.",
    fix: "Connect Merchant Center, submit a clean product feed, and keep titles, GTIN and availability in sync.",
  },
  {
    id: "F-06",
    title: "Thin footprint — ~8 pages, no blog",
    severity: "High",
    copy: "Almost nothing for Google to index. No informational content to capture stiff-neck and sleep questions.",
    fix: "Restructure the site, add use-case and problem pages, then publish 15+ mapped blog posts.",
  },
  {
    id: "F-07",
    title: "Placeholder text live on Contact",
    severity: "High",
    copy: "Draft filler is still published — visible to customers and to Google.",
    fix: "Replace copy in the redesign pass and re-index the page.",
  },
  {
    id: "F-08",
    title: "Legacy URLs and obsolete meta keywords",
    severity: "Medium",
    copy: "An old version of the site is still indexed. Meta keyword tags remain on every page — unused since 2009.",
    fix: "Redirect or remove historic junk. Strip templated meta keywords.",
  },
];

const keywords: Keyword[] = [
  { term: "memory foam pillow", volume: "49,500", difficulty: 42, intent: "Buy", tier: "Tier 1" },
  { term: "neck pain pillow", volume: "49,500", difficulty: 28, intent: "Buy", tier: "Tier 1" },
  { term: "pillow for neck pain", volume: "40,500", difficulty: 29, intent: "Buy", tier: "Tier 1" },
  { term: "cervical pillow", volume: "33,100", difficulty: 38, intent: "Buy", tier: "Tier 1" },
  { term: "best pillow for neck pain", volume: "27,100", difficulty: 33, intent: "Compare", tier: "Tier 1" },
  { term: "cooling pillow", volume: "27,100", difficulty: 24, intent: "Buy", tier: "Tier 1" },
  { term: "cervical memory foam pillow", volume: "12,100", difficulty: 28, intent: "Buy", tier: "Tier 2" },
  { term: "side sleeper memory foam pillow", volume: "8,100", difficulty: 24, intent: "Buy", tier: "Tier 2" },
  { term: "cervical pillow with memory foam", volume: "6,600", difficulty: 21, intent: "Buy", tier: "Tier 2" },
  { term: "cooling pillow memory foam", volume: "5,400", difficulty: 36, intent: "Buy", tier: "Tier 2" },
  { term: "stiff neck after sleep", volume: "5,400", difficulty: 16, intent: "Learn", tier: "Tier 3" },
  { term: "how to sleep with a stiff neck", volume: "4,400", difficulty: 23, intent: "Learn", tier: "Tier 3" },
  { term: "why does my neck hurt when i wake up", volume: "1,900", difficulty: 26, intent: "Learn", tier: "Tier 3" },
  { term: "stiff neck ice or heat", volume: "4,400", difficulty: 34, intent: "Learn", tier: "Tier 3" },
];

const articles = [
  { n: 1, title: "Stiff Neck After Sleeping: Causes and Fixes", kw: "stiff neck after sleep", vol: "5,400" },
  { n: 2, title: "Why Does My Neck Hurt When I Wake Up?", kw: "why does my neck hurt when i wake up", vol: "1,900" },
  { n: 3, title: "How to Sleep With a Stiff Neck", kw: "how to sleep with a stiff neck", vol: "4,400" },
  { n: 4, title: "Ice or Heat for a Stiff Neck", kw: "stiff neck ice or heat", vol: "4,400" },
  { n: 5, title: "What Causes a Stiff Neck", kw: "stiff neck cause", vol: "6,600" },
  { n: 6, title: "How to Cure a Stiff Neck Fast", kw: "cure a stiff neck", vol: "8,100" },
  { n: 7, title: "Best Pillow for Neck Pain: Buyer’s Guide", kw: "best pillow for neck pain", vol: "27,100" },
  { n: 8, title: "Pillow Guide for Side Sleepers", kw: "side sleeper memory foam pillow", vol: "8,100" },
];

const nav: { id: ModuleId; label: string; icon: typeof ChartIcon }[] = [
  { id: "overview", label: "Overview", icon: ChartIcon },
  { id: "audit", label: "Audit", icon: ShieldIcon },
  { id: "keywords", label: "Keywords", icon: FunnelIcon },
  { id: "content", label: "Content", icon: FolderIcon },
  { id: "authority", label: "Authority", icon: SeoIcon },
  { id: "merchant", label: "Merchant", icon: WalletIcon },
];

function severityClass(level: Finding["severity"]) {
  if (level === "Critical") return "bg-rose-500/15 text-rose-300";
  if (level === "High") return "bg-amber-500/15 text-amber-300";
  if (level === "Medium") return "bg-sky-500/15 text-sky-300";
  return "bg-white/10 text-white/60";
}

export function SeoDemo() {
  const [moduleId, setModuleId] = useState<ModuleId>("overview");
  const [query, setQuery] = useState("");
  const [findingId, setFindingId] = useState<string | null>("F-01");
  const [keywordTerm, setKeywordTerm] = useState<string | null>("neck pain pillow");
  const [articleN, setArticleN] = useState<number | null>(1);

  const finding = findings.find((item) => item.id === findingId) ?? null;
  const keyword = keywords.find((item) => item.term === keywordTerm) ?? null;
  const article = articles.find((item) => item.n === articleN) ?? null;

  const filteredKeywords = useMemo(() => {
    const q = query.toLowerCase();
    return keywords.filter(
      (item) =>
        item.term.includes(q) ||
        item.tier.toLowerCase().includes(q) ||
        item.intent.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div id="demo" className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#101018]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#0b0b10] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 rounded-lg border border-white/8 bg-black/30 px-3 py-1 text-center text-[11px] text-white/40">
          seo.softsove.com / mydrprime.com
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Live audit
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet text-white">
            <SearchIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-white">Dr.Prime SEO desk</p>
            <p className="truncate text-[10px] text-white/40">mydrprime.com · pillow product</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative hidden md:block">
            <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setModuleId("keywords");
              }}
              placeholder="Search keywords…"
              className="w-48 rounded-lg border border-white/10 bg-black/30 py-1.5 pl-8 pr-3 text-[12px] text-white outline-none placeholder:text-white/30 focus:border-lilac"
            />
          </label>
          <div className="text-right leading-tight">
            <p className="text-[11px] font-semibold text-white">August 2026</p>
            <p className="text-[10px] text-lilac">Baseline report</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[168px_1fr]">
        <aside className="border-b border-white/8 p-2 lg:border-b-0 lg:border-r">
          <div className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => {
              const active = moduleId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setModuleId(item.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left text-[12px] font-semibold transition ${
                    active ? "bg-violet text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-h-[420px] p-3 sm:p-4">
          {moduleId === "overview" && <Overview onOpen={(id) => setModuleId(id)} />}

          {moduleId === "audit" && (
            <div className={`grid gap-3 ${finding ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head title="What is holding the site back" hint="Click a finding. Two of these are critical." />
                <div className="divide-y divide-white/6">
                  {findings.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFindingId(item.id)}
                      className={`flex w-full items-start justify-between gap-3 px-3 py-3 text-left hover:bg-white/5 ${
                        findingId === item.id ? "bg-violet/15" : ""
                      }`}
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-white">{item.title}</p>
                        <p className="mt-0.5 text-[10px] text-white/40">{item.id}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${severityClass(item.severity)}`}
                      >
                        {item.severity}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              {finding && (
                <Panel kicker={finding.id} title={finding.title} onClose={() => setFindingId(null)}>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${severityClass(finding.severity)}`}
                  >
                    {finding.severity}
                  </span>
                  <p className="mt-3 text-[12px] leading-5 text-white/60">{finding.copy}</p>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-lilac">Month 1 fix</p>
                  <p className="mt-1 text-[12px] leading-5 text-white/70">{finding.fix}</p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "keywords" && (
            <div className={`grid gap-3 ${keyword ? "xl:grid-cols-[1.4fr_0.8fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head
                  title="Keyword opportunity"
                  hint="600,000+ monthly US searches in this category. Click a term."
                />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-[12px]">
                    <thead className="text-[10px] uppercase tracking-wider text-white/35">
                      <tr>
                        <th className="px-3 py-2 font-medium">Keyword</th>
                        <th className="px-3 py-2 font-medium">Volume</th>
                        <th className="px-3 py-2 font-medium">KD</th>
                        <th className="px-3 py-2 font-medium">Tier</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      {filteredKeywords.map((item) => (
                        <tr
                          key={item.term}
                          onClick={() => setKeywordTerm(item.term)}
                          className={`cursor-pointer hover:bg-white/5 ${keywordTerm === item.term ? "bg-violet/15" : ""}`}
                        >
                          <td className="px-3 py-2.5 font-semibold text-white">{item.term}</td>
                          <td className="px-3 py-2.5 text-white/60">{item.volume}</td>
                          <td className="px-3 py-2.5 text-white/60">{item.difficulty}</td>
                          <td className="px-3 py-2.5 text-lilac">{item.tier}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {keyword && (
                <Panel kicker={keyword.tier} title={keyword.term} onClose={() => setKeywordTerm(null)}>
                  <Row label="US monthly searches" value={keyword.volume} />
                  <Row label="Difficulty" value={String(keyword.difficulty)} />
                  <Row label="Intent" value={keyword.intent} />
                  <Row label="Today" value="Not on page one" />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    {keyword.tier === "Tier 3"
                      ? "Informational terms are where a new domain wins first. This becomes a blog post that links into the pillow page."
                      : keyword.tier === "Tier 2"
                        ? "Product and category terms — the real commercial wins inside six months once the product page is rebuilt and ranked."
                        : "Head terms are the long-term prize. We build toward them after authority and product-page SEO are in place."}
                  </p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "content" && (
            <div className={`grid gap-3 ${article ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head
                  title="Monthly blog programme"
                  hint="15+ posts, keyword-mapped, internally linked, force-indexed."
                />
                <div className="divide-y divide-white/6">
                  {articles.map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      onClick={() => setArticleN(item.n)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-white/5 ${
                        articleN === item.n ? "bg-violet/15" : ""
                      }`}
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-white">
                          {item.n}. {item.title}
                        </p>
                        <p className="text-[10px] text-white/40">{item.kw}</p>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-lilac">{item.vol}</span>
                    </button>
                  ))}
                </div>
              </div>
              {article && (
                <Panel kicker={`Article ${article.n}`} title={article.title} onClose={() => setArticleN(null)}>
                  <Row label="Target keyword" value={article.kw} />
                  <Row label="Monthly volume" value={article.vol} />
                  <Row label="Format" value="1,200–1,800 words" />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Direct answer in the opening paragraph for snippets and AI. FAQ schema on every post. Two to four
                    internal links into the Dr.Prime pillow page.
                  </p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "authority" && <AuthorityView />}
          {moduleId === "merchant" && <MerchantView />}
        </div>
      </div>
    </div>
  );
}

function Head({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="border-b border-white/8 px-3 py-3">
      <p className="text-[13px] font-bold text-white">{title}</p>
      <p className="text-[10px] text-white/40">{hint}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/6 py-2 text-[12px]">
      <span className="text-white/40">{label}</span>
      <span className="text-right font-semibold text-white">{value}</span>
    </div>
  );
}

function Panel({
  kicker,
  title,
  onClose,
  children,
}: {
  kicker: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <aside className="rounded-2xl border border-white/8 bg-[#0b0b10] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-lilac">{kicker}</p>
          <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/10 p-1.5 text-white/50 hover:text-white"
          aria-label="Close panel"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </aside>
  );
}

function Overview({ onOpen }: { onOpen: (id: ModuleId) => void }) {
  const cards = [
    { label: "Domain Authority", today: "2 / 100", target: "22–30", id: "authority" as const },
    { label: "Organic visitors", today: "~0", target: "2k–4k", id: "overview" as const },
    { label: "Page-one keywords", today: "None", target: "60+", id: "keywords" as const },
    { label: "Indexed pages", today: "~8", target: "60+", id: "content" as const },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onOpen(card.id)}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left transition hover:border-violet/40"
          >
            <p className="text-[10px] uppercase tracking-wider text-white/40">{card.label}</p>
            <p className="mt-1 text-xl font-extrabold text-white">{card.today}</p>
            <p className="mt-1 text-[10px] text-lilac">Month 6 · {card.target}</p>
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <button
          type="button"
          onClick={() => onOpen("audit")}
          className="rounded-2xl border border-white/8 p-4 text-left hover:border-violet/40"
        >
          <p className="text-[13px] font-bold text-white">Audit snapshot</p>
          <p className="mt-1 text-[11px] text-white/40">mydrprime.com · August 2026</p>
          <ul className="mt-3 space-y-2 text-[12px] text-white/65">
            <li className="flex justify-between gap-3">
              <span>Keywords in top 100</span>
              <span className="text-white">4 · positions 84–110</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>Backlinks / referring domains</span>
              <span className="text-white">24 / 9</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>GSC · GA4 · Merchant Center</span>
              <span className="text-rose-300">Not connected</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>Schema · legal pages · blog</span>
              <span className="text-rose-300">Missing</span>
            </li>
          </ul>
        </button>
        <button
          type="button"
          onClick={() => onOpen("keywords")}
          className="rounded-2xl border border-white/8 p-4 text-left hover:border-violet/40"
        >
          <p className="text-[13px] font-bold text-white">Where we will win</p>
          <p className="mt-1 text-[11px] text-white/40">US search volume mapped</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { t: "Tier 1", v: "428k", d: "Head terms" },
              { t: "Tier 2", v: "137k", d: "Product" },
              { t: "Tier 3", v: "195k", d: "Questions" },
            ].map((col) => (
              <div key={col.t} className="rounded-xl bg-white/[0.04] px-2 py-3">
                <p className="text-[10px] text-lilac">{col.t}</p>
                <p className="mt-1 text-lg font-extrabold text-white">{col.v}</p>
                <p className="text-[9px] text-white/40">{col.d}</p>
              </div>
            ))}
          </div>
        </button>
      </div>
    </div>
  );
}

function AuthorityView() {
  const rows = [
    { label: "Domain Authority", today: "2", m3: "12–18", m6: "22–30" },
    { label: "Domain Rating", today: "< 5", m3: "15–20", m6: "25–35" },
    { label: "Referring domains", today: "9", m3: "400+", m6: "1,200+" },
    { label: "Total backlinks", today: "24", m3: "20,000+", m6: "50,000+" },
    { label: "Organic visitors", today: "~0", m3: "300–600", m6: "2,000–4,000" },
    { label: "Impressions / month", today: "~0", m3: "25,000+", m6: "150,000+" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8">
      <Head title="Six-month authority targets" hint="Off-page is tiered. PR is optional and scaled to budget." />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-[12px]">
          <thead className="text-[10px] uppercase tracking-wider text-white/35">
            <tr>
              <th className="px-3 py-2 font-medium">Measure</th>
              <th className="px-3 py-2 font-medium">Today</th>
              <th className="px-3 py-2 font-medium">Month 3</th>
              <th className="px-3 py-2 font-medium">Month 6</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/6">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="px-3 py-2.5 font-semibold text-white">{row.label}</td>
                <td className="px-3 py-2.5 text-white/50">{row.today}</td>
                <td className="px-3 py-2.5 text-white/80">{row.m3}</td>
                <td className="px-3 py-2.5 text-lilac">{row.m6}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MerchantView() {
  const items = [
    { label: "Google Merchant Center", status: "Not connected", next: "Claim, verify, submit product feed" },
    { label: "Product title & GTIN", status: "Needs rebuild", next: "Match commercial keywords on the pillow page" },
    { label: "Product schema", status: "Missing", next: "Price, availability, reviews, brand" },
    { label: "Meta titles & descriptions", status: "Templated", next: "Rewrite every page under 60 / 155 chars" },
    { label: "Shopping / free listings", status: "Invisible", next: "Feed + policy pages + diagnosis in GMC" },
    { label: "IndexNow + sitemaps", status: "Not in place", next: "Force-index product and new pages" },
  ];

  return (
    <div className="space-y-2">
      <div className="rounded-2xl border border-white/8 px-3 py-3">
        <p className="text-[13px] font-bold text-white">Product page, schema & Merchant Center</p>
        <p className="text-[10px] text-white/40">
          Rank the pillow on relevant keywords — then let Shopping see it.
        </p>
      </div>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-start justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
        >
          <div>
            <p className="text-[13px] font-semibold text-white">{item.label}</p>
            <p className="mt-1 text-[11px] text-white/45">{item.next}</p>
          </div>
          <span className="shrink-0 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
            {item.status}
          </span>
        </div>
      ))}
    </div>
  );
}
