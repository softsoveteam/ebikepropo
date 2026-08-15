import { CheckIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const included = [
  "UI/UX design system & creative icons",
  "Next.js user website",
  "Next.js admin panel",
  "Flutter iOS + Android apps",
  "Python 3.13 + Go APIs",
  "Firebase OTP, Google Maps, Python socket push",
  "On-page, off-page & backlink SEO",
  "QA + production launch",
];

export function Investment() {
  return (
    <Section id="investment">
      <Reveal>
        <SectionLabel>Investment</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          ₹1,49,000 + GST. Fixed for a one-month launch.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          One project fee for the full EV Car Service platform. No module-wise pricing.
        </p>
      </Reveal>

      <Reveal className="mt-12">
        <div className="overflow-hidden rounded-[28px] border border-white/8 bg-[#0b0b0f]">
          <div className="bg-violet px-6 py-8 sm:px-8 sm:py-10">
            <p className="text-sm text-white/70">All-inclusive project fee</p>
            <p className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">₹1,49,000 + GST</p>
            <p className="mt-3 text-sm text-white/75">
              Scope locked to the SSIP EV Car Service App. Timeline: 30 days to launch.
            </p>
          </div>
          <div className="grid gap-3 p-6 sm:grid-cols-2 sm:p-8">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-white/70">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-lilac" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
