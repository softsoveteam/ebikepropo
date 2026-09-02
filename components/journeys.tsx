import { ArrowRightIcon, CheckIcon, HandshakeIcon, TargetIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const steps = [
  { n: "01", title: "Audit & setup", copy: "Social, website, GBP and keywords." },
  { n: "02", title: "Publish monthly", copy: "20 posts, stories, 2 AI reels, festivals." },
  { n: "03", title: "Rank Baroda", copy: "12 blogs + area cover pages." },
  { n: "04", title: "Win Maps", copy: "GBP posts + near-me keywords." },
  { n: "05", title: "Get leads", copy: "Track enquiries and keep pushing." },
];

const promise = ["Post", "Rank", "Maps", "Leads"];

export function Journeys() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>How it works</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A monthly loop that turns search into appointments.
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
            We work to rank DermaGenesis on the keywords that matter and bring online leads to the
            clinic — social, SEO and Google Business running as one system.
          </p>
          <p className="mt-3 text-sm leading-6 text-white/50">
            Monthly reporting shows posts shipped, blogs published, backlinks built, GBP activity
            and ranking movement.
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
          Prepared for Dr. Kuldip Lakhara · DermaGenesis Skin Clinic & Hair Transplant Centre
        </div>
      </Reveal>
    </Section>
  );
}
