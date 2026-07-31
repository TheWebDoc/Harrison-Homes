import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { Link } from "wouter";
import { ArrowLeft, Phone } from "lucide-react";
import project1 from "@assets/481351218_643291934912144_8182744500303059157_n_1785191846458.jpg";
import project2 from "@assets/481765512_643291904912147_1350621947386288924_n_1785191857394.jpg";
import project3 from "@assets/481334575_643292251578779_5615997798119929784_n_1785191874374.jpg";
import project4 from "@assets/481453888_643292254912112_2605663316749252239_n_1785191882616.jpg";
import project5 from "@assets/481249040_643291868245484_1348875653187746644_n_1785191891865.jpg";
import project6 from "@assets/482301946_643291998245471_5860107437206902459_n_1785191900611.jpg";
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

const RESIDENTIAL = [
  { src: staircaseImg, label: "Custom Staircase — Edmonton" },
  { src: kitchenImg, label: "Kitchen Renovation — Edmonton" },
  { src: bathroomImg, label: "Bathroom Renovation — Edmonton" },
  { src: featureWallImg, label: "Backlit Feature Wall" },
  { src: project1, label: "Residential Project" },
  { src: project2, label: "Residential Project" },
  { src: project3, label: "Residential Project" },
  { src: project4, label: "Residential Project" },
  { src: project5, label: "Residential Project" },
  { src: project6, label: "Residential Project" },
  { src: project7, label: "Feature Wall & Interior" },
  { src: modernExteriorImg, label: "Modern Home Exterior — Flagstone & Steps" },
  { src: darkKitchenImg, label: "Kitchen Renovation" },
  { src: whiteKitchenImg, label: "White Kitchen Renovation" },
  { src: marbleBathImg, label: "Marble Bathroom Renovation" },
  { src: greenBathImg, label: "Bathroom Renovation" },
  { src: closetImg, label: "Custom Walk-In Closet" },
  { src: fireplaceImg, label: "Fireplace Feature Wall" },
  { src: greyWallImg, label: "Geometric Feature Wall" },
  { src: tealWallImg, label: "Teal Feature Wall" },
  { src: tealDiningWallImg, label: "Dining Room Feature Wall" },
  { src: sageWallImg, label: "Paneled Feature Wall" },
  { src: basementStairsImg, label: "Basement Development" },
  { src: flagstonePatioImg, label: "Flagstone Patio" },
  { src: circlePaversImg, label: "Paver Patio" },
  { src: deckPaversImg, label: "Paver Patio & Deck Steps" },
  { src: stoneSkirtingImg, label: "Exterior Stone Work" },
];

const COMMERCIAL = [
  { src: galleryImg, label: "Commercial Interior — Gallery & Retail Finishing" },
];

function PhotoGrid({ items }: { items: { src: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {items.map((item, i) => (
        <div key={i} className="group relative overflow-hidden aspect-square bg-gray-100">
          <img
            src={item.src}
            alt={item.label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-400 flex items-end">
            <p className="translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-white text-sm font-medium px-4 py-3 w-full bg-gradient-to-t from-black/60 to-transparent">
              {item.label}
            </p>
          </div>
        </div>
      ))}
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
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Edmonton &amp; Area</p>
          <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-6">Our Projects</h1>
          <p className="text-xl text-muted-foreground">
            A showcase of our residential and commercial work across Edmonton. Every project is delivered with the same standard: precise, polished, and built to last.
          </p>
        </div>

        {/* Residential */}
        <section className="mb-20">
          <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl font-serif">Residential</h2>
              <p className="text-muted-foreground mt-1">Kitchens, bathrooms, staircases, feature walls &amp; full renovations</p>
            </div>
          </div>
          <PhotoGrid items={RESIDENTIAL} />
        </section>

        {/* Commercial */}
        <section className="mb-20">
          <div className="flex items-end justify-between mb-8 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl font-serif">Commercial</h2>
              <p className="text-muted-foreground mt-1">Interior finishing, renovations &amp; commercial build-outs</p>
            </div>
          </div>
          <PhotoGrid items={COMMERCIAL} />
          <div className="mt-8 bg-slate-900 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-serif mb-2">Have a commercial project in mind?</h3>
              <p className="text-gray-400">We work with business owners and property managers across Edmonton. Get in touch to discuss your space.</p>
            </div>
            <a
              href="tel:7802635501"
              className="shrink-0 bg-white text-slate-900 px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
