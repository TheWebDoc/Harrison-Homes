import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Reviews } from "@/components/sections/reviews";
import { Services } from "@/components/sections/services";
import { Gallery } from "@/components/sections/gallery";
import { ServiceArea } from "@/components/sections/service-area";
import { MobileCTA } from "@/components/mobile-cta";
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
        <Reviews />
        <Services />
        <Gallery />
        <ServiceArea />
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
