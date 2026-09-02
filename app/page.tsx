import { Architecture } from "@/components/architecture";
import { Contact } from "@/components/contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Navbar, TopBar } from "@/components/header";
import { Hero } from "@/components/hero";
import { Innovation } from "@/components/innovation";
import { Investment } from "@/components/investment";
import { Journeys } from "@/components/journeys";
import { Platform } from "@/components/platform";
import { Problem } from "@/components/problem";
import { Ticker } from "@/components/ticker";
import { Timeline } from "@/components/timeline";
import { TrustStrip } from "@/components/trust";
import { WhySoftsove } from "@/components/why";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <div className="min-h-full bg-background">
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <TrustStrip />
        <Problem />
        <Innovation />
        <Work />
        <Platform />
        <Features />
        <Architecture />
        <Journeys />
        <Timeline />
        <Investment />
        <WhySoftsove />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
