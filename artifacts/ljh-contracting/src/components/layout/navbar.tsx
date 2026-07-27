import { Link } from "wouter";
import { Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImg from "@assets/311598600_178236344751041_6963493562844796996_n_1785191811608.jpg";

export function Navbar() {
  const scrollToQuote = () => {
    document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative h-12 overflow-hidden flex items-center">
            {/* The logo has a pale mint background and grey serif text. Let's crop it nicely. */}
            <img 
              src={logoImg} 
              alt="LJH Contracting" 
              className="h-16 object-cover object-center group-hover:opacity-90 transition-opacity mix-blend-multiply" 
            />
          </div>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 mr-4">
            <a href="tel:5875550148" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" />
              (587) 555-0148
            </a>
            <a href="sms:5875550148" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Text Us
            </a>
          </div>
          
          <Button onClick={scrollToQuote} className="font-semibold uppercase tracking-wider text-xs px-6">
            Request a Quote
          </Button>
        </div>
      </div>
    </header>
  );
}
