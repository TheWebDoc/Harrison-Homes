import { Phone, MessageSquare, ArrowUp, MapPin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white pt-20 pb-24 md:pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="inline-block bg-white p-3 mb-6">
              <img
                src={`${import.meta.env.BASE_URL}harrison-homes-header-logo.webp`}
                alt="Harrison Homes"
                width={328}
                height={240}
                className="h-28 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-400 max-w-md mb-4 text-lg">
              Harrison Homes provides custom home-building consultation and
              renovations in Edmonton, Alberta. With 8 years of experience, the
              company serves residential and commercial clients across Edmonton
              and surrounding communities.
            </p>
            <p className="flex items-center gap-2 text-gray-500 text-sm mb-8">
              <MapPin className="w-4 h-4 shrink-0" />
              Serving Edmonton &amp; Surrounding Area
            </p>
            <address className="not-italic text-gray-400 text-sm mb-6">
              Harrison Homes · Edmonton, Alberta, Canada<br />
              <a href="tel:7802635501" className="underline underline-offset-4 hover:text-white">(780) 263-5501</a>
            </address>
            <div className="flex gap-4">
              <a href="tel:7802635501" aria-label="Call Harrison Homes" className="bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full">
                <Phone className="w-5 h-5 text-white" />
              </a>
              <a href="sms:7802635501" aria-label="Text Harrison Homes" className="bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full">
                <MessageSquare className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif mb-6">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/services/home-building" className="hover:text-white transition-colors">
                  Home Building &amp; Consultation
                </Link>
              </li>
              <li>
                <Link href="/services/renovation-work" className="hover:text-white transition-colors">
                  Renovation Work
                </Link>
              </li>
              <li>
                <Link href="/services/repair" className="hover:text-white transition-colors">
                  Residential &amp; Commercial Repair
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:7802635501" className="hover:text-white transition-colors">(780) 263-5501</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <a href="sms:7802635501" className="hover:text-white transition-colors">Text Us anytime</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Edmonton, AB &amp; Surrounding Area</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-4">
              <Link href="/projects" className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">
                View Portfolio
              </Link>
              <Link href="/blog" className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
              <button onClick={scrollToTop} className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-gray-300 transition-colors">
                Back to Top <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 gap-2">
          <p>&copy; {new Date().getFullYear()} Harrison Homes. All rights reserved.</p>
          <p>Edmonton, AB — Residential &amp; Commercial Contracting</p>
        </div>
      </div>
    </footer>
  );
}
