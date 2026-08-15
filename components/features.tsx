import {
  BatteryIcon,
  CalendarIcon,
  GarageIcon,
  LockIcon,
  PinIcon,
  SirenIcon,
  StarIcon,
  TruckIcon,
  WalletIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const features = [
  { icon: LockIcon, title: "Firebase OTP login", copy: "Secure customer and garage profiles with Google Firebase OTP." },
  { icon: BatteryIcon, title: "Battery replacement", copy: "Request EV battery check, swap, or replacement from nearby partners." },
  { icon: PinIcon, title: "Live location sharing", copy: "Google Maps API for realtime pins, ETA, and nearest expert matching." },
  { icon: CalendarIcon, title: "Service booking", copy: "General service, pickup slots, and doorstep jobs with calendar control." },
  { icon: WalletIcon, title: "Online payment", copy: "Wallet and checkout for parts, labour, and emergency jobs." },
  { icon: StarIcon, title: "Rating & feedback", copy: "Close the loop after every job so quality stays visible." },
  { icon: SirenIcon, title: "Emergency SOS", copy: "One-tap roadside help with Python socket push to the nearest bay." },
  { icon: TruckIcon, title: "Pickup & drop", copy: "Vehicle collection and return without the owner leaving home." },
  { icon: GarageIcon, title: "Garage partner earnings", copy: "Give workers and SME owners a channel to connect, earn, and grow." },
];

export function Features() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>Product features</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Everything an EV owner needs to keep moving.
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
