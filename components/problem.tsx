import { ClockIcon, EyeOffIcon, GridOffIcon, PhoneIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const pains = [
  {
    icon: PhoneIcon,
    title: "Phones are a risk",
    copy: "Personal mobiles in a hostel mean unknown numbers, late-night calls, and no record of who spoke to whom.",
  },
  {
    icon: GridOffIcon,
    title: "Contacts are scattered",
    copy: "Parent numbers live in registers, WhatsApp, and warden memory — not on the wall when a student needs them.",
  },
  {
    icon: ClockIcon,
    title: "Calls never end",
    copy: "Without a timer, a home call can run through study hours. Staff cannot fairly enforce a limit.",
  },
  {
    icon: EyeOffIcon,
    title: "Emergencies are slow",
    copy: "Fire, medical, police, and the warden are not one swipe away. Seconds are lost hunting a number.",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <Reveal>
        <SectionLabel>The problem we are trying to solve</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Hostels need a phone on the wall.{" "}
          <span className="text-lilac">Not a phone in every pocket.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Students must reach parents. They must not reach anyone else. Staff need a single screen
          that is locked to approved contacts, timed calls, and emergency desks.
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
          The real problem is not “students need to call home.” It is that{" "}
          <span className="text-lilac">they need a locked, shared line — not an open keypad.</span>
        </p>
      </Reveal>
    </Section>
  );
}
