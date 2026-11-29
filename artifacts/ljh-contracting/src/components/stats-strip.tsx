import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { Star, Briefcase, MapPin } from "lucide-react";

export function StatsStrip() {
  const { ref, isVisible } = useScrollReveal();
  
  const reviewsCount = useCountUp(isVisible ? 15 : 0, 2000);
  const projectsCount = useCountUp(isVisible ? 100 : 0, 2500);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-16 bg-primary text-white"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Reviews */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            </div>
            <div className="text-5xl font-serif mb-2">
              {reviewsCount}+
            </div>
            <p className="text-white/80 text-sm uppercase tracking-widest">Five-Star Google Reviews</p>
          </div>

          {/* Projects */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-3">
              <Briefcase className="w-8 h-8" />
            </div>
            <div className="text-5xl font-serif mb-2">
              {projectsCount}+
            </div>
            <p className="text-white/80 text-sm uppercase tracking-widest">Projects Completed</p>
          </div>

          {/* Service Area */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-3">
              <MapPin className="w-8 h-8" />
            </div>
            <div className="text-5xl font-serif mb-2">
              YEG
            </div>
            <p className="text-white/80 text-sm uppercase tracking-widest">Edmonton & Area Served</p>
          </div>
        </div>
      </div>
    </section>
  );
}
