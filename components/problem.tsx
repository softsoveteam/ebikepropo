import { ClockIcon, EyeOffIcon, GridOffIcon, PinIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const pains = [
  {
    icon: ClockIcon,
    title: "Long wait times",
    copy: "Owners sit idle while workshops juggle ICE and EV jobs with no priority lane.",
  },
  {
    icon: PinIcon,
    title: "Limited service centers",
    copy: "Authorized EV bays are sparse. Breakdowns on a trip become a search problem.",
  },
  {
    icon: EyeOffIcon,
    title: "No transparency",
    copy: "Parts pricing, job status, and ETA stay opaque. Trust erodes after the first visit.",
  },
  {
    icon: GridOffIcon,
    title: "No centralized platform",
    copy: "Garages, parts, roadside help, and payments live in different chats and calls.",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <Reveal>
        <SectionLabel>The problem we are trying to solve</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          India is going electric.{" "}
          <span className="text-lilac">After-sales is not keeping up.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Global brands are entering India and Tata leads the passenger EV market. The real gap is
          not adoption — it is the after-sales experience.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pains.map((pain, i) => (
          <Reveal key={pain.title} delay={i * 0.06}>
            <article className="h-full rounded-3xl border border-white/8 bg-white/[0.03] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet/15 text-lilac">
                <pain.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{pain.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{pain.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-r from-violet/20 to-transparent p-6 sm:p-8">
        <p className="text-lg font-semibold text-white sm:text-xl">
          The real problem is not EV adoption. It is the{" "}
          <span className="text-lilac">after-sales experience.</span>
        </p>
        <p className="mt-2 text-sm text-white/55">
          EV owners deserve faster help, nearby experts, and a single place to book, pay, and rate.
        </p>
      </Reveal>
    </Section>
  );
}
