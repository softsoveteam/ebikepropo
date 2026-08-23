import { Reveal, Section, SectionLabel } from "./ui";

const included = [
  "Wall-screen kiosk UI (home, NFC, call, emergency)",
  "Classroom contact directory and NFC ID mapping",
  "Custom 10 / 20 minute auto-disconnect timer",
  "No dial pad — allow-listed numbers only",
  "Emergency desks + four-finger fire gesture",
  "Office admin console, logs, and staff training",
];

export function Investment() {
  return (
    <Section id="investment">
      <Reveal>
        <SectionLabel>Investment</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Estimated ₹1,10,000 – ₹1,50,000 + GST.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          This is a planning estimate for the software system — not a final quote. Final costing
          depends on how many wall units, the NFC reader, and whether voice minutes are hosted by
          us or by the campus.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-lilac">
              Typically includes
            </p>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-white/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-6 text-white/45">
              Tablet hardware, wall mount, and NFC reader are specified with you and may sit
              outside this software band if you buy devices locally.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-violet p-7 text-white sm:p-8">
            <div>
              <p className="text-sm text-white/70">Estimated cost · not final</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">₹1.10 – 1.50L</p>
              <p className="mt-2 text-lg font-semibold text-white/85">+ GST</p>
              <p className="mt-8 text-sm leading-6 text-white/80">
                Band covers design, kiosk app, admin console, NFC + timer + emergency gestures, QA,
                and launch of the first hostel block.
              </p>
            </div>
            <p className="mt-10 text-sm leading-6 text-white/75">
              Extra screens after the first unit are scoped separately. Treat this number as a
              budget range only.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
