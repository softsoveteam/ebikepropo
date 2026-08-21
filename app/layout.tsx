import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Dr.Prime SEO Growth Proposal | Softsove Private Limited",
  description:
    "Softsove SEO programme for Dr.Prime (mydrprime.com) — technical, on-page, off-page, monthly blogs, site restructure, Merchant Center. ₹25,000/month + GST. Min 6 months. 80% advance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
