import { Reveal, Section } from "./ui";

const stats = [
  { value: "DA 2", label: "Today · target 22–30" },
  { value: "~0", label: "Organic visitors now" },
  { value: "6 mo", label: "Minimum contract" },
  { value: "₹25,000", label: "/ month + GST" },
];

export function TrustStrip() {
  return (
    <Section className="!py-10">
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-[#0b0b0f] px-5 py-7 text-center">
              <p className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-[13px] text-white/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
