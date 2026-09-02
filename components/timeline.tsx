import { Reveal, Section, SectionLabel } from "./ui";

const months = [
  {
    week: "Month 1",
    title: "Foundation",
    items: [
      "Social + GBP access setup",
      "Keyword & area map for Baroda",
      "First 20 posts + stories",
      "2 AI reels + festival plan",
      "First 12 SEO blogs",
      "Backlink engine starts",
    ],
  },
  {
    week: "Month 2",
    title: "Local push",
    items: [
      "Area cover pages live",
      "GBP posting cadence locked",
      "Near-me keyword push",
      "Social calendar continues",
      "12 more blogs",
      "10K backlinks delivered",
    ],
  },
  {
    week: "Month 3",
    title: "Authority",
    items: [
      "Service page reinforcement",
      "Review & photo growth on GBP",
      "Hair transplant keyword cluster",
      "Dermatology keyword cluster",
      "Reel + festival creatives",
      "Ranking & lead review",
    ],
  },
  {
    week: "Ongoing",
    title: "Compound",
    items: [
      "Same monthly social volume",
      "12 blogs every month",
      "10K backlinks every month",
      "GBP ranking maintenance",
      "Lead tracking & optimise",
      "Quarterly strategy refresh",
    ],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <Reveal>
        <SectionLabel>Growth roadmap</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Month one starts shipping. Then we compound every cycle.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Social keeps the brand visible. SEO and Maps build the long-term patient pipeline across
          Vadodara.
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
