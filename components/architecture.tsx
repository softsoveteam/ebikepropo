import {
  MapsIcon,
  MonitorIcon,
  SeoIcon,
  StarIcon,
  TargetIcon,
  UsersIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const layers = [
  { icon: StarIcon, title: "Social stack", copy: "IG · FB · stories · reels" },
  { icon: SeoIcon, title: "SEO content", copy: "12 blogs + area pages" },
  { icon: MapsIcon, title: "Google Business", copy: "Posts · Maps · near-me" },
  { icon: TargetIcon, title: "Keyword map", copy: "Hair · skin · aesthetics" },
  { icon: MonitorIcon, title: "Backlink engine", copy: "10K links / month" },
  { icon: UsersIcon, title: "Lead tracking", copy: "Calls · forms · enquiries" },
];

export function Architecture() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Growth stack</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Social reach + search authority + Maps visibility.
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
        Location focus is Vadodara / Baroda via Google Business Profile. Share the clinic&apos;s
        Google address and listing access at kickoff so we can start posting and ranking immediately.
      </Reveal>
    </Section>
  );
}
