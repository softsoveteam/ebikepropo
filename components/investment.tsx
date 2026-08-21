import { Reveal, Section, SectionLabel } from "./ui";

const included = [
  "Full technical, on-page and off-page SEO",
  "Monthly blog posts, mapped and indexed",
  "Website redesign and restructure with us",
  "Meta, schema and product-page ranking",
  "Google Merchant Center connection",
  "Monthly ranking and work report",
];

export function Investment() {
  return (
    <Section id="investment">
      <Reveal>
        <SectionLabel>Investment</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          ₹25,000 / month + GST.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Main SEO retainer only. Digital PR is optional. Minimum contract is six months. 80%
          advance to start. Estimated commercial — not a final tax invoice.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-lilac">
              Included in the monthly retainer
            </p>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-white/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-white/40">
                Optional · Digital PR
              </p>
              <p className="mt-2 text-2xl font-extrabold text-white">₹25,000 – ₹55,000 / month</p>
              <p className="mt-2 text-sm leading-6 text-white/50">
                Press placements, syndication and journalist outreach — scaled to the budget you
                choose. Not required to start SEO.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-violet p-7 text-white sm:p-8">
            <div>
              <p className="text-sm text-white/70">SEO programme · estimated</p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight">₹25,000</p>
              <p className="mt-2 text-lg font-semibold text-white/85">per month + GST</p>
              <div className="mt-8 space-y-3 text-sm text-white/80">
                <p className="flex justify-between gap-4">
                  <span>Minimum term</span>
                  <span className="font-semibold">6 months</span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>6-month estimate</span>
                  <span className="font-semibold">₹1,50,000 + GST</span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>Advance to start</span>
                  <span className="font-semibold">80%</span>
                </p>
              </div>
              <div className="mt-5 border-t border-white/20 pt-4">
                <p className="flex justify-between text-lg font-bold">
                  <span>Advance (ex-GST)</span>
                  <span>₹1,20,000</span>
                </p>
              </div>
            </div>
            <p className="mt-10 text-sm leading-6 text-white/75">
              80% of the six-month SEO retainer is payable in advance. PR budget, if approved, is
              billed separately each month.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
