import {
  FirebaseIcon,
  MapsIcon,
  MonitorIcon,
  SeoIcon,
  SocketIcon,
  StarIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const layers = [
  { icon: SeoIcon, title: "Technical crawl", copy: "Canonicals, index, speed, mobile" },
  { icon: MonitorIcon, title: "Site restructure", copy: "Product, use-case, legal, blog" },
  { icon: StarIcon, title: "Schema layer", copy: "Product, Review, FAQ, Breadcrumb" },
  { icon: MapsIcon, title: "GSC + Bing + GA4", copy: "Three engines, one report" },
  { icon: FirebaseIcon, title: "Merchant Center", copy: "Feed, diagnostics, listings" },
  { icon: SocketIcon, title: "IndexNow", copy: "Force-index new pages fast" },
];

export function Architecture() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Foundation</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Month 1 work. Nothing else pays off until this is done.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {layers.map((layer, i) => (
          <Reveal key={layer.title} delay={i * 0.04}>
            <article className="rounded-3xl border border-white/8 bg-[#0b0b0f] p-5">
              <layer.icon className="h-6 w-6 text-lilac" />
              <h3 className="mt-4 font-bold text-white">{layer.title}</h3>
              <p className="mt-1 text-sm text-white/50">{layer.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6 rounded-3xl border border-white/8 p-6 text-sm leading-7 text-white/60">
        Internal linking is how authority reaches the pillow page. Blog posts link up into category
        pages, category pages link into the product, and the product stays the strongest URL on
        mydrprime.com.
      </Reveal>
    </Section>
  );
}
