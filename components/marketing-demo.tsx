"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  BellIcon,
  ChartIcon,
  CloseIcon,
  FolderIcon,
  MapsIcon,
  SearchIcon,
  SeoIcon,
  StarIcon,
  UsersIcon,
} from "./icons";

type ModuleId = "overview" | "social" | "seo" | "gmb" | "backlinks" | "leads";

const socialPosts = [
  { n: 1, type: "Feed", title: "FUE hair transplant results — before & after", status: "Scheduled" },
  { n: 2, type: "Story", title: "Acne scar laser week · clinic tour", status: "Live" },
  { n: 3, type: "Reel", title: "AI Reel · 60-sec hairline restoration", status: "In edit" },
  { n: 4, type: "Festival", title: "Navratri skin glow tips · Vadodara", status: "Draft" },
  { n: 5, type: "Feed", title: "PRP for hair loss — who is it for?", status: "Scheduled" },
  { n: 6, type: "Reel", title: "AI Reel · melasma myths vs facts", status: "Queued" },
];

const blogs = [
  { n: 1, title: "Best hair transplant clinic in Vadodara — what to check", kw: "hair transplant clinic Vadodara", area: "Vadodara" },
  { n: 2, title: "FUE hair transplant cost in Baroda", kw: "FUE hair transplant Baroda", area: "Baroda" },
  { n: 3, title: "Hair transplant clinic near me in Alkapuri", kw: "hair transplant near me Alkapuri", area: "Alkapuri" },
  { n: 4, title: "Acne scar treatment in Vadodara", kw: "acne scar treatment Vadodara", area: "Vadodara" },
  { n: 5, title: "PRP hair treatment in Sayajigunj", kw: "PRP hair treatment Sayajigunj", area: "Sayajigunj" },
  { n: 6, title: "Dermatologist for melasma in Vadodara", kw: "melasma treatment Vadodara", area: "Vadodara" },
];

const gmbKeywords = [
  { term: "hair transplant clinic near me", intent: "Maps", priority: "Primary" },
  { term: "hair transplant clinic Vadodara", intent: "Local", priority: "Primary" },
  { term: "best dermatologist in Vadodara", intent: "Local", priority: "Primary" },
  { term: "FUE hair transplant Baroda", intent: "Service", priority: "High" },
  { term: "PRP hair treatment near me", intent: "Maps", priority: "High" },
  { term: "acne scar treatment Vadodara", intent: "Service", priority: "High" },
  { term: "beard transplant Vadodara", intent: "Service", priority: "Medium" },
  { term: "skin clinic near me Vadodara", intent: "Maps", priority: "Medium" },
];

const nav: { id: ModuleId; label: string; icon: typeof ChartIcon }[] = [
  { id: "overview", label: "Overview", icon: ChartIcon },
  { id: "social", label: "Social", icon: StarIcon },
  { id: "seo", label: "SEO blogs", icon: FolderIcon },
  { id: "gmb", label: "Google Biz", icon: MapsIcon },
  { id: "backlinks", label: "Backlinks", icon: SeoIcon },
  { id: "leads", label: "Leads", icon: UsersIcon },
];

export function MarketingDemo() {
  const [moduleId, setModuleId] = useState<ModuleId>("overview");
  const [query, setQuery] = useState("");
  const [postN, setPostN] = useState<number | null>(1);
  const [blogN, setBlogN] = useState<number | null>(1);
  const [kwTerm, setKwTerm] = useState<string | null>("hair transplant clinic near me");

  const post = socialPosts.find((item) => item.n === postN) ?? null;
  const blog = blogs.find((item) => item.n === blogN) ?? null;
  const keyword = gmbKeywords.find((item) => item.term === kwTerm) ?? null;

  const filteredKeywords = useMemo(() => {
    const q = query.toLowerCase();
    return gmbKeywords.filter((item) => item.term.includes(q) || item.intent.toLowerCase().includes(q));
  }, [query]);

  return (
    <div id="demo" className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#101018]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#0b0b10] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 rounded-lg border border-white/8 bg-black/30 px-3 py-1 text-center text-[11px] text-white/40">
          growth.softsove.com / DermaGenesis
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Monthly plan
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet text-white">
            <SearchIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-white">DermaGenesis growth desk</p>
            <p className="truncate text-[10px] text-white/40">Dr. Kuldip Lakhara · Vadodara</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative hidden md:block">
            <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setModuleId("gmb");
              }}
              placeholder="Search keywords…"
              className="w-48 rounded-lg border border-white/10 bg-black/30 py-1.5 pl-8 pr-3 text-[12px] text-white outline-none placeholder:text-white/30 focus:border-lilac"
            />
          </label>
          <div className="text-right leading-tight">
            <p className="text-[11px] font-semibold text-white">This month</p>
            <p className="text-[10px] text-lilac">20 posts · 12 blogs</p>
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
          {moduleId === "overview" && <Overview onOpen={setModuleId} />}

          {moduleId === "social" && (
            <div className={`grid gap-3 ${post ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head title="Social calendar" hint="20 posts + stories · 2 AI video reels · festival creatives · follower boost" />
                <div className="divide-y divide-white/6">
                  {socialPosts.map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      onClick={() => setPostN(item.n)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-white/5 ${
                        postN === item.n ? "bg-violet/15" : ""
                      }`}
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-white">
                          {item.n}. {item.title}
                        </p>
                        <p className="text-[10px] text-white/40">{item.type}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-lilac">
                        {item.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              {post && (
                <Panel kicker={post.type} title={post.title} onClose={() => setPostN(null)}>
                  <Row label="Status" value={post.status} />
                  <Row label="Channels" value="IG · FB · Stories" />
                  <Row label="Clinic" value="DermaGenesis · Vadodara" />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Creative built for skin, hair and aesthetic patients in Vadodara — with festival
                    posts and AI reels that push appointments, not vanity likes.
                  </p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "seo" && (
            <div className={`grid gap-3 ${blog ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head title="SEO blog programme" hint="12 blogs / month · whole Baroda + area cover pages" />
                <div className="divide-y divide-white/6">
                  {blogs.map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      onClick={() => setBlogN(item.n)}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-white/5 ${
                        blogN === item.n ? "bg-violet/15" : ""
                      }`}
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-white">
                          {item.n}. {item.title}
                        </p>
                        <p className="text-[10px] text-white/40">{item.kw}</p>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-lilac">{item.area}</span>
                    </button>
                  ))}
                </div>
              </div>
              {blog && (
                <Panel kicker={`Blog ${blog.n}`} title={blog.title} onClose={() => setBlogN(null)}>
                  <Row label="Target keyword" value={blog.kw} />
                  <Row label="Area cover" value={blog.area} />
                  <Row label="Cadence" value="12 / month" />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Every post targets a real Vadodara / Baroda search and links into service pages
                    for hair transplant, dermatology, PRP and aesthetics.
                  </p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "gmb" && (
            <div className={`grid gap-3 ${keyword ? "xl:grid-cols-[1.4fr_0.8fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <Head
                  title="Google Business ranking"
                  hint="Posts + Maps keywords like hair transplant clinic near me"
                />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-[12px]">
                    <thead className="text-[10px] uppercase tracking-wider text-white/35">
                      <tr>
                        <th className="px-3 py-2 font-medium">Keyword</th>
                        <th className="px-3 py-2 font-medium">Intent</th>
                        <th className="px-3 py-2 font-medium">Priority</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      {filteredKeywords.map((item) => (
                        <tr
                          key={item.term}
                          onClick={() => setKwTerm(item.term)}
                          className={`cursor-pointer hover:bg-white/5 ${kwTerm === item.term ? "bg-violet/15" : ""}`}
                        >
                          <td className="px-3 py-2.5 font-semibold text-white">{item.term}</td>
                          <td className="px-3 py-2.5 text-white/60">{item.intent}</td>
                          <td className="px-3 py-2.5 text-lilac">{item.priority}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {keyword && (
                <Panel kicker={keyword.priority} title={keyword.term} onClose={() => setKwTerm(null)}>
                  <Row label="Intent" value={keyword.intent} />
                  <Row label="Channel" value="Google Business Profile" />
                  <Row label="Support" value="Weekly GBP posts" />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    We optimise categories, services, photos, reviews and weekly posts so
                    DermaGenesis shows for Maps searches across Vadodara.
                  </p>
                </Panel>
              )}
            </div>
          )}

          {moduleId === "backlinks" && <BacklinksView />}
          {moduleId === "leads" && <LeadsView />}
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
    { label: "Social posts", value: "20+", sub: "+ stories · festivals", id: "social" as const },
    { label: "AI video reels", value: "2", sub: "Every month", id: "social" as const },
    { label: "SEO blogs", value: "12", sub: "Baroda + areas", id: "seo" as const },
    { label: "Backlinks", value: "10K", sub: "Per month", id: "backlinks" as const },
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
            <p className="mt-1 text-xl font-extrabold text-white">{card.value}</p>
            <p className="mt-1 text-[10px] text-lilac">{card.sub}</p>
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <button
          type="button"
          onClick={() => onOpen("gmb")}
          className="rounded-2xl border border-white/8 p-4 text-left hover:border-violet/40"
        >
          <p className="text-[13px] font-bold text-white">Google Business focus</p>
          <p className="mt-1 text-[11px] text-white/40">Vadodara Maps + near-me searches</p>
          <ul className="mt-3 space-y-2 text-[12px] text-white/65">
            <li className="flex justify-between gap-3">
              <span>hair transplant clinic near me</span>
              <span className="text-lilac">Primary</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>best dermatologist Vadodara</span>
              <span className="text-lilac">Primary</span>
            </li>
            <li className="flex justify-between gap-3">
              <span>Weekly GBP posts</span>
              <span className="text-emerald-300">Included</span>
            </li>
          </ul>
        </button>
        <button
          type="button"
          onClick={() => onOpen("leads")}
          className="rounded-2xl border border-white/8 p-4 text-left hover:border-violet/40"
        >
          <p className="text-[13px] font-bold text-white">Lead engine</p>
          <p className="mt-1 text-[11px] text-white/40">Social + SEO + Maps → appointments</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { t: "Social", v: "Reach", d: "City patients" },
              { t: "SEO", v: "Rank", d: "Baroda keywords" },
              { t: "GMB", v: "Maps", d: "Near me" },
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

function BacklinksView() {
  const rows = [
    { label: "Monthly backlinks", value: "10,000+" },
    { label: "Social media backlinks", value: "Included" },
    { label: "Directory / profile links", value: "Ongoing" },
    { label: "Service page support", value: "Hair · Skin · PRP" },
    { label: "Reporting", value: "Monthly log" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8">
      <Head title="Authority building" hint="10K backlinks every month + social backlink signals" />
      <div className="divide-y divide-white/6 p-1">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 px-3 py-3 text-[12px]">
            <span className="text-white/55">{row.label}</span>
            <span className="font-semibold text-white">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadsView() {
  const items = [
    { label: "Hair transplant enquiries", copy: "Maps + blogs + reels for FUE / hairline / crown" },
    { label: "Dermatology bookings", copy: "Acne, scars, pigmentation, melasma, vitiligo" },
    { label: "Aesthetic interest", copy: "Lasers, PRP, beard & moustache transplant" },
    { label: "Local discovery", copy: "Google Business ranking across Vadodara areas" },
  ];

  return (
    <div className="space-y-2">
      <div className="rounded-2xl border border-white/8 px-3 py-3">
        <p className="text-[13px] font-bold text-white">Our commitment</p>
        <p className="text-[10px] text-white/40">Rank the clinic. Fill the calendar with online leads.</p>
      </div>
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
          <div className="flex items-center gap-2">
            <BellIcon className="h-4 w-4 text-lilac" />
            <p className="text-[13px] font-semibold text-white">{item.label}</p>
          </div>
          <p className="mt-1 text-[11px] text-white/45">{item.copy}</p>
        </div>
      ))}
      <p className="px-1 pt-2 text-[11px] leading-5 text-white/40">
        Softsove runs social, SEO, backlinks and Google Business together so Dr. Kuldip Lakhara&apos;s
        clinic becomes the go-to search result for skin and hair in Vadodara.
      </p>
    </div>
  );
}
