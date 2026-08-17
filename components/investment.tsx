import { Reveal, Section, SectionLabel } from "./ui";

const included = [
  "Lead and customer modules",
  "Sales + office workspaces",
  "Live dashboard and reports",
  "Project or invoice modules if required",
  "Training and launch support",
];

export function Investment() {
  return (
    <Section id="investment">
      <Reveal>
        <SectionLabel>Investment</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Estimated cost: ₹1,50,000 + GST.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          This is an estimate to plan the budget — not a final quote. Final costing is confirmed
          after discovery, based on the modules your industry actually needs.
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
              Scope is shaped around your sales and office workflow. Extra industry modules are
              priced only if you need them.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-violet p-7 text-white sm:p-8">
            <div>
              <p className="text-sm text-white/70">Estimated cost · not final</p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight">₹1,50,000</p>
              <p className="mt-2 text-lg font-semibold text-white/85">+ GST</p>
            </div>
            <p className="mt-10 text-sm leading-6 text-white/75">
              Final commercial will be shared after we map your modules. Treat this number as a
              planning estimate only.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
