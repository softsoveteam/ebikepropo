import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Hostel Digital Smart Screen | Softsove Private Limited",
  description:
    "Wall-mounted hostel tablet with NFC school ID tap, classroom parent contacts, 10/20 minute auto-disconnect, no dial pad, and four-finger fire alarm. Estimated ₹1.10–1.50L + GST.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
