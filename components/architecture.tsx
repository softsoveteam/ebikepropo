import {
  DashboardIcon,
  FirebaseIcon,
  GoIcon,
  LockIcon,
  MonitorIcon,
  PythonIcon,
  SeoIcon,
  SocketIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const layers = [
  { icon: MonitorIcon, title: "Next.js 16", copy: "Web CRM for sales & office" },
  { icon: DashboardIcon, title: "Role workspaces", copy: "Sales, office, owner views" },
  { icon: PythonIcon, title: "Python 3.13", copy: "APIs, jobs, reports" },
  { icon: GoIcon, title: "Go API", copy: "Fast reads and writes" },
  { icon: LockIcon, title: "Secure auth", copy: "Logins and permissions" },
  { icon: SocketIcon, title: "Realtime board", copy: "Live pipeline and tasks" },
  { icon: FirebaseIcon, title: "Cloud storage", copy: "Files on the customer" },
  { icon: SeoIcon, title: "Optional portal", copy: "Public site if you need it" },
];

export function Architecture() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Architecture</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A stack built to launch fast — and grow with the company.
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
        The CRM is web-first so sales and office can share a desk, a tablet, or a laptop. Mobile
        apps are added later only if the industry truly works in the field.
      </Reveal>
    </Section>
  );
}
