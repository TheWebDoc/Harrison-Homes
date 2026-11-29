import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { BLOG_POSTS, postTitle } from "@/content/blog-posts";
import { BlogPlanningGuide } from "@/components/blog/planning-guide";
import heroImg from "@assets/unnamed_(51)_1785528786143.webp";

export default function Blog() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Journal</p>
          <h1 className="text-5xl lg:text-6xl font-serif text-primary mb-6">Edmonton Home Building &amp; Renovation Advice</h1>
          <p className="text-xl text-muted-foreground">
            Harrison Homes shares practical guidance for Edmonton homeowners planning
            a custom home or major renovation. Compare builder options, plan your
            budget, clarify design responsibilities, and explore questions about
            acreage, accessible layouts, and rural projects.
          </p>
        </div>

        <div className="space-y-10">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-testid={`link-post-${post.slug}`}
              className="group grid md:grid-cols-12 gap-0 border border-gray-200 bg-white hover:shadow-xl transition-shadow"
            >
              <div className="md:col-span-7 overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[24rem]">
                <img src={heroImg} alt="Renovated kitchen with dark cabinetry, tiled backsplash, and under-cabinet lighting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="md:col-span-5 p-8 md:p-12 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-4">
                  {post.category ?? "Custom Homes"} &middot; {post.readingMinutes} min read
                </p>
                <h2 className="font-serif text-3xl text-primary leading-tight mb-4">{postTitle(post)}</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                  Read the guide <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <BlogPlanningGuide />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
