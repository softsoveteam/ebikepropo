"use client";

import { FormEvent, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  BellIcon,
  ChartIcon,
  CloseIcon,
  DashboardIcon,
  FolderIcon,
  FunnelIcon,
  InvoiceIcon,
  PlusIcon,
  SearchIcon,
  UsersIcon,
} from "./icons";

type ModuleId = "dashboard" | "leads" | "customers" | "projects" | "invoices";
type LeadStatus = "New" | "Contacted" | "Qualified" | "Proposal" | "Won" | "Lost";
type ProjectStatus = "Planning" | "In progress" | "Review" | "Done";
type InvoiceStatus = "Draft" | "Due" | "Paid" | "Overdue";

type Lead = {
  id: string;
  name: string;
  company: string;
  source: string;
  value: string;
  owner: string;
  status: LeadStatus;
  phone: string;
  note: string;
};

type Customer = {
  id: string;
  name: string;
  company: string;
  industry: string;
  owner: string;
  since: string;
  health: "Healthy" | "At risk" | "New";
};

type Project = {
  id: string;
  name: string;
  customer: string;
  owner: string;
  status: ProjectStatus;
  due: string;
  progress: number;
};

type Invoice = {
  id: string;
  number: string;
  customer: string;
  amount: string;
  status: InvoiceStatus;
  due: string;
};

const PIPELINE: LeadStatus[] = ["New", "Contacted", "Qualified", "Proposal", "Won", "Lost"];

const seedLeads: Lead[] = [
  {
    id: "L-1048",
    name: "Riya Shah",
    company: "Harmony Interiors",
    source: "Walk-in",
    value: "₹2.40L",
    owner: "Sales",
    status: "New",
    phone: "+91 98250 11021",
    note: "Asked for a follow-up after site visit on Thursday.",
  },
  {
    id: "L-1047",
    name: "Amit Desai",
    company: "Patel Agro",
    source: "Referral",
    value: "₹8.10L",
    owner: "Sales",
    status: "Qualified",
    phone: "+91 98765 44120",
    note: "Needs inventory + invoice modules for 14 field staff.",
  },
  {
    id: "L-1046",
    name: "Neha Mehta",
    company: "Orbit Logistics",
    source: "Website",
    value: "₹5.60L",
    owner: "Sales",
    status: "Proposal",
    phone: "+91 90990 22811",
    note: "Proposal sent. Waiting on operations head.",
  },
  {
    id: "L-1045",
    name: "Karan Joshi",
    company: "Skyline Realty",
    source: "Call",
    value: "₹12.00L",
    owner: "Sales",
    status: "Contacted",
    phone: "+91 97244 30018",
    note: "Wants project tracking for 9 active sites.",
  },
  {
    id: "L-1044",
    name: "Sneha Patel",
    company: "MedCare Clinic",
    source: "Event",
    value: "₹3.20L",
    owner: "Sales",
    status: "Won",
    phone: "+91 88662 71904",
    note: "Converted. Handover to office for onboarding.",
  },
];

const seedCustomers: Customer[] = [
  {
    id: "C-220",
    name: "Sneha Patel",
    company: "MedCare Clinic",
    industry: "Healthcare",
    owner: "Office",
    since: "12 Aug 2026",
    health: "New",
  },
  {
    id: "C-219",
    name: "Harsh Trivedi",
    company: "Anand Traders",
    industry: "Trading",
    owner: "Office",
    since: "03 Jun 2026",
    health: "Healthy",
  },
  {
    id: "C-218",
    name: "Meera Rana",
    company: "Nova Academy",
    industry: "Education",
    owner: "Office",
    since: "18 Jan 2026",
    health: "At risk",
  },
  {
    id: "C-217",
    name: "Dev Sharma",
    company: "Forge Works",
    industry: "Manufacturing",
    owner: "Office",
    since: "09 Nov 2025",
    health: "Healthy",
  },
];

const seedProjects: Project[] = [
  {
    id: "P-31",
    name: "Clinic onboarding",
    customer: "MedCare Clinic",
    owner: "Office",
    status: "In progress",
    due: "22 Aug",
    progress: 45,
  },
  {
    id: "P-30",
    name: "Warehouse CRM rollout",
    customer: "Anand Traders",
    owner: "Office",
    status: "Review",
    due: "19 Aug",
    progress: 82,
  },
  {
    id: "P-29",
    name: "Fee + enquiry desk",
    customer: "Nova Academy",
    owner: "Office",
    status: "Planning",
    due: "05 Sep",
    progress: 18,
  },
  {
    id: "P-28",
    name: "Plant dispatch board",
    customer: "Forge Works",
    owner: "Office",
    status: "Done",
    due: "01 Aug",
    progress: 100,
  },
];

const seedInvoices: Invoice[] = [
  {
    id: "I-88",
    number: "INV-1043",
    customer: "Anand Traders",
    amount: "₹48,000",
    status: "Due",
    due: "20 Aug",
  },
  {
    id: "I-87",
    number: "INV-1042",
    customer: "Forge Works",
    amount: "₹1,12,000",
    status: "Paid",
    due: "08 Aug",
  },
  {
    id: "I-86",
    number: "INV-1041",
    customer: "Nova Academy",
    amount: "₹36,000",
    status: "Overdue",
    due: "02 Aug",
  },
  {
    id: "I-85",
    number: "INV-1040",
    customer: "MedCare Clinic",
    amount: "₹22,500",
    status: "Draft",
    due: "28 Aug",
  },
];

const nav: { id: ModuleId; label: string; icon: typeof DashboardIcon }[] = [
  { id: "dashboard", label: "Dashboard", icon: DashboardIcon },
  { id: "leads", label: "Leads", icon: FunnelIcon },
  { id: "customers", label: "Customers", icon: UsersIcon },
  { id: "projects", label: "Projects", icon: FolderIcon },
  { id: "invoices", label: "Invoices", icon: InvoiceIcon },
];

function statusClass(status: string) {
  const map: Record<string, string> = {
    New: "bg-white/10 text-white/70",
    Contacted: "bg-sky-500/15 text-sky-300",
    Qualified: "bg-violet/20 text-lilac",
    Proposal: "bg-amber-500/15 text-amber-300",
    Won: "bg-emerald-500/15 text-emerald-300",
    Lost: "bg-rose-500/15 text-rose-300",
    Planning: "bg-white/10 text-white/70",
    "In progress": "bg-violet/20 text-lilac",
    Review: "bg-amber-500/15 text-amber-300",
    Done: "bg-emerald-500/15 text-emerald-300",
    Draft: "bg-white/10 text-white/70",
    Due: "bg-amber-500/15 text-amber-300",
    Paid: "bg-emerald-500/15 text-emerald-300",
    Overdue: "bg-rose-500/15 text-rose-300",
    Healthy: "bg-emerald-500/15 text-emerald-300",
    "At risk": "bg-rose-500/15 text-rose-300",
  };
  return map[status] ?? "bg-white/10 text-white/70";
}

function Pill({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${className}`}>
      {children}
    </span>
  );
}

export function CrmDemo() {
  const [moduleId, setModuleId] = useState<ModuleId>("leads");
  const [query, setQuery] = useState("");
  const [leads, setLeads] = useState(seedLeads);
  const [customers, setCustomers] = useState(seedCustomers);
  const [projects] = useState(seedProjects);
  const [invoices] = useState(seedInvoices);
  const [selectedLead, setSelectedLead] = useState<string | null>("L-1047");
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const lead = leads.find((item) => item.id === selectedLead) ?? null;
  const customer = customers.find((item) => item.id === selectedCustomer) ?? null;
  const project = projects.find((item) => item.id === selectedProject) ?? null;
  const invoice = invoices.find((item) => item.id === selectedInvoice) ?? null;

  const filteredLeads = useMemo(() => {
    const q = query.toLowerCase();
    return leads.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q),
    );
  }, [leads, query]);

  const filteredCustomers = useMemo(() => {
    const q = query.toLowerCase();
    return customers.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q),
    );
  }, [customers, query]);

  const pipelineCounts = useMemo(() => {
    return PIPELINE.map((status) => ({
      status,
      count: leads.filter((item) => item.status === status).length,
    }));
  }, [leads]);

  function flash(message: string) {
    setToast(message);
  }

  function setLeadStatus(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    flash(`Lead ${id} moved to ${status}`);
  }

  function convertLead(item: Lead) {
    setLeadStatus(item.id, "Won");
    const existing = customers.find((row) => row.company === item.company);
    const nextId = existing?.id ?? `C-${220 + customers.length}`;
    if (!existing) {
      const next: Customer = {
        id: nextId,
        name: item.name,
        company: item.company,
        industry: "Services",
        owner: "Office",
        since: "Today",
        health: "New",
      };
      setCustomers((prev) => [next, ...prev]);
    }
    setModuleId("customers");
    setSelectedLead(null);
    setSelectedCustomer(nextId);
    flash(`${item.company} handed to office as a customer`);
  }

  function onCreateLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const value = String(data.get("value") || "").trim() || "₹1.00L";
    const source = String(data.get("source") || "Call");
    if (!name || !company) return;
    const id = `L-${1048 + leads.length}`;
    const next: Lead = {
      id,
      name,
      company,
      source,
      value: value.startsWith("₹") ? value : `₹${value}`,
      owner: "Sales",
      status: "New",
      phone: "+91 —",
      note: "Captured live in this demo.",
    };
    setLeads((prev) => [next, ...prev]);
    setSelectedLead(id);
    setCreating(false);
    setModuleId("leads");
    flash("New lead captured");
  }

  function openModule(id: ModuleId) {
    setModuleId(id);
    setCreating(false);
    if (id !== "leads") setSelectedLead(null);
    if (id !== "customers") setSelectedCustomer(null);
    if (id !== "projects") setSelectedProject(null);
    if (id !== "invoices") setSelectedInvoice(null);
  }

  const clock = now
    ? now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "Live";

  return (
    <div id="demo" className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#101018]">
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#0b0b10] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 rounded-lg border border-white/8 bg-black/30 px-3 py-1 text-center text-[11px] text-white/40">
          app.softsove.com/crm
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Realtime
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet text-[11px] font-extrabold text-white">
            <ChartIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-white">Softsove CRM</p>
            <p className="truncate text-[10px] text-white/40">Sales + office · one platform</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative hidden md:block">
            <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search leads, customers…"
              className="w-56 rounded-lg border border-white/10 bg-black/30 py-1.5 pl-8 pr-3 text-[12px] text-white outline-none placeholder:text-white/30 focus:border-lilac"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              openModule("leads");
              setCreating(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-violet px-3 py-1.5 text-[11px] font-semibold text-white"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">New lead</span>
          </button>
          <span className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/50 md:flex">
            <BellIcon className="h-4 w-4" />
          </span>
          <div className="text-right leading-tight">
            <p className="text-[11px] font-semibold text-white">Vatsal</p>
            <p className="font-mono text-[10px] text-lilac">{clock}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[168px_1fr]">
        <aside className="border-b border-white/8 p-2 lg:border-b-0 lg:border-r">
          <div className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((item) => {
              const active = moduleId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openModule(item.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left text-[12px] font-semibold transition ${
                    active ? "bg-violet text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-h-[420px] p-3 sm:p-4">
          {moduleId === "dashboard" && (
            <DashboardView
              leads={leads}
              customers={customers}
              projects={projects}
              invoices={invoices}
              pipelineCounts={pipelineCounts}
              onOpen={(id) => openModule(id)}
            />
          )}

          {moduleId === "leads" && (
            <div className={`grid gap-3 ${lead || creating ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <TableHead
                  title="Lead module"
                  hint="Click a row. Move the pipeline. Convert to customer."
                />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-[12px]">
                    <thead className="text-[10px] uppercase tracking-wider text-white/35">
                      <tr>
                        <th className="px-3 py-2 font-medium">Lead</th>
                        <th className="px-3 py-2 font-medium">Source</th>
                        <th className="px-3 py-2 font-medium">Value</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      {filteredLeads.map((item) => (
                        <tr
                          key={item.id}
                          onClick={() => {
                            setCreating(false);
                            setSelectedLead(item.id);
                          }}
                          className={`cursor-pointer transition hover:bg-white/5 ${
                            selectedLead === item.id ? "bg-violet/15" : ""
                          }`}
                        >
                          <td className="px-3 py-2.5">
                            <p className="font-semibold text-white">{item.name}</p>
                            <p className="text-[10px] text-white/40">{item.company}</p>
                          </td>
                          <td className="px-3 py-2.5 text-white/60">{item.source}</td>
                          <td className="px-3 py-2.5 font-semibold text-white">{item.value}</td>
                          <td className="px-3 py-2.5">
                            <Pill className={statusClass(item.status)}>{item.status}</Pill>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {creating ? (
                <CreateLeadForm onCancel={() => setCreating(false)} onSubmit={onCreateLead} />
              ) : lead ? (
                <LeadDetail
                  lead={lead}
                  onStatus={(status) => setLeadStatus(lead.id, status)}
                  onConvert={() => convertLead(lead)}
                  onClose={() => setSelectedLead(null)}
                />
              ) : null}
            </div>
          )}

          {moduleId === "customers" && (
            <div className={`grid gap-3 ${customer ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <TableHead
                  title="Customer module"
                  hint="Office team sees the same account sales just won."
                />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-[12px]">
                    <thead className="text-[10px] uppercase tracking-wider text-white/35">
                      <tr>
                        <th className="px-3 py-2 font-medium">Customer</th>
                        <th className="px-3 py-2 font-medium">Industry</th>
                        <th className="px-3 py-2 font-medium">Owner</th>
                        <th className="px-3 py-2 font-medium">Health</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      {filteredCustomers.map((item) => (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedCustomer(item.id)}
                          className={`cursor-pointer transition hover:bg-white/5 ${
                            selectedCustomer === item.id ? "bg-violet/15" : ""
                          }`}
                        >
                          <td className="px-3 py-2.5">
                            <p className="font-semibold text-white">{item.company}</p>
                            <p className="text-[10px] text-white/40">{item.name}</p>
                          </td>
                          <td className="px-3 py-2.5 text-white/60">{item.industry}</td>
                          <td className="px-3 py-2.5 text-white/60">{item.owner}</td>
                          <td className="px-3 py-2.5">
                            <Pill className={statusClass(item.health)}>{item.health}</Pill>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {customer && (
                <DetailCard
                  kicker={customer.id}
                  title={customer.company}
                  onClose={() => setSelectedCustomer(null)}
                >
                  <Meta label="Contact" value={customer.name} />
                  <Meta label="Industry" value={customer.industry} />
                  <Meta label="Owner" value={`${customer.owner} team`} />
                  <Meta label="Since" value={customer.since} />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Sales history, files, projects, and invoices sit on this one record — so office
                    never asks “who is this?” on WhatsApp.
                  </p>
                </DetailCard>
              )}
            </div>
          )}

          {moduleId === "projects" && (
            <div className={`grid gap-3 ${project ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <TableHead
                  title="Project module"
                  hint="Add only if your industry runs jobs, sites, or retainers."
                />
                <div className="space-y-2 p-3">
                  {projects.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedProject(item.id)}
                      className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                        selectedProject === item.id
                          ? "border-violet/40 bg-violet/15"
                          : "border-white/8 bg-white/[0.03] hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[13px] font-semibold text-white">{item.name}</p>
                          <p className="text-[10px] text-white/40">{item.customer}</p>
                        </div>
                        <Pill className={statusClass(item.status)}>{item.status}</Pill>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-lilac"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              {project && (
                <DetailCard
                  kicker={project.id}
                  title={project.name}
                  onClose={() => setSelectedProject(null)}
                >
                  <Meta label="Customer" value={project.customer} />
                  <Meta label="Owner" value={project.owner} />
                  <Meta label="Due" value={project.due} />
                  <Meta label="Progress" value={`${project.progress}%`} />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Optional for trading desks. Essential for agencies, plants, clinics, and
                    construction — office updates status, sales still sees it live.
                  </p>
                </DetailCard>
              )}
            </div>
          )}

          {moduleId === "invoices" && (
            <div className={`grid gap-3 ${invoice ? "xl:grid-cols-[1.35fr_0.85fr]" : ""}`}>
              <div className="overflow-hidden rounded-2xl border border-white/8">
                <TableHead
                  title="Invoice module"
                  hint="Raise, chase, and mark paid without a second spreadsheet."
                />
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-left text-[12px]">
                    <thead className="text-[10px] uppercase tracking-wider text-white/35">
                      <tr>
                        <th className="px-3 py-2 font-medium">Invoice</th>
                        <th className="px-3 py-2 font-medium">Customer</th>
                        <th className="px-3 py-2 font-medium">Amount</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                      {invoices.map((item) => (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedInvoice(item.id)}
                          className={`cursor-pointer transition hover:bg-white/5 ${
                            selectedInvoice === item.id ? "bg-violet/15" : ""
                          }`}
                        >
                          <td className="px-3 py-2.5">
                            <p className="font-semibold text-white">{item.number}</p>
                            <p className="text-[10px] text-white/40">Due {item.due}</p>
                          </td>
                          <td className="px-3 py-2.5 text-white/60">{item.customer}</td>
                          <td className="px-3 py-2.5 font-semibold text-white">{item.amount}</td>
                          <td className="px-3 py-2.5">
                            <Pill className={statusClass(item.status)}>{item.status}</Pill>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              {invoice && (
                <DetailCard
                  kicker={invoice.id}
                  title={invoice.number}
                  onClose={() => setSelectedInvoice(null)}
                >
                  <Meta label="Customer" value={invoice.customer} />
                  <Meta label="Amount" value={invoice.amount} />
                  <Meta label="Due" value={invoice.due} />
                  <Meta label="Status" value={invoice.status} />
                  <p className="mt-4 text-[12px] leading-5 text-white/55">
                    Optional until you bill from the CRM. When you do, office raises it from the
                    customer record — not from a parallel Excel file.
                  </p>
                </DetailCard>
              )}
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-black/80 px-4 py-2 text-[12px] font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

function TableHead({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/8 px-3 py-3">
      <div>
        <p className="text-[13px] font-bold text-white">{title}</p>
        <p className="text-[10px] text-white/40">{hint}</p>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/6 py-2 text-[12px]">
      <span className="text-white/40">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}

function DetailCard({
  kicker,
  title,
  onClose,
  children,
}: {
  kicker: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <aside className="rounded-2xl border border-white/8 bg-[#0b0b10] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-lilac">{kicker}</p>
          <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/10 p-1.5 text-white/50 hover:text-white"
          aria-label="Close panel"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </aside>
  );
}

function LeadDetail({
  lead,
  onStatus,
  onConvert,
  onClose,
}: {
  lead: Lead;
  onStatus: (status: LeadStatus) => void;
  onConvert: () => void;
  onClose: () => void;
}) {
  return (
    <DetailCard kicker={lead.id} title={lead.name} onClose={onClose}>
      <p className="mb-3 text-[12px] text-white/50">{lead.company}</p>
      <Meta label="Owner" value={lead.owner} />
      <Meta label="Value" value={lead.value} />
      <Meta label="Phone" value={lead.phone} />
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-white/35">
        Pipeline — click to move
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {PIPELINE.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => onStatus(status)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
              lead.status === status
                ? "bg-violet text-white"
                : "border border-white/10 text-white/55 hover:border-lilac/40 hover:text-white"
            }`}
          >
            {status}
          </button>
        ))}
      </div>
      <p className="mt-4 rounded-xl bg-white/5 p-3 text-[12px] leading-5 text-white/60">{lead.note}</p>
      <button
        type="button"
        onClick={onConvert}
        className="mt-4 w-full rounded-xl bg-white py-2.5 text-[12px] font-bold text-black transition hover:bg-lilac"
      >
        Convert to customer
      </button>
    </DetailCard>
  );
}

function CreateLeadForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <aside className="rounded-2xl border border-violet/30 bg-[#0b0b10] p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-lilac">Capture</p>
          <h3 className="mt-1 text-lg font-bold text-white">New lead</h3>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-white/10 p-1.5 text-white/50"
          aria-label="Close form"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <label className="block text-[11px] text-white/50">
          Name
          <input
            required
            name="name"
            className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white outline-none focus:border-lilac"
          />
        </label>
        <label className="block text-[11px] text-white/50">
          Company
          <input
            required
            name="company"
            className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white outline-none focus:border-lilac"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-[11px] text-white/50">
            Value
            <input
              name="value"
              placeholder="2.5L"
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white outline-none focus:border-lilac"
            />
          </label>
          <label className="block text-[11px] text-white/50">
            Source
            <select
              name="source"
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-[12px] text-white outline-none focus:border-lilac"
            >
              <option>Call</option>
              <option>Walk-in</option>
              <option>Website</option>
              <option>Referral</option>
            </select>
          </label>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-violet py-2.5 text-[12px] font-bold text-white"
        >
          Save lead
        </button>
      </form>
    </aside>
  );
}

function DashboardView({
  leads,
  customers,
  projects,
  invoices,
  pipelineCounts,
  onOpen,
}: {
  leads: Lead[];
  customers: Customer[];
  projects: Project[];
  invoices: Invoice[];
  pipelineCounts: { status: LeadStatus; count: number }[];
  onOpen: (id: ModuleId) => void;
}) {
  const openValue = "₹31.3L";
  const cards = [
    { label: "Open leads", value: String(leads.filter((l) => l.status !== "Won" && l.status !== "Lost").length), id: "leads" as const },
    { label: "Customers", value: String(customers.length), id: "customers" as const },
    { label: "Active projects", value: String(projects.filter((p) => p.status !== "Done").length), id: "projects" as const },
    { label: "Unpaid invoices", value: String(invoices.filter((i) => i.status !== "Paid").length), id: "invoices" as const },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onOpen(card.id)}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-left transition hover:border-violet/40"
          >
            <p className="text-[10px] uppercase tracking-wider text-white/40">{card.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-white">{card.value}</p>
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-white/8 p-4">
          <p className="text-[13px] font-bold text-white">Sales pipeline</p>
          <p className="text-[10px] text-white/40">Live value {openValue} · click a stage</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {pipelineCounts.map((col) => (
              <button
                key={col.status}
                type="button"
                onClick={() => onOpen("leads")}
                className="rounded-xl bg-white/[0.04] px-2 py-3 text-center hover:bg-violet/20"
              >
                <p className="text-lg font-extrabold text-white">{col.count}</p>
                <p className="mt-1 text-[9px] text-white/45">{col.status}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/8 p-4">
          <p className="text-[13px] font-bold text-white">Office queue</p>
          <ul className="mt-3 space-y-2 text-[12px] text-white/60">
            <li className="flex justify-between">
              <span>Onboard MedCare Clinic</span>
              <span className="text-lilac">Today</span>
            </li>
            <li className="flex justify-between">
              <span>Chase INV-1041</span>
              <span className="text-rose-300">Overdue</span>
            </li>
            <li className="flex justify-between">
              <span>Review warehouse rollout</span>
              <span className="text-amber-300">Review</span>
            </li>
            <li className="flex justify-between">
              <span>Send Nova Academy follow-up</span>
              <span className="text-white/40">Office</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
