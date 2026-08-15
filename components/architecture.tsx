import {
  FirebaseIcon,
  GoIcon,
  MapsIcon,
  MonitorIcon,
  PhoneAppIcon,
  PythonIcon,
  SeoIcon,
  SocketIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const layers = [
  { icon: MonitorIcon, title: "Next.js 16", copy: "User website + admin panel" },
  { icon: PhoneAppIcon, title: "Flutter", copy: "iOS and Android apps" },
  { icon: PythonIcon, title: "Python 3.13", copy: "API, sockets, SEO jobs" },
  { icon: GoIcon, title: "Go API", copy: "High-throughput routes" },
  { icon: FirebaseIcon, title: "Firebase OTP", copy: "Auth without passwords" },
  { icon: MapsIcon, title: "Google Maps", copy: "Realtime location" },
  { icon: SocketIcon, title: "Python sockets", copy: "Push notifications" },
  { icon: SeoIcon, title: "SEO system", copy: "On-page, off-page, backlinks" },
];

export function Architecture() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Architecture</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A stack built for launch in 30 days — and scale after.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
        On-page SEO lands with the Next.js site (metadata, schema, speed, internal links). Off-page
        and backlink work runs in week 4 so the public website is discoverable from day one of
        launch — not months later.
      </Reveal>
    </Section>
  );
}
