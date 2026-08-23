import { Reveal, Section, SectionLabel } from "./ui";

const weeks = [
  {
    week: "Week 1",
    title: "Discovery & UI",
    items: [
      "Hostel walkthrough and mount points",
      "Classroom / room data model",
      "Clickable kiosk screens",
      "NFC ID mapping rules",
    ],
  },
  {
    week: "Week 2",
    title: "Core screen",
    items: [
      "Home clock and notices",
      "NFC tap → student contacts",
      "10 / 20 minute call timer",
      "No-keypad lock",
    ],
  },
  {
    week: "Week 3",
    title: "Safety & office",
    items: [
      "Emergency desks",
      "Four-finger fire gesture",
      "Admin console for classes",
      "Call and alarm logs",
    ],
  },
  {
    week: "Week 4",
    title: "Pilot & launch",
    items: [
      "Hardware pairing on-site",
      "Staff training",
      "Pilot on one block",
      "Production rollout",
    ],
  },
];

export function Timeline() {
  return (
    <Section id="timeline">
      <Reveal>
        <SectionLabel>Launch plan</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Four weeks to a live wall screen — then we add more blocks.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          First unit is the reference. Extra floors copy the same software; only IDs and mounts
          change.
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
