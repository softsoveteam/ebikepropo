import { CheckIcon, ClockIcon, NfcIcon, ShieldIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

export function Innovation() {
  return (
    <Section id="solution">
      <Reveal>
        <SectionLabel>How the wall screen works</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Tap the ID. See only your people. Talk until the timer ends.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Everyday use
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">NFC school ID, classroom contacts</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              The screen sits on the hostel wall. Idle, it shows date, time, day, and temperature.
              A student taps the ID card on the attached NFC reader. Only that student’s parent and
              guardian numbers — stored by classroom — appear. There is no dial pad.
            </p>
            <div className="mt-6 space-y-2">
              {[
                "Contacts organised by classroom and room",
                "Custom 10 or 20 minute countdown",
                "Call disconnects automatically when time is up",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                >
                  <CheckIcon className="h-4 w-4 shrink-0 text-lilac" />
                  {item}
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-violet/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lilac">
              Safety
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Emergencies without a keypad</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Fire, medical, police, and hostel management sit as dedicated buttons. Gestures do
              the rest — a four-finger swipe down on the glass triggers the fire alarm so a student
              does not have to hunt a menu in smoke or panic.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: NfcIcon, label: "NFC ID tap" },
                { icon: ClockIcon, label: "Auto hang-up" },
                { icon: ShieldIcon, label: "Gesture alarm" },
              ].map((item) => (
                <div key={item.label}>
                  <item.icon className="mx-auto h-5 w-5 text-lilac" />
                  <p className="mt-2 text-[11px] text-white/60">{item.label}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
