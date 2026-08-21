import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/8 px-5 pb-10 pt-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div>
          <Image src="/logo.png" alt="SOFTSOVE" width={180} height={44} className="h-9 w-auto" />
          <p className="mt-4 max-w-md text-sm leading-6 text-white/50">
            Softsove Private Limited — SEO growth proposal for Dr.Prime (mydrprime.com). Technical,
            on-page, content, off-page and AI search. Confidential — prepared for client review.
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-[12px] text-white/35 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Softsove Private Limited. All rights reserved.</p>
          <p>Prepared for Dr.Prime · August 2026 · Version 1.0</p>
        </div>
      </div>
    </footer>
  );
}
