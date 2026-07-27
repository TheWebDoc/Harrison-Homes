import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Reviews } from "@/components/sections/reviews";
import { Services } from "@/components/sections/services";
import { Gallery } from "@/components/sections/gallery";
import { MobileCTA } from "@/components/mobile-cta";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      
      <main>
        <Hero />
        <Reviews />
        <Services />
        <Gallery />
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
