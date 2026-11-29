import { QuoteForm } from "@/components/quote-form";
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-stretch bg-secondary overflow-hidden">
      <div className="absolute inset-0 w-full h-full flex lg:hidden opacity-10" aria-hidden="true">
        <img src={staircaseImg} alt="" aria-hidden="true" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row relative z-10">
        {/* Left Side: Copy and Form */}
        <div className="w-full lg:w-5/12 py-16 lg:py-24 flex flex-col justify-center lg:pr-12 xl:pr-16">
          <div className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-5xl lg:text-6xl font-serif text-primary leading-[1.1] mb-6">
              Build, renovate, repair
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Harrison Homes provides custom home-building consultation, renovations,
              and repair services in Edmonton, backed by 8 years of experience.
              Discuss your property, layout, finishes, budget, and timeline with
              Harrison Homes before confirming the project scope.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Serving Edmonton, St. Albert, Sherwood Park, Spruce Grove, Leduc,
              and Beaumont.{" "}
              <a href="#service-area" className="underline underline-offset-4 hover:text-primary">
                Explore our service area
              </a>
            </p>
            <a
              href="#quote-section"
              className="mt-5 inline-block text-sm font-semibold text-primary underline underline-offset-4"
            >
              Request a renovation consultation
            </a>
          </div>

          {/* Quote Form */}
          <div id="quote-section" className="bg-white p-8 shadow-xl shadow-black/5 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-150">
            <h2 className="text-2xl font-serif mb-6">Request a Consultation</h2>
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
