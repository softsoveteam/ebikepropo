import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DermaGenesis Digital Growth | Softsove Private Limited",
  description:
    "Softsove digital growth proposal for Dr. Kuldip Lakhara / DermaGenesis, Vadodara — SMM + SEO + business management at ₹25,000/month + GST. Same stack behind JIGYA.M, Mitesh Patel MP and TrendyBay NZ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
