import { EyeOffIcon, MapsIcon, SearchIcon, StarIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const pains = [
  {
    icon: SearchIcon,
    title: "Patients search first",
    copy: "Hair transplant near me, dermatologist Vadodara, acne scar treatment — if DermaGenesis is not on page one or Maps, the booking goes elsewhere.",
  },
  {
    icon: StarIcon,
    title: "Social without a system",
    copy: "Festival posts, reels and stories need a monthly machine — not last-minute creatives when a festival is already here.",
  },
  {
    icon: MapsIcon,
    title: "Google Business underused",
    copy: "Without regular posts, photos, reviews and keyword focus, Maps traffic for the clinic stays thin.",
  },
  {
    icon: EyeOffIcon,
    title: "No city-wide content net",
    copy: "Baroda and nearby areas need blogs and cover pages that catch every high-intent search around skin and hair.",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <Reveal>
        <SectionLabel>The problem we are solving</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Strong clinic. Strong doctor.{" "}
          <span className="text-lilac">Patients still find someone else online.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          DermaGenesis already offers advanced dermatology, dermatosurgery, lasers, aesthetics and
          FUE hair restoration under Dr. Kuldip Lakhara, MBBS, MD Dermatology. The gap is digital
          discovery across Vadodara.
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
          Softsove&apos;s job is simple:{" "}
          <span className="text-lilac">rank the clinic and bring online leads — consistently.</span>
        </p>
      </Reveal>
    </Section>
  );
}
