import { StarBurstIcon } from "./icons";

const items = [
  "CONSULTING",
  "UI/UX DESIGN",
  "CYBERSECURITY",
  "DATA & ANALYTICS",
  "ENTERPRISE SOLUTIONS",
  "ADS OPERATIONS",
  "ARTIFICIAL INTELLIGENCE",
  "SEO",
];

export function Ticker() {
  const row = [...items, ...items];

  return (
    <div className="relative z-10 overflow-hidden bg-white py-4">
      <div className="ticker-track flex w-max items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="text-[15px] font-extrabold tracking-[0.14em] text-[#111]">
              {item}
            </span>
            <StarBurstIcon className="h-3.5 w-3.5 text-violet" />
          </span>
        ))}
      </div>
    </div>
  );
}
