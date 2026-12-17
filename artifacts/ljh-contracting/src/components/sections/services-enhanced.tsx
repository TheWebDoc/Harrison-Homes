import { Link } from "wouter";
import kitchenImg from "@assets/481253251_643293044912033_7938471541932551375_n_1785191805137.jpg";
import artGalleryImg from "@assets/unnamed_(45)_1785526299119.webp";
import modernExteriorImg from "@assets/482301946_643291998245471_5860107437206902459_n_1786145595864.jpg";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: featuredRef, isVisible: featuredVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal();

  const categories = [
    {
      title: "Home Building & Consultation",
      tagline: "From vision to keys in hand",
      description:
        "Looking for custom home builders in Edmonton? Harrison Homes guides you from initial consultation and design input through to final finishes. Discuss your property, custom layout, budget, and design priorities with our team before confirming scope.",
      highlights: ["Custom home builds", "Design consultation", "Project management", "New construction finishing"],
      image: modernExteriorImg,
      imageAlt: "Backyard with a curved putting green, gravel border, and deck",
      href: "/services/home-building",
    },
    {
      title: "Renovation Work",
      tagline: "Transform any space",
      description:
        "Harrison Homes delivers full-home transformations and high-end renovations for kitchens, bathrooms, basements, and feature walls. Discuss layouts, cabinetry, tile, lighting, and finish priorities alongside your budget and existing home structure.",
      highlights: ["Custom kitchens", "Bathroom renovations", "Basement developments", "Feature walls & carpentry"],
      image: kitchenImg,
      imageAlt: "Light kitchen with island and pendant lighting",
      href: "/services/renovation-work",
    },
    {
      title: "Residential & Commercial Repair",
      tagline: "Fix it right, the first time",
      description:
        "From drywall repairs and tile work to decks, flooring, and commercial interior finishing, Harrison Homes applies the same attention to detail to every job. No project is too small.",
      highlights: ["Drywall & painting", "Flooring installation", "Tile work", "Commercial interior finishing"],
      image: artGalleryImg,
      imageAlt: "Gallery interior with framed art and display tables",
      href: "/services/repair",
    },
  ];

  return (
    <section id="services-section" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`max-w-3xl mx-auto text-center mb-20 transition-all duration-700 ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">What We Do</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Serving Edmonton and the surrounding area. Harrison Homes brings architectural visions to life with uncompromising quality. Every cut, every joint, and every finish is executed with precision.
          </p>
        </div>

        {/* Featured — Home Building (wide) */}
        <Link
          href={categories[0].href}
          ref={featuredRef as React.RefObject<HTMLAnchorElement>}
          className={`block mb-12 group cursor-pointer transition-all duration-700 ${
            featuredVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
            <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
              <img
                src={categories[0].image}
                alt={categories[0].imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
            </div>
            <div className="bg-slate-900 text-white p-10 lg:p-14 flex flex-col justify-center">
              <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">{categories[0].tagline}</span>
              <h3 className="text-3xl lg:text-4xl font-serif mb-4">{categories[0].title}</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">{categories[0].description}</p>
              <ul className="space-y-2 mb-8">
                {categories[0].highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-gray-400 text-sm">
                    <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white group-hover:gap-4 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>

        {/* Renovation + Repair — side by side */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          {categories.slice(1).map((cat, index) => (
            <Link
              key={cat.title}
              href={cat.href}
              className={`group cursor-pointer flex flex-col transition-all duration-700 ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: cardsVisible ? `${index * 150}ms` : "0ms" }}
            >
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-2">{cat.tagline}</span>
              <h3 className="text-2xl font-serif mb-3">{cat.title}</h3>
              <p className="text-muted-foreground mb-4 flex-grow leading-relaxed">{cat.description}</p>
              <ul className="space-y-1.5 mb-5">
                {cat.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary group-hover:gap-4 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={`bg-primary text-white p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 transition-all duration-700 ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="max-w-2xl">
            <h3 className="text-3xl font-serif mb-4">Ready to start your project?</h3>
            <p className="text-primary-foreground/80 text-lg">
              We manage extensive remodels from demolition to final polish. Let's discuss your vision.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <Link href="/contact" className="bg-white text-primary px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors">
              Request a Quote
            </Link>
            <a href="tel:7802635501" className="border border-white text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
