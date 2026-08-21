import {
  BellIcon,
  FolderIcon,
  FunnelIcon,
  LockIcon,
  MapsIcon,
  SearchIcon,
  SeoIcon,
  StarIcon,
  WalletIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const features = [
  {
    icon: SeoIcon,
    title: "Technical SEO",
    copy: "Canonicals, crawl errors, XML sitemaps, robots.txt, Core Web Vitals, mobile, HTTPS, legacy URL cleanup.",
  },
  {
    icon: SearchIcon,
    title: "On-page SEO",
    copy: "Every title, meta description, H1 and image alt rewritten. Keyword mapping so pages do not compete.",
  },
  {
    icon: LockIcon,
    title: "Meta & schema",
    copy: "Product, Review, FAQ, HowTo, Organization and Breadcrumb. Strip obsolete meta keywords.",
  },
  {
    icon: FolderIcon,
    title: "Monthly blog posts",
    copy: "15+ articles in six months, 1,200–1,800 words, internally linked into the pillow page and force-indexed.",
  },
  {
    icon: FunnelIcon,
    title: "Off-page & links",
    copy: "Tiered programme: authority, foundation and volume. Natural anchor mix. Full backlink log you can verify.",
  },
  {
    icon: WalletIcon,
    title: "Merchant Center",
    copy: "Claim, verify, product feed, diagnostics — so Shopping and free listings can show the Dr.Prime pillow.",
  },
  {
    icon: MapsIcon,
    title: "Search Console stack",
    copy: "Google Search Console, Bing Webmaster Tools (covers Yahoo) and GA4 connected and monitored.",
  },
  {
    icon: StarIcon,
    title: "AI search visibility",
    copy: "llms.txt, answer-format content, entity building and prompt tracking across ChatGPT, Perplexity and AI Overviews.",
  },
  {
    icon: BellIcon,
    title: "Monthly reporting",
    copy: "Impressions, clicks, rankings, index coverage, content shipped, AI mentions and next month’s plan.",
  },
];

export function Features() {
  return (
    <Section id="modules">
      <Reveal>
        <SectionLabel>Full SEO scope</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          On-page, off-page, technical, content — and the product feed.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.04}>
            <article className="flex h-full gap-4 rounded-3xl border border-white/8 bg-white/[0.03] p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet/15 text-lilac">
                <feature.icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-bold text-white">{feature.title}</h3>
                <p className="mt-1 text-sm leading-6 text-white/55">{feature.copy}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
