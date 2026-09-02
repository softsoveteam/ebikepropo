import { CheckIcon, MapsIcon, SeoIcon, StarIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

export function Innovation() {
  return (
    <Section id="solution">
      <Reveal>
        <SectionLabel>Who we are growing</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          DermaGenesis — skin, hair and transplant care in Vadodara.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          Led by Dr. Kuldip Lakhara. Comprehensive care for skin, hair and nail conditions, with
          expertise in advanced dermatology, dermatosurgery, lasers and aesthetic treatments. The
          Hair Transplant Centre covers FUE, hairline and crown restoration, beard & moustache
          transplant, PRP and medical hair-loss care — plus acne, scars, pigmentation, melasma,
          vitiligo and nail disorders.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Social media
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">20 posts. Stories. AI reels.</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              A full monthly content engine for Instagram and Facebook — feed posts, stories,
              festival creatives, follower boost, and two AI video reels that showcase results and
              treatments.
            </p>
            <div className="mt-6 space-y-2">
              {[
                "20 posts + stories every month",
                "2 AI video reels",
                "Festival posts + follower boost-up",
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
              SEO + Maps
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Baroda blogs. Near-me ranking.</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Twelve SEO blogs every month targeting Vadodara / Baroda and area cover pages. Google
              Business posting and ranking on keywords like hair transplant clinic near me — plus
              10K backlinks and social backlinks every month.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: SeoIcon, label: "12 blogs / mo" },
                { icon: MapsIcon, label: "GMB ranking" },
                { icon: StarIcon, label: "10K links" },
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
