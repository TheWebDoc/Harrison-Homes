import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { QuoteForm } from "@/components/quote-form";
import { LocalProjectFaq } from "@/components/local-project-faq";
import { Link } from "wouter";
import { ArrowLeft, Phone, MessageSquare, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />

      <main className="py-20 container mx-auto px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl">
          {/* Left: Info */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Get In Touch</p>
            <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-6">Contact Harrison Homes in Edmonton</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Contact Harrison Homes in Edmonton to discuss a custom-home consultation,
              renovation, or repair. Share your property details, inspiration, budget
              range, and desired timing so Harrison Homes can discuss fit and next steps.
            </p>

            <ul className="space-y-6 mb-10">
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Call Us</p>
                  <a href="tel:7802635501" className="text-lg font-medium hover:text-primary transition-colors">(780) 263-5501</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Text Us</p>
                  <a href="sms:7802635501" className="text-lg font-medium hover:text-primary transition-colors">(780) 263-5501</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Service Area</p>
                  <p className="text-lg font-medium">Edmonton, AB &amp; Surrounding Area</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Response Time</p>
                  <p className="text-lg font-medium">We typically reply within one business day</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: Form */}
          <div id="consultation-form" className="bg-white p-8 lg:p-10 shadow-xl shadow-black/5 border border-gray-100 h-fit scroll-mt-28">
            <h2 className="text-2xl font-serif mb-6">Request a Consultation</h2>
            <QuoteForm />
          </div>
        </div>
        <LocalProjectFaq topic="contact" />
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
