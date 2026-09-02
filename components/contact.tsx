"use client";

import { FormEvent, useState } from "react";
import { MailIcon, PhoneIcon } from "./icons";
import { Reveal, Section, SectionLabel } from "./ui";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const message = String(data.get("message") || "");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
    );
    window.location.href = `mailto:care@softsove.com?subject=${encodeURIComponent(
      "DermaGenesis Digital Growth Proposal — Let's Connect",
    )}&body=${body}`;
    setSent(true);
  }

  return (
    <Section id="connect">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <SectionLabel>Let&apos;s connect</SectionLabel>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Put DermaGenesis on top in Vadodara.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-white/60">
            Ready to start social, SEO and Google Business growth for Dr. Kuldip Lakhara&apos;s
            clinic? Share Google listing access and we will lock Month 1.
          </p>
          <div className="mt-8 space-y-3 text-sm text-white/70">
            <a href="mailto:care@softsove.com" className="flex items-center gap-2 hover:text-white">
              <MailIcon className="h-4 w-4 text-lilac" />
              care@softsove.com
            </a>
            <a href="tel:+919978404123" className="flex items-center gap-2 hover:text-white">
              <PhoneIcon className="h-4 w-4 text-lilac" />
              +91 9978404123 · +91 9978971630
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            className="rounded-[28px] border border-white/8 bg-[#0b0b0f] p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-white/60">
                Full name
                <input
                  required
                  name="name"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-lilac"
                />
              </label>
              <label className="block text-sm text-white/60">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-lilac"
                />
              </label>
              <label className="block text-sm text-white/60 sm:col-span-2">
                Phone
                <input
                  name="phone"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-lilac"
                />
              </label>
              <label className="block text-sm text-white/60 sm:col-span-2">
                Message
                <textarea
                  required
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-lilac"
                  defaultValue="I would like to proceed with the DermaGenesis digital growth programme for Dr. Kuldip Lakhara."
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 w-full rounded-2xl bg-white py-3.5 text-sm font-bold text-black transition hover:bg-lilac"
            >
              {sent ? "Opening email…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
