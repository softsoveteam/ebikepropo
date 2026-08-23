import { DashboardIcon, MonitorIcon, PhoneAppIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const products = [
  {
    icon: PhoneAppIcon,
    title: "Wall tablet / screen",
    copy: "Kiosk UI for the hostel corridor or room: home clock, NFC session, timed call, emergency layer. Locked down — no browser, no keypad.",
  },
  {
    icon: MonitorIcon,
    title: "Office admin",
    copy: "Hostel staff add students by classroom, map NFC IDs, set parent numbers, and choose the 10 / 20 minute policy per block.",
  },
  {
    icon: DashboardIcon,
    title: "Call & alert log",
    copy: "Every tap, call, hang-up, and emergency gesture is logged so the warden can see who called home and when an alarm fired.",
  },
];

export function Platform() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>What we will ship</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Hardware-ready software. One wall, one rule: approved numbers only.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Softsove builds the screen software, NFC flow, timer, emergency gestures, and the office
          console. The tablet and reader mount on your wall.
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
