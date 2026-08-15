import {
  BatteryIcon,
  CalendarIcon,
  PinIcon,
  PlaneIcon,
  PlugIcon,
  ShieldIcon,
  TruckIcon,
  WrenchIcon,
} from "./icons";

function PhoneMock() {
  return (
    <div className="float-y relative mx-auto w-[250px] rounded-[36px] border border-white/15 bg-[#111118] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <div className="overflow-hidden rounded-[28px] bg-[#0a0a10]">
        <div className="flex items-center justify-between px-4 pt-3 text-[10px] text-white/60">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-black" />
          <span>5G</span>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-[10px] font-semibold tracking-wide text-white">EV CAR SERVICE</span>
          <span className="h-2 w-2 rounded-full bg-lilac" />
        </div>
        <div className="mx-3 overflow-hidden rounded-2xl bg-gradient-to-br from-violet/50 to-[#1a1230] p-3">
          <p className="text-[13px] font-bold text-white">Drive Green, We Take Care</p>
          <p className="mt-1 text-[10px] leading-relaxed text-white/70">
            Book trusted EV car service at your convenience.
          </p>
          <button
            type="button"
            className="mt-3 w-full rounded-lg bg-white py-1.5 text-[11px] font-semibold text-black"
          >
            Book Service
          </button>
        </div>
        <p className="px-4 pt-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
          Our Services
        </p>
        <div className="grid grid-cols-2 gap-2 px-3 py-2">
          {[
            { icon: WrenchIcon, label: "General Service" },
            { icon: BatteryIcon, label: "Battery Check" },
            { icon: TruckIcon, label: "Pickup & Drop" },
            { icon: ShieldIcon, label: "Roadside Help" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/8 bg-white/4 px-2 py-2.5 text-center"
            >
              <item.icon className="mx-auto h-4 w-4 text-lilac" />
              <p className="mt-1 text-[9px] font-medium text-white/80">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-around border-t border-white/8 px-2 py-2.5 text-[8px] text-white/45">
          <span className="text-lilac">Home</span>
          <span>Bookings</span>
          <span>History</span>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}

function ImaginationBadge() {
  return (
    <div className="absolute -left-4 bottom-16 z-20 hidden h-[118px] w-[118px] items-center justify-center rounded-full bg-white shadow-xl sm:flex lg:-left-8">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="circlePath" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fill="#111" fontSize="9.2" fontWeight="700" letterSpacing="2.4">
          <textPath href="#circlePath">LET&apos;S BRING YOUR IMAGINATION • </textPath>
        </text>
      </svg>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet text-white">
        <PlaneIcon className="h-5 w-5" />
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="aurora pointer-events-none absolute inset-0" />
      <div className="grid-fade pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="mb-8 flex flex-wrap items-center gap-3 text-[12px] text-white/55">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
            Prepared by Softsove Private Limited
          </span>
          <span className="rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-lilac">
            SSIP 2.0 Proposal
          </span>
          <span>For Vankar Tejas Bharatbhai · C. P. Patel & F. H. Shah Commerce College</span>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-lilac">
              <span className="inline-block h-2 w-2 rounded-[2px] bg-violet" />
              From Innovation To Implementation, We Drive The Future Of AI Solutions
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[68px]">
              Future-Ready
              <br />
              EV Car Service
            </h1>
            <p className="mt-5 flex items-center gap-2 text-[15px] italic text-lilac">
              <PlugIcon className="h-4 w-4" />
              Smart Service. Sustainable Future.
            </p>
          </div>
          <p className="max-w-md text-[15px] leading-7 text-white/65 lg:mb-3 lg:justify-self-end">
            Where innovation and technology converge to create a centralized after-sales platform
            for EV cars, scooters, and rickshaws — live location, OTP login, and garage partners
            on one stack.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="aurora-orb absolute left-1/2 top-8 h-64 w-[70%] -translate-x-1/2 rounded-full bg-violet/30" />
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#101018]">
            <div className="grid min-h-[380px] lg:grid-cols-[1fr_280px]">
              <div className="relative bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.35),transparent_42%),linear-gradient(135deg,#14141f,#0b0b12)] p-8 sm:p-12">
                <ImaginationBadge />
                <div className="relative z-10 max-w-lg">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lilac">
                    Platform vision
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                    Make EV ownership easy, fast & hassle-free.
                  </h2>
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { icon: PinIcon, label: "Live Maps" },
                      { icon: CalendarIcon, label: "Book Service" },
                      { icon: BatteryIcon, label: "Battery Swap" },
                      { icon: ShieldIcon, label: "Emergency" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-black/30 px-3 py-3 backdrop-blur"
                      >
                        <item.icon className="h-5 w-5 text-lilac" />
                        <p className="mt-2 text-[12px] font-medium text-white/80">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pointer-events-none absolute -right-6 bottom-0 hidden h-48 w-72 rounded-tl-[80px] bg-gradient-to-br from-white/8 to-transparent lg:block" />
              </div>
              <div className="relative flex items-center justify-center bg-[#0a0a10] py-10">
                <PhoneMock />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
