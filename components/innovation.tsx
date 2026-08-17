import { CheckIcon, ClockIcon, FolderIcon, InvoiceIcon, TargetIcon, UsersIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const industries = [
  "Manufacturing",
  "Trading",
  "Real estate",
  "Healthcare",
  "Education",
  "Agencies",
  "Construction",
  "Retail & services",
];

export function Innovation() {
  return (
    <Section id="solution">
      <Reveal>
        <SectionLabel>Custom CRM for industries</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Two teams. One platform.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="h-full rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Sales team
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Capture, qualify, close</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Lead module is the front door. Every enquiry — call, walk-in, website, referral —
              becomes a record with an owner, a value, and a next step. No more “who was following
              this?”
            </p>
            <div className="mt-6 space-y-2">
              {["New lead in under 20 seconds", "Pipeline you can actually click", "Convert to customer in one tap"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                  >
                    <CheckIcon className="h-4 w-4 text-lilac" />
                    {item}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: TargetIcon, label: "Lead module" },
                { icon: ClockIcon, label: "Follow-ups" },
                { icon: UsersIcon, label: "Handover" },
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
              Office team
            </span>
            <h3 className="mt-4 text-2xl font-bold text-white">Deliver, bill, close the loop</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Customer module is the source of truth. Office sees the same account sales just won.
              Add a project module if you run jobs. Add an invoice module if you bill from the CRM.
            </p>
            <div className="mt-6 space-y-2">
              {["One customer record, full history", "Projects if your work is job-based", "Invoices if you want billing inside"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/75"
                  >
                    <CheckIcon className="h-4 w-4 text-lilac" />
                    {item}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: UsersIcon, label: "Customers" },
                { icon: FolderIcon, label: "Projects" },
                { icon: InvoiceIcon, label: "Invoices" },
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

      <Reveal className="mt-6">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-white/40">
          Built for industries like
        </p>
        <div className="flex flex-wrap gap-2">
          {industries.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[13px] text-white/75"
            >
              {industry}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
