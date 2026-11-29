import { Link, useLocation } from "wouter";
import { Phone, MessageSquare, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";

const SERVICE_LINKS = [
  { label: "Home Building & Consultation", href: "/services/home-building" },
  { label: "Renovation Work",              href: "/services/renovation-work" },
  { label: "Residential & Commercial Repair", href: "/services/repair" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [, navigate] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setServicesOpen(true);
  };

  const closeDropdown = () => {
    hoverTimeout.current = setTimeout(() => setServicesOpen(false), 120);
  };

  useEffect(() => () => { if (hoverTimeout.current) clearTimeout(hoverTimeout.current); }, []);

  const goToContact = () => {
    navigate("/contact");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center group">
          <img
            src={`${import.meta.env.BASE_URL}harrison-homes-header-logo.webp`}
            alt="Harrison Homes"
            width={328}
            height={240}
            className="h-20 w-auto object-contain group-hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Services dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdown}
          >
            <button
              className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-primary transition-colors tracking-wide"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setServicesOpen(false);
              }}
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 z-50">
                <div className="bg-white border border-gray-100 shadow-xl rounded-sm overflow-hidden">
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setServicesOpen(false)}
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-secondary hover:text-primary transition-colors border-b border-gray-50 last:border-0 leading-snug"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/projects" className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors tracking-wide">
            Portfolio
          </Link>
          <Link href="/blog" className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors tracking-wide">
            Blog
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors tracking-wide">
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:7802635501" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
            <Phone className="w-4 h-4" />
            (780) 263-5501
          </a>
          <a href="sms:7802635501" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Text Us
          </a>
          <Button onClick={goToContact} className="font-semibold uppercase tracking-wider text-xs px-6">
            Request a Quote
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-gray-600 hover:text-primary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-6 flex flex-col gap-1">
          {/* Services accordion */}
          <button
            onClick={() => setMobileServicesOpen((v) => !v)}
            className="flex items-center justify-between w-full text-base font-semibold text-gray-700 hover:text-primary transition-colors py-2"
          >
            Services
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
            />
          </button>
          {mobileServicesOpen && (
            <div className="pl-4 flex flex-col gap-1 mb-1">
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-sm text-gray-600 hover:text-primary transition-colors border-l-2 border-gray-100 pl-3 leading-snug"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/projects"
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-gray-700 hover:text-primary transition-colors py-2"
          >
            Portfolio
          </Link>
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-gray-700 hover:text-primary transition-colors py-2"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="text-base font-semibold text-gray-700 hover:text-primary transition-colors py-2"
          >
            Contact
          </Link>

          <div className="border-t border-gray-100 mt-3 pt-4 flex flex-col gap-3">
            <a href="tel:7802635501" className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" /> (780) 263-5501
            </a>
            <a href="sms:7802635501" className="flex items-center gap-2 text-gray-600">
              <MessageSquare className="w-4 h-4" /> Text Us
            </a>
            <Button onClick={goToContact} className="w-full mt-2 font-semibold uppercase tracking-wider text-xs">
              Request a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
