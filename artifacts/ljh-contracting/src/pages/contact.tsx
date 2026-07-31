import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { QuoteForm } from "@/components/quote-form";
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
            <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Tell us about your project and we'll get back to you with a consultation. Prefer to talk? Call or text us anytime.
            </p>

            <ul className="space-y-6 mb-10">
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Call Us</p>
                  <a href="tel:5875550148" className="text-lg font-medium hover:text-primary transition-colors">(587) 555-0148</a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-0.5">Text Us</p>
                  <a href="sms:5875550148" className="text-lg font-medium hover:text-primary transition-colors">(587) 555-0148</a>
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
          <div className="bg-white p-8 lg:p-10 shadow-xl shadow-black/5 border border-gray-100 h-fit">
            <h2 className="text-2xl font-serif mb-6">Request a Consultation</h2>
            <QuoteForm />
          </div>
        </div>
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
