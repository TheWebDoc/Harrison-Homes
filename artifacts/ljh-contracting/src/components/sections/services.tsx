import kitchenImg from "@assets/481253251_643293044912033_7938471541932551375_n_1785191805137.jpg";
import bathroomImg from "@assets/481258892_643293241578680_3559318435721720665_n_1785191801147.jpg";
import featureWallImg from "@assets/482215428_643293381578666_1918443043872545425_n_1785191830736.jpg";
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";
import { ArrowRight } from "lucide-react";

export function Services() {
  const scrollToQuote = () => {
    document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const categories = [
    {
      title: "Home Building & Consultation",
      tagline: "From vision to keys in hand",
      description:
        "We partner with homeowners on large-scale custom home projects — from initial consultation and design input through to final finishes. Our experience across full builds means you get a contractor who understands every phase.",
      highlights: ["Custom home builds", "Design consultation", "Project management", "New construction finishing"],
      image: staircaseImg,
      wide: true,
    },
    {
      title: "Renovation Work",
      tagline: "Transform any space",
      description:
        "Full renovations, kitchens, bathrooms, basements, and feature walls. We handle the entire scope — demolition through to the final coat of paint — so you get a seamless result without juggling multiple trades.",
      highlights: ["Custom kitchens", "Bathroom renovations", "Basement developments", "Feature walls & carpentry"],
      image: kitchenImg,
      wide: false,
    },
    {
      title: "Residential & Commercial Repair",
      tagline: "Fix it right, the first time",
      description:
        "From drywall repairs and tile work to decks, flooring, and interior finishing for commercial spaces. We bring the same attention to detail to every job, no matter the size.",
      highlights: ["Drywall & painting", "Flooring installation", "Tile work", "Commercial interior finishing"],
      image: bathroomImg,
      wide: false,
    },
  ];

  return (
    <section id="services-section" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">What We Do</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Serving Edmonton and the surrounding area. We bring architectural visions to life with uncompromising quality — every cut, every joint, every finish executed with precision.
          </p>
        </div>

        {/* Featured — Home Building (wide) */}
        <div className="mb-12 group cursor-pointer" onClick={scrollToQuote}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
            <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
              <img
                src={categories[0].image}
                alt={categories[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
              <button
                onClick={scrollToQuote}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white group-hover:gap-4 transition-all"
              >
                Request a Consultation <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Renovation + Repair — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {categories.slice(1).map((cat) => (
            <div key={cat.title} className="group cursor-pointer flex flex-col" onClick={scrollToQuote}>
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
              <button
                onClick={scrollToQuote}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary group-hover:gap-4 transition-all"
              >
                Inquire Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-primary text-white p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-3xl font-serif mb-4">Ready to start your project in Edmonton?</h3>
            <p className="text-primary-foreground/80 text-lg">
              We manage extensive remodels from demolition to final polish. Let's discuss your vision.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a href="tel:5875550148" className="bg-white text-primary px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors">
              Call Now
            </a>
            <a href="sms:5875550148" className="border border-white text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors">
              Text Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
