import { TabletDemo } from "./tablet-demo";
import { PlaneIcon } from "./icons";

function ImaginationBadge() {
  return (
    <div className="absolute -left-3 -top-6 z-20 hidden h-[118px] w-[118px] items-center justify-center rounded-full bg-white shadow-xl sm:flex lg:-left-6">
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
            Hostel Smart Screen
          </span>
          <span>Wall-mounted tablet · NFC · timed parent calls</span>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-[13px] font-medium text-lilac">
              <span className="inline-block h-2 w-2 rounded-[2px] bg-violet" />
              From Innovation To Implementation, We Drive The Future Of AI Solutions
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[68px]">
              Call home.
              <br />
              Not anyone else.
            </h1>
            <p className="mt-5 text-[15px] italic text-lilac">
              A wall screen for hostel rooms — NFC ID tap, approved contacts only.
            </p>
          </div>
          <p className="max-w-md text-[15px] leading-7 text-white/65 lg:mb-3 lg:justify-self-end">
            Students tap their school ID. Parent numbers appear by classroom. A 10 or 20 minute
            timer ends the call by itself. No dial pad. Emergency desks and a four-finger fire
            swipe stay on the wall. Click the live tablet below.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="aurora-orb absolute left-1/2 top-8 h-64 w-[70%] -translate-x-1/2 rounded-full bg-violet/30" />
          <div className="relative">
            <ImaginationBadge />
            <TabletDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
