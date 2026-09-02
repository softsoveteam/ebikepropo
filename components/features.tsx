import {
  BellIcon,
  FolderIcon,
  FunnelIcon,
  MapsIcon,
  SearchIcon,
  SeoIcon,
  StarIcon,
  TargetIcon,
  UsersIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const features = [
  {
    icon: StarIcon,
    title: "20 posts + stories",
    copy: "Monthly feed and story calendar for Instagram and Facebook, built for clinic visibility.",
  },
  {
    icon: FunnelIcon,
    title: "2 AI video reels",
    copy: "Short AI-assisted reels every month — results, education, and treatment awareness.",
  },
  {
    icon: BellIcon,
    title: "Festival posts",
    copy: "Seasonal and festival creatives so DermaGenesis stays culturally present in Vadodara.",
  },
  {
    icon: UsersIcon,
    title: "Follower boost-up",
    copy: "Growth support to expand the clinic’s local social audience month on month.",
  },
  {
    icon: FolderIcon,
    title: "12 SEO blogs / month",
    copy: "Keyword articles targeting Baroda / Vadodara searches for hair, skin and aesthetics.",
  },
  {
    icon: TargetIcon,
    title: "Area cover pages",
    copy: "Local landing and content coverage so nearby areas also find the clinic online.",
  },
  {
    icon: SeoIcon,
    title: "10K backlinks / month",
    copy: "Authority building every month, including social media backlink signals.",
  },
  {
    icon: MapsIcon,
    title: "Google Business posting",
    copy: "Regular GBP posts, photos and updates that keep the profile active and trusted.",
  },
  {
    icon: SearchIcon,
    title: "Near-me keyword ranking",
    copy: "Push on hair transplant clinic near me and other high-intent local keywords.",
  },
];

export function Features() {
  return (
    <Section id="modules">
      <Reveal>
        <SectionLabel>Monthly deliverables</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Everything needed to rank and get leads online.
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
