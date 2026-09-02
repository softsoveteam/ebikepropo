import { Reveal, Section, SectionLabel } from "./ui";

const brands = [
  {
    name: "JIGYA.M",
    role: "Ranked & brand managed",
    place: "India · Luxury jewelry & couture",
    copy: "India’s leading couture jewelry brand — Softsove ranked and manages the digital brand presence across web and growth.",
    href: "https://jigyam.com/",
    linkLabel: "jigyam.com",
  },
  {
    name: "Shri Mitesh Patel",
    role: "Digital presence managed",
    place: "MP · Anand, Gujarat",
    copy: "Official website and Instagram brand presence for the Member of Parliament, Anand — managed end to end.",
    href: "http://miteshpatel.in/",
    linkLabel: "miteshpatel.in",
    extraHref: "https://www.instagram.com/miteshpatelbjp",
    extraLabel: "Instagram",
  },
  {
    name: "TrendyBay NZ",
    role: "Popular brand managed",
    place: "New Zealand",
    copy: "A popular New Zealand brand on Instagram — Softsove handles social growth and brand management overseas.",
    href: "https://www.instagram.com/trendybaynz/?hl=en",
    linkLabel: "Instagram",
  },
];

export function Work() {
  return (
    <Section id="work">
      <Reveal>
        <SectionLabel>Our work</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Brands we rank and manage — India to New Zealand.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Softsove already runs SEO, social and brand management for leading names. The same stack
          powers DermaGenesis.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {brands.map((brand, i) => (
          <Reveal key={brand.name} delay={i * 0.07}>
            <article className="flex h-full flex-col rounded-[28px] border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent p-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-lilac">{brand.role}</p>
              <h3 className="mt-3 text-2xl font-extrabold text-white">{brand.name}</h3>
              <p className="mt-1 text-sm text-white/45">{brand.place}</p>
              <p className="mt-4 flex-1 text-sm leading-6 text-white/60">{brand.copy}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-[13px] font-semibold">
                <a
                  href={brand.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lilac hover:text-white"
                >
                  {brand.linkLabel} →
                </a>
                {brand.extraHref && brand.extraLabel && (
                  <a
                    href={brand.extraHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/50 hover:text-white"
                  >
                    {brand.extraLabel} →
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
