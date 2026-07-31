import { Link, useLocation } from "wouter";
import { Phone, MessageSquare, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logoImg from "@assets/311598600_178236344751041_6963493562844796996_n_1785191811608.jpg";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  const scrollToQuote = () => {
    if (location !== "/") {
      window.location.href = "/#quote-section";
      return;
    }
    document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const handleServicesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location === "/") {
      e.preventDefault();
      document.getElementById("services-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative h-12 overflow-hidden flex items-center">
            <img
              src={logoImg}
              alt="LJH Contracting"
              className="h-16 object-cover object-center group-hover:opacity-90 transition-opacity mix-blend-multiply"
            />
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={link.href === "/#services" ? handleServicesClick : undefined}
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:5875550148" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
            <Phone className="w-4 h-4" />
            (587) 555-0148
          </a>
          <a href="sms:5875550148" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Text Us
          </a>
          <Button onClick={scrollToQuote} className="font-semibold uppercase tracking-wider text-xs px-6">
            Request a Quote
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-primary transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href === "/#services") handleServicesClick(e);
                setOpen(false);
              }}
              className="text-base font-semibold text-gray-700 hover:text-primary transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
            <a href="tel:5875550148" className="flex items-center gap-2 text-gray-600">
              <Phone className="w-4 h-4" /> (587) 555-0148
            </a>
            <a href="sms:5875550148" className="flex items-center gap-2 text-gray-600">
              <MessageSquare className="w-4 h-4" /> Text Us
            </a>
            <Button onClick={scrollToQuote} className="w-full mt-2 font-semibold uppercase tracking-wider text-xs">
              Request a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
