import { ArrowRightIcon, CheckIcon, HandshakeIcon, TargetIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const steps = [
  { n: "01", title: "Fix the faults", copy: "Canonicals, GSC, schema, legal pages." },
  { n: "02", title: "Restructure the site", copy: "Product, use-case, comparison, blog." },
  { n: "03", title: "Publish content", copy: "Monthly blogs mapped to real volume." },
  { n: "04", title: "Build authority", copy: "Tiered links. Optional digital PR." },
  { n: "05", title: "Rank & report", copy: "Product keywords, Shopping, AI mentions." },
];

const promise = ["Fix", "Publish", "Rank", "Report"];

export function Journeys() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>How it works</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Fix, then build, then scale. That order is deliberate.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-3 lg:grid-cols-5">
        {steps.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.05}>
            <article className="relative h-full rounded-3xl border border-white/8 bg-white/[0.03] p-5">
              <p className="text-xs font-bold text-lilac">{step.n}</p>
              <h3 className="mt-3 font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-white/50">{step.copy}</p>
              {i < steps.length - 1 && (
                <ArrowRightIcon className="absolute -right-3 top-8 hidden h-4 w-4 text-white/20 lg:block" />
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 grid gap-6 rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center gap-2 text-lilac">
            <TargetIcon className="h-5 w-5" />
            <p className="text-sm font-semibold uppercase tracking-wider">Our commitment</p>
          </div>
          <p className="mt-3 text-xl font-bold text-white">
            SEO does not produce results in month one. Impressions move first. Month four is
            typically where traffic becomes obvious — then it compounds.
          </p>
          <p className="mt-3 text-sm leading-6 text-white/50">
            We log every link. We tell you when something is not working. Rankings, impressions and
            clicks decide whether the work succeeded — not vanity screenshots.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {promise.map((word) => (
            <div
              key={word}
              className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
            >
              <CheckIcon className="h-4 w-4 text-lilac" />
              <span className="font-semibold text-white">{word}</span>
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 flex items-center gap-2 text-sm text-white/45">
          <HandshakeIcon className="h-4 w-4 text-lilac" />
          Prepared August 2026 · Soham Patel, SEO & Performance Lead · Softsove
        </div>
      </Reveal>
    </Section>
  );
}
