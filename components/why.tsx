import { BuildingIcon, IdIcon, RocketIcon, UsersIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const facts = [
  { icon: UsersIcon, label: "Team", value: "20+ designers, engineers, SEO" },
  { icon: RocketIcon, label: "Delivery", value: "1000+ projects shipped" },
  { icon: BuildingIcon, label: "HQ", value: "Aakruti Business Hub, Anand" },
  { icon: IdIcon, label: "CIN", value: "U72900GJ2021PTC127057" },
];

export function WhySoftsove() {
  return (
    <Section id="why-us">
      <Reveal>
        <SectionLabel>Why Softsove Private Limited</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          The same team behind JIGYA.M, an MP brand, and a NZ favourite.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Softsove ranks and brand-manages India&apos;s top couture jewelry brand{" "}
          <a href="https://jigyam.com/" target="_blank" rel="noreferrer" className="text-lilac hover:text-white">
            JIGYA.M
          </a>
          , manages digital for Anand MP{" "}
          <a href="http://miteshpatel.in/" target="_blank" rel="noreferrer" className="text-lilac hover:text-white">
            Shri Mitesh Patel
          </a>
          , and grows{" "}
          <a
            href="https://www.instagram.com/trendybaynz/?hl=en"
            target="_blank"
            rel="noreferrer"
            className="text-lilac hover:text-white"
          >
            TrendyBay NZ
          </a>{" "}
          in New Zealand. DermaGenesis gets that same monthly SMM + SEO + business manage stack.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {facts.map((fact, i) => (
          <Reveal key={fact.label} delay={i * 0.05}>
            <article className="flex gap-4 rounded-3xl border border-white/8 bg-white/[0.03] p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet/15 text-lilac">
                <fact.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/40">{fact.label}</p>
                <p className="mt-1 font-semibold text-white">{fact.value}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6 rounded-3xl border border-white/8 p-6 text-sm leading-7 text-white/55">
        5th Floor, Aakruti Business Hub, Anand–Vidyanagar Rd, Beside Triveni Complex, Anand,
        Gujarat 388001 · +91 9978404123 / +91 9978971630 · care@softsove.com · Mon–Fri 10:00 AM
        to 05:00 PM ·{" "}
        <a href="https://softsove.com" className="text-lilac hover:text-white">
          softsove.com
        </a>
      </Reveal>
    </Section>
  );
}
