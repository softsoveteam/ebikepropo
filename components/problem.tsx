import { ClockIcon, EyeOffIcon, GridOffIcon, ChatIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const pains = [
  {
    icon: ChatIcon,
    title: "Leads live in chats",
    copy: "WhatsApp, Excel, and memory. The next follow-up depends on who remembered.",
  },
  {
    icon: EyeOffIcon,
    title: "Two teams, two truths",
    copy: "Sales closes a deal. Office cannot see the history, files, or what was promised.",
  },
  {
    icon: ClockIcon,
    title: "Slow handover",
    copy: "Projects and invoices start late because the customer record is still a thread.",
  },
  {
    icon: GridOffIcon,
    title: "No single platform",
    copy: "Off-the-shelf CRMs force your industry into their boxes — or you keep patching tools.",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <Reveal>
        <SectionLabel>The problem we are trying to solve</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Growth is not the gap.{" "}
          <span className="text-lilac">The operating system is.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Most industries already have demand. What they lack is one system where sales captures
          work and office delivers it — without losing the customer in between.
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
          The real problem is not “we need software.” It is that{" "}
          <span className="text-lilac">sales and office are not on the same platform.</span>
        </p>
        <p className="mt-2 text-sm text-white/55">
          Softsove custom CRM is built for your industry — not a generic pipeline you have to fight.
        </p>
      </Reveal>
    </Section>
  );
}
