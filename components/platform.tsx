import { DashboardIcon, FunnelIcon, InvoiceIcon, UsersIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const products = [
  {
    icon: FunnelIcon,
    title: "Sales workspace",
    copy: "Lead capture, pipeline, follow-ups, and conversion — so the floor never loses an enquiry.",
  },
  {
    icon: UsersIcon,
    title: "Office workspace",
    copy: "Customer records, tasks, files, and handover queues. Same data sales just updated.",
  },
  {
    icon: DashboardIcon,
    title: "Command dashboard",
    copy: "Live numbers for owners: pipeline, customers, open jobs, unpaid invoices — click through.",
  },
];

export function Platform() {
  return (
    <Section>
      <Reveal>
        <SectionLabel>What we will ship</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Custom CRM. One platform for the whole office.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/60">
          We do not drop a generic product on your team. Softsove designs the modules your industry
          actually needs — then trains sales and office on the same system.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {products.map((product, i) => (
          <Reveal key={product.title} delay={i * 0.07}>
            <article className="h-full rounded-[28px] border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet text-white">
                <product.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{product.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{product.copy}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5 flex items-center gap-3 rounded-[28px] border border-violet/25 bg-violet/10 px-6 py-5">
        <InvoiceIcon className="h-6 w-6 shrink-0 text-lilac" />
        <p className="text-sm leading-6 text-white/75">
          <span className="font-semibold text-white">Modules if required</span> — project tracking
          and invoicing are included when the industry needs them, not bolted on as clutter.
        </p>
      </Reveal>
    </Section>
  );
}
