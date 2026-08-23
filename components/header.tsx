"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BriefcaseIcon,
  CloseIcon,
  FacebookIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  XIcon,
} from "./icons";

const links = [
  { href: "#problem", label: "Problem" },
  { href: "#solution", label: "Solution" },
  { href: "#modules", label: "Features" },
  { href: "#demo", label: "Live screen" },
  { href: "#timeline", label: "Timeline" },
  { href: "#investment", label: "Investment" },
  { href: "#why-us", label: "Why Us" },
];

export function TopBar() {
  return (
    <div className="hidden border-b border-white/8 bg-black text-[12px] text-white/70 md:block">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-5 lg:px-8">
        <div className="flex items-center gap-5">
          <a href="tel:+919978404123" className="inline-flex items-center gap-1.5 hover:text-white">
            <PhoneIcon className="h-3.5 w-3.5" />
            +91 9978404123
          </a>
          <a href="mailto:care@softsove.com" className="inline-flex items-center gap-1.5 hover:text-white">
            <MailIcon className="h-3.5 w-3.5" />
            care@softsove.com
          </a>
          <a
            href="https://softsove.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-lilac hover:text-white"
          >
            <BriefcaseIcon className="h-3.5 w-3.5" />
            We&apos;re Hiring
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://www.facebook.com/" aria-label="Facebook" className="hover:text-white">
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
          <a href="https://x.com/" aria-label="X" className="hover:text-white">
            <XIcon className="h-3.5 w-3.5" />
          </a>
          <a href="https://www.linkedin.com/" aria-label="LinkedIn" className="hover:text-white">
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#050505]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt="SOFTSOVE"
            width={196}
            height={48}
            className="h-10 w-auto"
            priority
          />
        </a>

        <nav className="hidden items-center gap-7 text-[14px] font-medium text-white/80 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="text-right leading-tight">
            <p className="text-[12px] text-white/50">Need help?</p>
            <a href="tel:+919978404123" className="text-[13px] font-semibold text-white">
              +91 9978404123
            </a>
          </div>
          <a
            href="tel:+919978404123"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-violet text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]"
            aria-label="Call Softsove"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/8 bg-[#0b0b0f] px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-white/80">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#connect" onClick={() => setOpen(false)} className="text-lilac">
              Let&apos;s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
