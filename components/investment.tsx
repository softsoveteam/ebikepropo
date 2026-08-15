import { Reveal, Section, SectionLabel } from "./ui";

const rows = [
  { item: "UI/UX design system & creative icons", amount: "₹18,000" },
  { item: "Next.js user website", amount: "₹28,000" },
  { item: "Next.js admin panel", amount: "₹24,000" },
  { item: "Flutter iOS + Android apps", amount: "₹32,000" },
  { item: "Python 3.13 + Go APIs", amount: "₹22,000" },
  { item: "Firebase OTP, Maps, Python sockets", amount: "₹12,000" },
  { item: "On-page, off-page & backlink SEO", amount: "₹8,000" },
  { item: "QA + production launch", amount: "₹5,000" },
];

export function Investment() {
  return (
    <Section id="investment">
      <Reveal>
        <SectionLabel>Investment</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          ₹1,49,000 + GST. Fixed for a one-month launch.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] border border-white/8">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-[12px] uppercase tracking-wider text-white/45">
                <tr>
                  <th className="px-6 py-4 font-medium">Description</th>
                  <th className="px-6 py-4 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {rows.map((row) => (
                  <tr key={row.item}>
                    <td className="px-6 py-3.5 text-white/75">{row.item}</td>
                    <td className="px-6 py-3.5 text-right font-semibold text-white">{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-violet p-7 text-white">
            <div>
              <p className="text-sm text-white/70">Project fee</p>
              <p className="mt-1 text-4xl font-extrabold">₹1,49,000</p>
              <p className="mt-6 flex justify-between text-sm text-white/80">
                <span>GST 18%</span>
                <span>₹26,820</span>
              </p>
              <div className="mt-3 border-t border-white/20 pt-3">
                <p className="flex justify-between text-lg font-bold">
                  <span>Total payable</span>
                  <span>₹1,75,820</span>
                </p>
              </div>
            </div>
            <p className="mt-8 text-sm leading-6 text-white/75">
              Scope locked to the SSIP EV Car Service App. Timeline: 30 days to launch.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
