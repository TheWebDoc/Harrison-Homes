import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { Link, useRoute } from "wouter";
import NotFound from "@/pages/not-found";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import bathroomImg from "@assets/481258892_643293241578680_3559318435721720665_n_1785191801147.jpg";
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";
import modernExteriorImg from "@assets/unnamed_(55)_1785528835040.webp";
import basementStairsImg from "@assets/481813886_643291891578815_1714535556688229622_n_1785528934715.jpg";
import stoneSkirtingImg from "@assets/486608750_9475840115825916_7971440852432963930_n_1785529047409.jpg";
import darkKitchenImg from "@assets/unnamed_(51)_1785528786143.webp";
import closetImg from "@assets/unnamed_(48)_1785528712168.webp";
import fireplaceImg from "@assets/unnamed_(50)_1785528769121.webp";
import marbleBathImg from "@assets/481675405_643294081578596_7957712439738192022_n_1785528888253.jpg";
import flagstonePatioImg from "@assets/unnamed_(46)_1785528669498.webp";
import circlePaversImg from "@assets/487211938_9475839929159268_5681003516244817454_n_1785529031571.jpg";
import deckPaversImg from "@assets/486613481_9475839939159267_8951736078955447871_n_1785529062746.jpg";

export const SERVICES = {
  "home-building": {
    title: "Home Building & Consultation",
    tagline: "From vision to keys in hand",
    intro:
      "We partner with homeowners on large-scale custom home projects — from initial consultation and design input through to final finishes. Our experience across full builds means you get a contractor who understands every phase.",
    body: "Building a home is one of the biggest investments you'll ever make. We guide you through the entire journey: planning, budgeting, material selection, and construction management. With LJH, you get one accountable partner from the first sketch to move-in day.",
    highlights: [
      "Custom home builds",
      "Design consultation",
      "Project management",
      "New construction finishing",
      "Budgeting & material selection",
      "Builder coordination",
    ],
    hero: modernExteriorImg,
    gallery: [staircaseImg, basementStairsImg, stoneSkirtingImg],
  },
  "renovation-work": {
    title: "Renovation Work",
    tagline: "Transform any space",
    intro:
      "Full renovations, kitchens, bathrooms, basements, and feature walls. We handle the entire scope — demolition through to the final coat of paint — so you get a seamless result without juggling multiple trades.",
    body: "Whether it's a dated kitchen, an unfinished basement, or a whole-home transformation, we manage every trade and every detail. Our renovations are planned around your life — clear timelines, tidy job sites, and a finish quality that speaks for itself.",
    highlights: [
      "Custom kitchens",
      "Bathroom renovations",
      "Basement developments",
      "Feature walls & carpentry",
      "Full home transformations",
      "Staircases & railings",
    ],
    hero: darkKitchenImg,
    gallery: [closetImg, fireplaceImg, marbleBathImg],
  },
  "repair": {
    title: "Residential & Commercial Repair",
    tagline: "Fix it right, the first time",
    intro:
      "From drywall repairs and tile work to decks, flooring, and interior finishing for commercial spaces. We bring the same attention to detail to every job, no matter the size.",
    body: "Small jobs deserve professional results too. We handle repairs and finishing work for homeowners, business owners, and property managers across Edmonton — done right, on schedule, with no callbacks needed.",
    highlights: [
      "Drywall & painting",
      "Flooring installation",
      "Tile work",
      "Commercial interior finishing",
      "Deck repairs",
      "Property manager services",
    ],
    hero: flagstonePatioImg,
    gallery: [circlePaversImg, deckPaversImg, bathroomImg],
  },
} as const;

export type ServiceSlug = keyof typeof SERVICES;

export default function Service() {
  const [, params] = useRoute("/services/:slug");
  const service = params && SERVICES[params.slug as ServiceSlug];

  if (!service) return <NotFound />;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative bg-secondary overflow-hidden">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
            <div className="py-20 lg:py-28 lg:pr-16 flex flex-col justify-center">
              <a
                href={`${import.meta.env.BASE_URL}#services-section`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" /> All Services
              </a>
              <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">{service.tagline}</span>
              <h1 className="text-4xl lg:text-6xl font-serif text-primary mb-6 leading-[1.1]">{service.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{service.intro}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:7802635501"
                  className="border border-primary text-primary px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-primary/5 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </div>
            </div>
            <div className="relative min-h-[300px] lg:min-h-0">
              <img src={service.hero} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* Body + highlights */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl">
            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">How we work</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{service.body}</p>
            </div>
            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">What's included</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="pb-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-serif text-primary mb-8">Recent work</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.gallery.map((src, i) => (
                <div key={i} className="aspect-square overflow-hidden bg-gray-100 group">
                  <img src={src} alt={`${service.title} project`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              ))}
            </div>
            <div className="mt-8 text-right">
              <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:gap-4 transition-all">
                View All Projects <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-white">
          <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-serif mb-3">Ready to get started?</h3>
              <p className="text-primary-foreground/80 text-lg">Tell us about your project and we'll be in touch with a consultation.</p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 bg-white text-primary px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
