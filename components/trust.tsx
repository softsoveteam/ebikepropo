import { Reveal, Section } from "./ui";

const stats = [
  { value: "20+", label: "Team members" },
  { value: "1000+", label: "Project deliveries" },
  { value: "1 month", label: "Launch timeline" },
  { value: "₹1,49,000", label: "+ GST investment" },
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
