import { Reveal, Section } from "./ui";

const stats = [
  { value: "NFC", label: "School ID tap" },
  { value: "0", label: "Dial pad keys" },
  { value: "10–20m", label: "Auto hang-up" },
  { value: "₹1.10–1.50L", label: "+ GST estimated" },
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
