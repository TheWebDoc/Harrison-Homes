import kitchenImg from "@assets/481253251_643293044912033_7938471541932551375_n_1785191805137.jpg";
import bathroomImg from "@assets/481258892_643293241578680_3559318435721720665_n_1785191801147.jpg";
import featureWallImg from "@assets/482215428_643293381578666_1918443043872545425_n_1785191830736.jpg";
import { ArrowRight } from "lucide-react";

export function Services() {
  const scrollToQuote = () => {
    document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      title: "Custom Kitchens",
      description: "Bespoke cabinetry, flawless islands, and modern layouts designed for culinary excellence and gathering.",
      image: kitchenImg,
    },
    {
      title: "High-End Bathrooms",
      description: "Spa-like retreats featuring custom tile work, modern fixtures, and seamless glass enclosures.",
      image: bathroomImg,
    },
    {
      title: "Feature Walls & Carpentry",
      description: "Architectural details, wood slat walls, and precision finish carpentry that elevate any space.",
      image: featureWallImg,
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Our Expertise</h2>
          <p className="text-lg text-muted-foreground">
            We bring architectural visions to life with uncompromising quality. Every cut, every joint, every finish is executed with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer flex flex-col">
              <div className="relative overflow-hidden mb-6 aspect-[4/5]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-serif mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 flex-grow">{service.description}</p>
              <button 
                onClick={scrollToQuote}
                className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary group-hover:gap-4 transition-all"
              >
                Inquire Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-primary text-white p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-3xl font-serif mb-4">Looking for a full home or basement renovation?</h3>
            <p className="text-primary-foreground/80 text-lg">
              We manage extensive remodels from demolition to final polish. Let's discuss your grand vision.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a href="tel:5875550148" className="bg-white text-primary px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors">
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
