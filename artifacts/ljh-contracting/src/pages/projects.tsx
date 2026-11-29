import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { Link } from "wouter";
import { ArrowLeft, Phone } from "lucide-react";
import { Lightbox } from "@/components/ui/lightbox";
import { LocalProjectFaq } from "@/components/local-project-faq";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import project1 from "@assets/481351218_643291934912144_8182744500303059157_n_1785191846458.jpg";
import project2 from "@assets/481765512_643291904912147_1350621947386288924_n_1785191857394.jpg";
import project3 from "@assets/481334575_643292251578779_5615997798119929784_n_1785191874374.jpg";
import project4 from "@assets/481453888_643292254912112_2605663316749252239_n_1785191882616.jpg";
import project5 from "@assets/481249040_643291868245484_1348875653187746644_n_1785191891865.jpg";
import project7 from "@assets/unnamed_(40)_1785194000856.webp";
import galleryImg from "@assets/unnamed_(45)_1785526299119.webp";
import flagstonePatioImg from "@assets/unnamed_(46)_1785528669498.webp";
import closetImg from "@assets/unnamed_(48)_1785528712168.webp";
import greyWallImg from "@assets/unnamed_(49)_1785528753198.webp";
import fireplaceImg from "@assets/unnamed_(50)_1785528769121.webp";
import darkKitchenImg from "@assets/unnamed_(51)_1785528786143.webp";
import tealWallImg from "@assets/unnamed_(52)_1785528799658.webp";
import greenBathImg from "@assets/unnamed_(53)_1785528810309.webp";
import sageWallImg from "@assets/unnamed_(54)_1785528823484.webp";
import modernExteriorImg from "@assets/unnamed_(55)_1785528835040.webp";
import tealDiningWallImg from "@assets/unnamed_(56)_1785528849464.webp";
import marbleBathImg from "@assets/481675405_643294081578596_7957712439738192022_n_1785528888253.jpg";
import basementStairsImg from "@assets/481813886_643291891578815_1714535556688229622_n_1785528934715.jpg";
import whiteKitchenImg from "@assets/481190320_633813999193271_2834680770124126546_n_1785529002069.jpg";
import circlePaversImg from "@assets/487211938_9475839929159268_5681003516244817454_n_1785529031571.jpg";
import stoneSkirtingImg from "@assets/486608750_9475840115825916_7971440852432963930_n_1785529047409.jpg";
import deckPaversImg from "@assets/486613481_9475839939159267_8951736078955447871_n_1785529062746.jpg";
import kitchenImg from "@assets/481253251_643293044912033_7938471541932551375_n_1785191805137.jpg";
import bathroomImg from "@assets/481258892_643293241578680_3559318435721720665_n_1785191801147.jpg";
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";
import featureWallImg from "@assets/482215428_643293381578666_1918443043872545425_n_1785191830736.jpg";
import puttingGreenImg from "@assets/482301946_643291998245471_5860107437206902459_n_1786145595864.jpg";
import wrappedConstructionImg from "@assets/97233398043_1794440677484.jpg";
import pairedConstructionImg from "@assets/97233451043_1794440684982.jpg";

const ALL_IMAGES = [
  { src: wrappedConstructionImg, label: "Home construction in progress with exterior house wrap, windows, and scaffolding" },
  { src: pairedConstructionImg, label: "Two homes under construction with exposed sheathing and installed windows" },
  { src: staircaseImg, label: "Curved staircase with chandelier and metal railing" },
  { src: kitchenImg, label: "Light kitchen with island and pendant lighting" },
  { src: bathroomImg, label: "Bathroom vanity beside a glass-enclosed shower" },
  { src: featureWallImg, label: "Wood feature wall with vertical slats and greenery" },
  { src: project1, label: "Glass shower with patterned tile and built-in bench" },
  { src: project2, label: "Bright entryway with wood bench and white walls" },
  { src: project3, label: "Kitchen with an island and blue cabinetry" },
  { src: project4, label: "Bathroom vanity with under-cabinet accent lighting and round mirror" },
  { src: project5, label: "Finished basement room with carpet and accent lighting" },
  { src: project7, label: "Wood media feature wall in a living room" },
  { src: puttingGreenImg, label: "Curved backyard putting green with stone border and deck" },
  { src: modernExteriorImg, label: "Stone walkway and steps at a home's exterior" },
  { src: darkKitchenImg, label: "Kitchen with dark cabinets and tiled backsplash" },
  { src: whiteKitchenImg, label: "Kitchen with white cabinetry and dark counters" },
  { src: marbleBathImg, label: "Bathroom with a dark vanity, light veined tile, and glass shower" },
  { src: greenBathImg, label: "Bathroom with green vanity and arched mirror" },
  { src: closetImg, label: "Walk-in closet with a central storage island" },
  { src: fireplaceImg, label: "Contemporary fireplace in a white feature wall" },
  { src: greyWallImg, label: "Geometric wall panelling in a stairwell" },
  { src: tealWallImg, label: "Teal geometric feature wall beside a stairway" },
  { src: tealDiningWallImg, label: "Teal feature wall in a dining room" },
  { src: sageWallImg, label: "Sage green wall panelling in a living room" },
  { src: basementStairsImg, label: "Interior staircase with white railings" },
  { src: flagstonePatioImg, label: "Flagstone patio with garden border" },
  { src: circlePaversImg, label: "Outdoor pavers bordered by gravel" },
  { src: deckPaversImg, label: "Paved outdoor patio beside a deck" },
  { src: stoneSkirtingImg, label: "Stone cladding along a home's foundation" },
  { src: galleryImg, label: "Gallery interior with framed art and display tables" },
];

const PROJECT_CATEGORIES = [
  { slug: "all", label: "All work" },
  { slug: "construction", label: "Construction in progress" },
  { slug: "kitchens", label: "Kitchens" },
  { slug: "bathrooms", label: "Bathrooms" },
  { slug: "basements", label: "Basements" },
  { slug: "carpentry", label: "Carpentry & feature walls" },
  { slug: "exterior", label: "Exterior & decks" },
  { slug: "commercial", label: "Commercial interiors" },
] as const;

type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]["slug"];

function categoryForProject(label: string): Exclude<ProjectCategory, "all"> {
  if (/construction/i.test(label)) return "construction";
  if (/kitchen/i.test(label)) return "kitchens";
  if (/bath|shower/i.test(label)) return "bathrooms";
  if (/basement/i.test(label)) return "basements";
  if (/putting green|walkway|patio|pavers|deck|cladding/i.test(label)) return "exterior";
  if (/gallery interior/i.test(label)) return "commercial";
  return "carpentry";
}

function readInitialCategory(): ProjectCategory {
  const queryCategory = new URLSearchParams(window.location.search).get("category");
  return PROJECT_CATEGORIES.some(({ slug }) => slug === queryCategory)
    ? (queryCategory as ProjectCategory)
    : "all";
}

function GalleryGrid() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { ref, isVisible } = useScrollReveal();
  useEffect(() => {
    setActiveCategory(readInitialCategory());
  }, []);
  const filteredImages = ALL_IMAGES.filter(
    ({ label }) => activeCategory === "all" || categoryForProject(label) === activeCategory,
  );

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handlePrevious = () =>
    setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));

  const handleNext = () =>
    setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="flex flex-wrap gap-2 mb-6" aria-label="Filter portfolio by project type">
        {PROJECT_CATEGORIES.map(({ slug, label }) => (
          <button
            key={slug}
            type="button"
            aria-pressed={activeCategory === slug}
            onClick={() => setActiveCategory(slug)}
            className={`px-4 py-2 border text-sm transition-colors ${
              activeCategory === slug
                ? "bg-primary text-white border-primary"
                : "bg-white text-slate-700 border-gray-300 hover:border-primary"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mb-5">
        Looking for repair work?{" "}
        <Link href="/services/repair" className="font-semibold text-primary underline underline-offset-4">
          Explore repair services
        </Link>
        .
      </p>
      <p className="sr-only" aria-live="polite">
        Showing {filteredImages.length} portfolio projects
        {activeCategory === "all" ? "" : ` in ${PROJECT_CATEGORIES.find(({ slug }) => slug === activeCategory)?.label}`}.
      </p>
      {activeCategory === "all" && (
        <p className="text-sm text-muted-foreground mb-5">
          This gallery shows available project photographs. No before-and-after pairs or individual site locations are identified.
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1">
        {filteredImages.map(({ src, label }, i) => (
          <figure
            key={`${src}-${i}`}
            className={`group relative overflow-hidden aspect-square bg-gray-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: isVisible ? `${(i % 12) * 40}ms` : "0ms" }}
            onClick={() => openLightbox(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(i);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View ${label} full screen`}
          >
            <img
              src={src}
              alt={label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-xs leading-snug text-white">
              {label}
            </figcaption>
          </figure>
        ))}
      </div>

      {lightboxOpen && (
        <Lightbox
          images={filteredImages}
          currentIndex={currentIndex}
          onClose={() => setLightboxOpen(false)}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      <main className="py-20 container mx-auto px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Edmonton &amp; Area</p>
          <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-6">Edmonton Renovation Portfolio</h1>
          <p className="text-xl text-muted-foreground">
            Browse Harrison Homes project photographs for Edmonton-area renovation
            inspiration. Compare kitchens, bathrooms, basements, carpentry, feature
            walls, and exterior details, then discuss a similar scope with Harrison Homes.
          </p>
        </div>

        <GalleryGrid />
        <LocalProjectFaq topic="projects" />

        {/* CTA */}
        <div className="mt-20 bg-slate-900 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-serif mb-2">Ready to start your project?</h3>
            <p className="text-gray-400">Share your inspiration, project scope, budget priorities, and desired timing to discuss similar work — residential or commercial.</p>
          </div>
          <div className="flex gap-4 shrink-0">
            <Link href="/contact" className="bg-white text-slate-900 px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors">
              Request a Quote
            </Link>
            <a href="tel:7802635501" className="border border-white text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
