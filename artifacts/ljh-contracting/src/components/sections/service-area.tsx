import { MapPin } from "lucide-react";
import { Link } from "wouter";

export function ServiceArea() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Where We Work</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">Proudly Serving Edmonton &amp; Area</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Based in Edmonton, we take on residential and commercial projects across the city and surrounding communities — St. Albert, Sherwood Park, Spruce Grove, Leduc, Beaumont, and beyond.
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
              Request a Quote
            </Link>
          </div>

          {/* Map */}
          <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xl shadow-black/10 bg-gray-100">
            <iframe
              title="Map of Edmonton and surrounding area"
              src="https://www.google.com/maps?q=Edmonton,+Alberta,+Canada&z=9&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
