import { DashboardIcon, MonitorIcon, SeoIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const products = [
  {
    icon: MonitorIcon,
    title: "Redesign & restructure",
    copy: "We rebuild information architecture with you — product, use-case, comparison, legal and blog — so Google has something worth ranking.",
  },
  {
    icon: SeoIcon,
    title: "Full SEO programme",
    copy: "Technical, on-page, monthly blogs, off-page and AI search. Meta, schema, sitemaps, IndexNow, and force-indexing on every new page.",
  },
  {
    icon: DashboardIcon,
    title: "Merchant Center + product SEO",
    copy: "Connect Google Merchant Center, submit a clean feed, and rank the pillow page on relevant commercial keywords.",
  },
];

export function Platform() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>What we will ship</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A complete SEO programme — not a partial one.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Every link is logged. Every ranking is tracked. You get a monthly report with impressions,
          clicks, positions and exactly what was done.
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
