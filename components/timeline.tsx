import { Reveal, Section, SectionLabel } from "./ui";

const months = [
  {
    week: "Month 1",
    title: "Fix & foundation",
    items: [
      "Full audit delivered",
      "Canonicals, GSC, Bing, GA4",
      "Schema, legal pages, speed",
      "Merchant Center connected",
      "Site restructure begins",
      "First 3 articles",
    ],
  },
  {
    week: "Month 2",
    title: "On-page & content",
    items: [
      "All existing pages optimised",
      "Internal link structure",
      "Use-case & problem pages",
      "Product meta rewrite",
      "3 more articles",
      "Tier 1 outreach begins",
    ],
  },
  {
    week: "Month 3",
    title: "Expansion",
    items: [
      "Comparison & variant pages",
      "3 more articles",
      "Optional first PR placements",
      "AI visibility workstream",
      "First ranking movement",
      "Index coverage check",
    ],
  },
  {
    week: "Months 4–6",
    title: "Authority & page one",
    items: [
      "Link programme at full volume",
      "Monthly blogs continue",
      "Refresh earliest posts",
      "Push product keywords",
      "50,000 link target by month 6",
      "Full six-month review",
    ],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <Reveal>
        <SectionLabel>Six-month roadmap</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Minimum term is six months. That is how long this actually takes.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Month 6 target: 2,000–4,000 organic visitors, 60+ keywords in the top 10, DA 22–30, 18+
          articles live. Projections, not guarantees.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-4">
        {months.map((month, i) => (
          <Reveal key={month.week} delay={i * 0.06}>
            <article className="h-full overflow-hidden rounded-[28px] border border-white/8 bg-[#0b0b0f]">
              <div className="bg-violet px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  {month.week}
                </p>
                <h3 className="text-lg font-bold text-white">{month.title}</h3>
              </div>
              <ul className="space-y-3 p-5 text-sm text-white/60">
                {month.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
