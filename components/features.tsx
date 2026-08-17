import {
  BellIcon,
  FolderIcon,
  FunnelIcon,
  InvoiceIcon,
  LockIcon,
  StarIcon,
  TargetIcon,
  UsersIcon,
  WalletIcon,
} from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

const features = [
  {
    icon: FunnelIcon,
    title: "Lead module",
    copy: "Capture, assign, follow up, and score every enquiry. Pipeline stages you can click.",
  },
  {
    icon: UsersIcon,
    title: "Customer module",
    copy: "One account after the win — contacts, history, files, and the promise sales made.",
  },
  {
    icon: FolderIcon,
    title: "Project module — if needed",
    copy: "Jobs, sites, retainers, or implementations. Office updates status; sales still sees it.",
  },
  {
    icon: InvoiceIcon,
    title: "Invoice module — if needed",
    copy: "Raise, send, and mark paid from the customer record. No parallel billing sheet.",
  },
  {
    icon: TargetIcon,
    title: "Roles for sales & office",
    copy: "Each team sees the screens they need. Owners see the full board.",
  },
  {
    icon: BellIcon,
    title: "Reminders & activity",
    copy: "Follow-ups, overdue invoices, and handover tasks land on the right desk.",
  },
  {
    icon: WalletIcon,
    title: "Reports that owners use",
    copy: "Pipeline value, conversion, collections, and workload — live, not month-end Excel.",
  },
  {
    icon: LockIcon,
    title: "Secure access",
    copy: "Login, permissions, and an audit trail so customer data stays inside the company.",
  },
  {
    icon: StarIcon,
    title: "Industry-shaped fields",
    copy: "Custom fields, statuses, and workflows for how your trade actually runs.",
  },
];

export function Features() {
  return (
    <Section id="modules">
      <Reveal>
        <SectionLabel>Product modules</SectionLabel>
        <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Core CRM plus the modules your industry actually needs.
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
