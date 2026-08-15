import { ApiIcon, DashboardIcon, MonitorIcon, PhoneAppIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const products = [
  {
    icon: MonitorIcon,
    title: "Next.js user website",
    copy: "Public booking, service catalog, live status, ratings, and SEO-ready pages for EV owners.",
  },
  {
    icon: DashboardIcon,
    title: "Next.js admin panel",
    copy: "Garage onboarding, job board, parts inventory, payouts, and ops control in one console.",
  },
  {
    icon: PhoneAppIcon,
    title: "Flutter iOS + Android",
    copy: "Customer and partner apps with OTP login, Maps tracking, wallet, SOS, and push alerts.",
  },
];

export function Platform() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>What we will ship</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Three products. One super-powerful API.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          User web and admin run on Next.js. Mobile is Flutter. Both talk to a Python 3.13 + Go
          API layer for speed, realtime, and scale.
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

      <Reveal className="mt-5 flex items-center gap-3 rounded-[28px] border border-violet/25 bg-violet/10 px-6 py-5">
        <ApiIcon className="h-6 w-6 shrink-0 text-lilac" />
        <p className="text-sm leading-6 text-white/75">
          <span className="font-semibold text-white">Python + Go API</span> — latest Python for
          orchestration, sockets, and SEO jobs; Go for high-throughput booking, location, and
          payment routes.
        </p>
      </Reveal>
    </Section>
  );
}
