import { Phone, MessageSquare, PenTool } from "lucide-react";

export function MobileCTA() {
  const scrollToQuote = () => {
    document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] pb-safe">
      <div className="flex items-center justify-between">
        <a 
          href="tel:5875550148" 
          className="flex-1 flex flex-col items-center justify-center py-3 text-primary hover:bg-gray-50 transition-colors"
        >
          <Phone className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Call</span>
        </a>
        
        <div className="w-px h-10 bg-gray-200"></div>
        
        <a 
          href="sms:5875550148" 
          className="flex-1 flex flex-col items-center justify-center py-3 text-primary hover:bg-gray-50 transition-colors"
        >
          <MessageSquare className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Text</span>
        </a>
        
        <div className="w-px h-10 bg-gray-200"></div>
        
        <button 
          onClick={scrollToQuote}
          className="flex-1 flex flex-col items-center justify-center py-3 text-primary hover:bg-gray-50 transition-colors"
        >
          <PenTool className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Quote</span>
        </button>
      </div>
    </div>
  );
}
