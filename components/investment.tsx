import { Reveal, Section, SectionLabel } from "./ui";

const included = [
  "Social media marketing (SMM)",
  "20 posts + stories · 2 AI video reels · festivals",
  "Follower boost-up",
  "SEO — 12 blogs / month · Baroda keywords",
  "Area cover pages + 10K backlinks / month",
  "Google Business posting & near-me ranking",
  "Business management support",
  "Monthly growth report",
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
          Total monthly plan: SMM + SEO + business management. Same growth stack Softsove runs for
          brands like JIGYA.M, Mitesh Patel MP and TrendyBay NZ.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-7 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-lilac">
              Included every month
            </p>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-white/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-[28px] bg-violet p-7 text-white sm:p-8">
            <div>
              <p className="text-sm text-white/70">Monthly plan · estimated</p>
              <p className="mt-2 text-5xl font-extrabold tracking-tight">₹25,000</p>
              <p className="mt-2 text-lg font-semibold text-white/85">per month + GST</p>
              <div className="mt-8 space-y-3 text-sm text-white/80">
                <p className="flex justify-between gap-4">
                  <span>SMM</span>
                  <span className="font-semibold">Included</span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>SEO</span>
                  <span className="font-semibold">Included</span>
                </p>
                <p className="flex justify-between gap-4">
                  <span>Business manage</span>
                  <span className="font-semibold">Included</span>
                </p>
              </div>
              <div className="mt-5 border-t border-white/20 pt-4">
                <p className="flex justify-between text-lg font-bold">
                  <span>Focus</span>
                  <span>Rank + leads</span>
                </p>
              </div>
            </div>
            <p className="mt-10 text-sm leading-6 text-white/75">
              One retainer for DermaGenesis. Share Google Business access at kickoff and we start
              Month 1.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
