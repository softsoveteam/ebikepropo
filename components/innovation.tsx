import { CartIcon, ClockIcon, CoinsIcon, PinIcon, ShieldIcon, WrenchIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

export function Innovation() {
  return (
    <Section id="solution">
      <Reveal>
        <SectionLabel>Innovation & idea for EV customers</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Two problems. One platform.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Problem 1
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Roadside assistance</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              If an EV scooter, car, or rickshaw breaks down on a trip, owners lose time hunting
              for a trusted nearby expert. We put live Maps and instant booking in one tap.
            </p>
            <div className="mt-6 rounded-2xl border border-white/8 bg-black/40 p-4">
              <div className="flex h-36 items-end rounded-xl bg-[radial-gradient(circle_at_60%_40%,rgba(124,58,237,0.35),transparent_45%),linear-gradient(#12121a,#0a0a10)] p-3">
                <div className="w-full rounded-xl border border-white/10 bg-[#15151f] p-3">
                  <p className="text-[11px] font-semibold text-white">EV Repair Expert · 1.2 km</p>
                  <p className="text-[10px] text-white/45">Live pin · Google Maps</p>
                  <div className="mt-2 rounded-lg bg-violet py-1.5 text-center text-[11px] font-semibold text-white">
                    Book Now
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: ClockIcon, label: "Instant help" },
                { icon: ShieldIcon, label: "Reliable service" },
                { icon: PinIcon, label: "Nearby experts" },
              ].map((item) => (
                <div key={item.label}>
                  <item.icon className="mx-auto h-5 w-5 text-lilac" />
                  <p className="mt-2 text-[11px] text-white/60">{item.label}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-violet/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lilac">
              Problem 2
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Parts & doorstep service</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Small parts are hard to source and overpriced. Customers can order battery, brake,
              tyre, charger, and bulb kits — or book a mechanic at home.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {["Battery", "Brake pad", "Tyre", "Charger", "Bulb", "More"].map((part) => (
                <div
                  key={part}
                  className="rounded-xl border border-white/8 bg-white/[0.03] py-3 text-center text-[12px] font-medium text-white/75"
                >
                  {part}
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/8 bg-black/40 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Home service</p>
                <p className="text-[11px] text-white/45">Mechanic at your door</p>
              </div>
              <span className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-black">
                Book Now
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: ClockIcon, label: "Save time" },
                { icon: CartIcon, label: "Quality parts" },
                { icon: CoinsIcon, label: "Cost effective" },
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
