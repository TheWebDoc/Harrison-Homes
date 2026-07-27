import { Phone, MessageSquare, ArrowUp } from "lucide-react";
import logoImg from "@assets/311598600_178236344751041_6963493562844796996_n_1785191811608.jpg";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-white pt-20 pb-24 md:pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="bg-white inline-block p-2 mb-6">
              <img src={logoImg} alt="LJH Contracting" className="h-12 object-contain mix-blend-multiply" />
            </div>
            <p className="text-gray-400 max-w-md mb-8 text-lg">
              High-end residential renovations and contracting. Delivering unmatched craftsmanship and exceptional service.
            </p>
            <div className="flex gap-4">
              <a href="tel:5875550148" className="bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full">
                <Phone className="w-5 h-5 text-white" />
              </a>
              <a href="sms:5875550148" className="bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-full">
                <MessageSquare className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Full Renovations</li>
              <li>Custom Kitchens</li>
              <li>Bathrooms</li>
              <li>Feature Walls</li>
              <li>Staircases</li>
              <li>Basement Developments</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-serif mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:5875550148" className="hover:text-white transition-colors">(587) 555-0148</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 shrink-0" />
                <a href="sms:5875550148" className="hover:text-white transition-colors">Text Us anytime</a>
              </li>
            </ul>
            <button onClick={scrollToTop} className="mt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-gray-300 transition-colors">
              Back to Top <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} LJH Contracting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
