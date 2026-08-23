import {
  BellIcon,
  ClockIcon,
  FlameIcon,
  LockIcon,
  NfcIcon,
  PhoneIcon,
  ShieldIcon,
  UsersIcon,
  WalletIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const features = [
  {
    icon: NfcIcon,
    title: "NFC school ID",
    copy: "Tap the card on the reader. The screen loads only that student’s approved contacts.",
  },
  {
    icon: UsersIcon,
    title: "Contacts by classroom",
    copy: "Students are organised by class, room, and bed. Office updates parents without touching the wall unit.",
  },
  {
    icon: ClockIcon,
    title: "10 / 20 minute timer",
    copy: "Customisable countdown. When it hits zero the call disconnects on its own.",
  },
  {
    icon: LockIcon,
    title: "No dial pad",
    copy: "Unauthorised numbers cannot be typed. If it is not on the card record, it cannot be called.",
  },
  {
    icon: PhoneIcon,
    title: "Idle home screen",
    copy: "Date, time, day, temperature, and hostel notices until the next ID tap.",
  },
  {
    icon: ShieldIcon,
    title: "Emergency desks",
    copy: "Fire, medical, police, and hostel management — always one tap from the wall.",
  },
  {
    icon: FlameIcon,
    title: "Gesture fire alarm",
    copy: "Four-finger swipe down triggers the fire alert without opening a menu.",
  },
  {
    icon: BellIcon,
    title: "Warden alerts",
    copy: "Emergency gestures and missed policies can notify hostel management in realtime.",
  },
  {
    icon: WalletIcon,
    title: "Call log",
    copy: "Who tapped, who was called, how long it lasted — for the office, not for the corridor.",
  },
];

export function Features() {
  return (
    <Section id="modules">
      <Reveal>
        <SectionLabel>Product features</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Everything the wall needs. Nothing a student can misuse.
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
