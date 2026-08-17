import { Reveal, Section, SectionLabel } from "./ui";

const weeks = [
  {
    week: "Week 1",
    title: "Discovery & UI/UX",
    items: [
      "Workshops with sales and office",
      "Industry fields and statuses",
      "Clickable CRM screens",
      "Role and permission map",
    ],
  },
  {
    week: "Week 2",
    title: "Lead + customer core",
    items: [
      "Lead capture and pipeline",
      "Customer records and handover",
      "Auth, roles, activity log",
      "API skeleton",
    ],
  },
  {
    week: "Week 3",
    title: "Modules & realtime",
    items: [
      "Project module if required",
      "Invoice module if required",
      "Live dashboard and reminders",
      "Reports for owners",
    ],
  },
  {
    week: "Week 4",
    title: "QA, training, launch",
    items: [
      "Data import from Excel",
      "Team training for both desks",
      "QA across roles",
      "Production launch",
    ],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <Reveal>
        <SectionLabel>Launch plan</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Four weeks to a live CRM — then we grow the modules with you.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Starter scope lands in 30 days. Extra industry workflows can follow without ripping out
          the core.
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
