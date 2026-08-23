import {
  DashboardIcon,
  LockIcon,
  MonitorIcon,
  NfcIcon,
  PhoneAppIcon,
  SocketIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const layers = [
  { icon: PhoneAppIcon, title: "Kiosk tablet OS", copy: "Locked wall screen, no app drawer" },
  { icon: NfcIcon, title: "NFC reader", copy: "School ID tap → student record" },
  { icon: MonitorIcon, title: "Admin web console", copy: "Classes, rooms, parent numbers" },
  { icon: SocketIcon, title: "Voice / SIP layer", copy: "Timed outbound calls only" },
  { icon: LockIcon, title: "Allow-list dialing", copy: "No keypad, no extra digits" },
  { icon: DashboardIcon, title: "Logs & alarms", copy: "Calls, taps, fire gesture" },
];

export function Architecture() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Architecture</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          A wall unit that only knows approved numbers.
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
        Hardware (tablet, mount, NFC reader, speaker / handset) is specified with you. Softsove
        ships the software, integrations, and office training so a new student ID can be mapped the
        same afternoon.
      </Reveal>
    </Section>
  );
}
