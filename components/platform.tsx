import { MapsIcon, SeoIcon, StarIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const products = [
  {
    icon: StarIcon,
    title: "Social growth engine",
    copy: "20 monthly posts, stories, festival creatives, follower boost and 2 AI video reels built around skin, hair and transplant offers.",
  },
  {
    icon: SeoIcon,
    title: "SEO for whole Baroda",
    copy: "12 keyword blogs every month, area cover pages, on-page optimisation and 10K monthly backlinks with social backlink support.",
  },
  {
    icon: MapsIcon,
    title: "Google Business domination",
    copy: "Regular GBP posts, category and service optimisation, and ranking push on hair transplant clinic near me and other top local searches.",
  },
];

export function Platform() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>What we will run</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          One monthly programme. Social, SEO and Maps together.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Softsove commits to ranking DermaGenesis and generating online leads — the same SMM + SEO
          + business manage approach we run for JIGYA.M, Mitesh Patel MP and TrendyBay NZ.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {products.map((product, i) => (
          <Reveal key={product.title} delay={i * 0.07}>
            <article className="h-full rounded-[28px] border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet text-white">
                <product.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{product.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{product.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
