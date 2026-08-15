import { Reveal, Section, SectionLabel } from "./ui";

const weeks = [
  {
    week: "Week 1",
    title: "Discovery & UI/UX",
    items: [
      "Workshops with the SSIP team",
      "Information architecture",
      "High-fidelity screens for web, admin, Flutter",
      "API contract draft",
    ],
  },
  {
    week: "Week 2",
    title: "Next.js + APIs",
    items: [
      "User website booking flows",
      "Admin job board and garage CRM",
      "Python 3.13 + Go service skeleton",
      "Auth and role model",
    ],
  },
  {
    week: "Week 3",
    title: "Apps & realtime",
    items: [
      "Flutter customer + partner apps",
      "Firebase OTP",
      "Google Maps live location",
      "Python socket push notifications",
    ],
  },
  {
    week: "Week 4",
    title: "SEO, QA, launch",
    items: [
      "On-page and technical SEO",
      "Off-page + backlink kickoff",
      "QA across web, admin, apps",
      "Production launch",
    ],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <Reveal>
        <SectionLabel>One-month launch plan</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Four weeks. From brief to live.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          The student deck planned 5–6 months. Softsove compresses delivery to 30 days with a
          20+ person squad and a locked scope.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-4">
        {weeks.map((week, i) => (
          <Reveal key={week.week} delay={i * 0.06}>
            <article className="h-full overflow-hidden rounded-[28px] border border-white/8 bg-[#0b0b0f]">
              <div className="bg-violet px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/70">
                  {week.week}
                </p>
                <h3 className="text-lg font-bold text-white">{week.title}</h3>
              </div>
              <ul className="space-y-3 p-5 text-sm text-white/60">
                {week.items.map((item) => (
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
