import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Reviews } from "@/components/sections/reviews-enhanced";
import { Services } from "@/components/sections/services-enhanced";
import { ServiceArea } from "@/components/sections/service-area-enhanced";
import { MobileCTA } from "@/components/mobile-cta";
import { StatsStrip } from "@/components/stats-strip";
import { HowWeWork } from "@/components/how-we-work";
import { ProjectStories } from "@/components/project-stories";
import { HomeownersFaq } from "@/components/homeowners-faq";
import { LocalPlanningContext } from "@/components/local-project-faq";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      
      <main>
        <Hero />
        <StatsStrip />
        <Reviews />
        <Services />
        <ServiceArea />
        <ProjectStories />
        <HowWeWork />
        <LocalPlanningContext />
        <HomeownersFaq />
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
