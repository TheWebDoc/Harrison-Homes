import { MapPin } from "lucide-react";
import { Link } from "wouter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function ServiceArea() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="service-area"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 scroll-mt-20 bg-secondary transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Where We Work</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Proudly Serving Edmonton &amp; Area</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Based in Edmonton, Harrison Homes takes on residential and commercial projects across the city and surrounding communities. Active service areas include St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont, and beyond.
            </p>
            <ul className="grid grid-cols-2 gap-3 mb-10">
              {["Edmonton", "St. Albert", "Sherwood Park", "Spruce Grove", "Leduc", "Beaumont"].map((city) => (
                <li key={city} className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  {city}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-primary/90 transition-colors"
            >
              Request a Consultation
            </Link>
          </div>

          {/* Map */}
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xl shadow-black/10 bg-gray-100">
              {/* Oversized + offset to crop out Google's "View larger map" overlay */}
              <iframe
                title="Map of Edmonton and surrounding area"
                src="https://www.google.com/maps?q=Edmonton,+Alberta,+Canada&z=9&output=embed"
                className="absolute border-0"
                style={{ top: "-160px", left: "-8px", width: "calc(100% + 16px)", height: "calc(100% + 320px)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://share.google/7KopDWNDvRhJfyKqz"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full bg-white border border-primary text-primary px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" /> Find Us on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
