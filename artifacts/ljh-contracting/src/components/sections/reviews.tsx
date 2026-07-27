import { useRef, useEffect } from "react";

const REVIEWS = [
  {
    name: "Clay Aboughoche",
    rating: 5,
    text: "Liam did a massive feature wall for me in my living room and did an excellent job. The wall is 18 feet tall and 15 feet across, not a small job. I gave Liam the general vibe I was going for, and he took it from there. He designed the wainscotting based on examples I had shared, and helped me narrow down the colour I wanted. Would highly recommend.",
  },
  {
    name: "Matthew Cheung",
    rating: 5,
    text: "I had two bathroom showers tiled and renovated and am very happy with the final results! Liam was fantastic to work with — he was very flexible throughout the process and always had fantastic ideas to contribute and suggest. Would highly recommend — thank you again for your hard work.",
  },
  {
    name: "Ayako Ohtake",
    rating: 5,
    text: "I hired Liam to help with my home renovation and it was one of the best decisions I made. He's a pleasure to have around, a hard worker, asks good questions and is so professional. He showed great leadership and his attention to detail is excellent. I highly recommend him.",
  },
  {
    name: "Piyush Sethi",
    rating: 5,
    text: "Liam was great. He was professional, on time and built this ascent wall. I will use his services again.",
  },
  {
    name: "Theresa Truong",
    rating: 5,
    text: "I hired Liam with LJH Contracting as he was able to articulate my vision, and selected quality materials that fit my budget. In planning the renovations, he was professional and knowledgeable. He maintained good line of communications along the way. I highly recommend Liam for your small to large scale renovations.",
  },
  {
    name: "Errol Guda",
    rating: 5,
    text: "I contacted LJH Contracting for a quote on a Feature Wall and got a response almost immediately. Liam was very accommodating, professional and easy to communicate with. The final outcome was amazing! Liam was able to bring my vision to life and his attention to detail was on point. I highly recommend LJH Contracting!",
  },
  {
    name: "Kelsi Bell",
    rating: 5,
    text: "Liam and his company built our secondary deck for us. Not only was it exactly what we wanted, he added extra style and shape that we otherwise never would have thought of. It looks fantastic, and it's high quality. He even re-landscaped the area around it afterward to look finished and polished. Exceeding our expectations for sure.",
  },
  {
    name: "Jasmine Naqvi",
    rating: 5,
    text: "Liam came over promptly when I needed some work done on a holiday. He offers fair prices, and offers great work, with a high attention to detail.",
  },
  {
    name: "Choukrani Hassan",
    rating: 5,
    text: "Liam is very professional in renovation construction — always provides great work and results for his customers with fair price. Highly recommend.",
  },
  {
    name: "Raveen Athulathmudali",
    rating: 5,
    text: "A professional home renovation business that emphasizes on bringing homes to life, they do everything from interior to exterior renovations. They did a great job on our project. I was very satisfied with the amount of knowledge they had and hard work they put in. They also offer very competitive prices that are unmatched.",
  },
  {
    name: "Marius Ly",
    rating: 5,
    text: "I've used Liam for a few projects and I will continue to use his services. He is fair, informative and just gets the job done well. Highly recommend.",
  },
  {
    name: "Lucas Turchet",
    rating: 5,
    text: "If you are looking for care, reliability and honesty, LJH Contracting should be your go-to for both interior and exterior home renovations. The quality assurance and individualism the company presents is like none other. They take absolute pride and responsibility in their work. 10/10 would recommend.",
  },
  {
    name: "Angela Bugera",
    rating: 5,
    text: "LJH did a smaller renovation for my business space. They did a wonderful job, and were knowledgeable and mindful of building codes and regulations. The word that comes to mind is 'trustworthy'.",
  },
  {
    name: "Nathan Lefebvre",
    rating: 5,
    text: "Very professional group, with reasonable prices and quality work. Would recommend to anyone who needs renovations or landscaping.",
  },
  {
    name: "Sehrab Naqibulah",
    rating: 5,
    text: "Liam is someone I trust to get the job done right.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[0] }) {
  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mx-3">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
          {review.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-slate-900 text-sm leading-tight">{review.name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span className="text-xs text-blue-500 font-medium">Google Review</span>
          </div>
        </div>
      </div>
      <StarRating rating={review.rating} />
      <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">{review.text}</p>
    </div>
  );
}

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId: number;
    let position = 0;
    const speed = 0.5; // px per frame

    // Total width of one set of cards (will be half the track since we duplicate)
    const getHalfWidth = () => track.scrollWidth / 2;

    const animate = () => {
      position += speed;
      if (position >= getHalfWidth()) {
        position = 0;
      }
      track.style.transform = `translateX(-${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Pause on hover
    const pause = () => cancelAnimationFrame(animationId);
    const resume = () => { animationId = requestAnimationFrame(animate); };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(animationId);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section className="py-16 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-2">What Our Clients Say</p>
        <h2 className="text-3xl font-serif font-bold text-slate-900">5 Stars Across the Board</h2>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-slate-50 to-transparent" />

        <div className="flex" ref={trackRef} style={{ willChange: "transform" }}>
          {doubled.map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
