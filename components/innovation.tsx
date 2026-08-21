import { CheckIcon, SearchIcon, ShieldIcon, TargetIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

export function Innovation() {
  return (
    <Section id="solution">
      <Reveal>
        <SectionLabel>The keyword opportunity</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          600,000+ monthly searches. Rank the product page first.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          We mapped 300+ keywords with live US volume. A new domain cannot beat Amazon on “best
          pillow for neck pain” in month three. It can rank “stiff neck after sleep” — then that
          authority lifts the pillow page.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {[
          {
            tier: "Tier 1",
            volume: "428,000",
            title: "Commercial head terms",
            copy: "memory foam pillow, neck pain pillow, cervical pillow, cooling pillow. The long-term prize.",
          },
          {
            tier: "Tier 2",
            volume: "137,000",
            title: "Product & category",
            copy: "Side sleeper, contour, orthopedic, gel cooling. Real commercial wins inside six months.",
          },
          {
            tier: "Tier 3",
            volume: "195,000",
            title: "Questions we answer first",
            copy: "Stiff neck after sleep, ice or heat, why the neck hurts in the morning. Every one becomes a blog post.",
          },
        ].map((col, i) => (
          <Reveal key={col.tier} delay={i * 0.07}>
            <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-violet/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lilac">
                {col.tier}
              </span>
              <p className="mt-4 text-3xl font-extrabold text-white">{col.volume}</p>
              <p className="text-sm text-white/40">searches / month</p>
              <h3 className="mt-4 text-xl font-bold text-white">{col.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{col.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-white">Fix, then grow</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Link building is wasted until the pillow page can be crawled, indexed and trusted.
              Month 1 is a fix month: canonicals, Search Console, schema, legal pages, Merchant
              Center, and a site restructure with us.
            </p>
            <div className="mt-6 space-y-2">
              {[
                "Repair broken canonicals on the product page",
                "Rewrite all meta titles, descriptions and headings",
                "Add Product, Review, FAQ and Organization schema",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                >
                  <CheckIcon className="h-4 w-4 shrink-0 text-lilac" />
                  {item}
                </div>
              ))}
            </div>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-white">Then rank what sells</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Use-case, comparison and problem pages around the orthopedic memory foam pillow.
              Monthly blogs that link into the money page. Off-page and optional digital PR to
              give Google a reason to trust Dr.Prime.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: ShieldIcon, label: "Technical SEO" },
                { icon: SearchIcon, label: "Product ranking" },
                { icon: TargetIcon, label: "AI search" },
              ].map((item) => (
                <div key={item.label}>
                  <item.icon className="mx-auto h-5 w-5 text-lilac" />
                  <p className="mt-2 text-[11px] text-white/60">{item.label}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
