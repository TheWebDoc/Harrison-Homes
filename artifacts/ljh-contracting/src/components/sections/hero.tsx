import { QuoteForm } from "@/components/quote-form";
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-stretch bg-secondary overflow-hidden">
      <div className="absolute inset-0 w-full h-full flex lg:hidden opacity-10">
        <img src={staircaseImg} alt="Staircase" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row relative z-10">
        {/* Left Side: Copy and Form */}
        <div className="w-full lg:w-5/12 py-16 lg:py-24 flex flex-col justify-center lg:pr-12 xl:pr-16">
          <div className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <span className="inline-block py-1 px-3 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Premium Contracting
            </span>
            <h1 className="text-5xl lg:text-6xl font-serif text-primary leading-[1.1] mb-6">
              Confident Craftsmanship. Flawless Finish.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We specialize in high-end residential renovations. From custom kitchens to complete home transformations, our work speaks for itself.
            </p>
          </div>

          {/* Quote Form */}
          <div id="quote-section" className="bg-white p-8 shadow-xl shadow-black/5 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-150">
            <h3 className="text-2xl font-serif mb-6">Request a Consultation</h3>
            <QuoteForm />
          </div>
        </div>

        {/* Right Side: Grand Image */}
        <div className="hidden lg:block lg:w-7/12 absolute right-0 top-0 h-full">
          <img
            src={staircaseImg}
            alt="Grand curved staircase with chandelier"
            className="w-full h-full object-cover object-center animate-in fade-in duration-1000 delay-300"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-transparent to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
