import { ClockIcon, EyeOffIcon, GridOffIcon, SearchIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const pains = [
  {
    icon: SearchIcon,
    title: "Invisible in search",
    copy: "Domain Authority 2. Effectively zero organic visitors. Four keywords in the top 100 — all on page nine or worse.",
  },
  {
    icon: EyeOffIcon,
    title: "Product page cannot rank",
    copy: "Broken canonicals point Google at a dead URL. No Product schema. Merchant Center is not connected.",
  },
  {
    icon: GridOffIcon,
    title: "Almost no footprint",
    copy: "About eight indexed pages. No blog. No privacy, terms, shipping or returns. Contact still has placeholder text.",
  },
  {
    icon: ClockIcon,
    title: "Flying blind",
    copy: "Google Search Console, Bing Webmaster Tools and GA4 are not connected. Decisions have no search data behind them.",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <Reveal>
        <SectionLabel>Where mydrprime.com stands today</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Strong pillow. Strong brand.{" "}
          <span className="text-lilac">Zero search visibility.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Dr.Prime already has CertiPUR-US foam, cooling fabric and a 30-night trial. What it does
          not have is authority, indexed content, or a product page Google can trust.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pains.map((pain, i) => (
          <Reveal key={pain.title} delay={i * 0.06}>
            <article className="h-full rounded-3xl border border-white/8 bg-white/[0.03] p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet/15 text-lilac">
                <pain.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{pain.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{pain.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-r from-violet/20 to-transparent p-6 sm:p-8">
        <p className="text-lg font-semibold text-white sm:text-xl">
          None of this is a criticism. This is what a new site looks like{" "}
          <span className="text-lilac">before SEO work has been done.</span>
        </p>
        <p className="mt-2 text-sm text-white/55">
          24 backlinks, 9 referring domains, no page-one keywords. The raw material is strong. Search
          is the missing layer.
        </p>
      </Reveal>
    </Section>
  );
}
