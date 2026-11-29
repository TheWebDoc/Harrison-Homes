import { Link, useRoute } from "wouter";
import { ArrowLeft, Phone } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { LocalProjectFaq } from "@/components/local-project-faq";
import NotFound from "@/pages/not-found";
import { ArticleBody, getHeadings, slugify } from "@/components/blog/markdown";
import { getPost, postTitle } from "@/content/blog-posts";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  const post = match && params ? getPost(params.slug) : undefined;
  if (!post) return <NotFound />;
  const headings = getHeadings(post.markdown);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <main className="container mx-auto px-4 py-20">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-10">
          <ArrowLeft className="w-4 h-4" /> All articles
        </Link>

        <header className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-4">
            {post.category ?? "Custom Homes"} &middot; {post.readingMinutes} min read
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary leading-[1.1]">{postTitle(post)}</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            {post.summary ?? <>Harrison Homes helps Edmonton homeowners understand the questions to ask
            before selecting a custom-home builder. Use this guide to compare scope,
            pricing, design responsibilities, communication, and property-specific
            planning needs before committing to a project.</>}
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          <aside className="hidden lg:block lg:col-span-3">
            <nav aria-label="In this article" className="sticky top-28">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-4">In this article</p>
              <ol className="space-y-3 border-l border-gray-200">
                {headings.map((h) => (
                  <li key={h.text}>
                    <a href={`#${slugify(h.text)}`} className="block pl-4 -ml-px border-l border-transparent text-sm text-gray-600 hover:text-primary hover:border-primary leading-snug">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="lg:col-span-8 lg:col-start-4 max-w-2xl lg:max-w-none">
            <div className="max-w-2xl">
              <ArticleBody markdown={post.markdown} />
            </div>
          </article>
        </div>

        <div className="mt-20 bg-slate-900 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-serif mb-2">Start with a conversation</h2>
            <p className="text-gray-400">Talk through your property, lifestyle and vision with Harrison Homes.</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link href="/contact" className="bg-white text-slate-900 px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-gray-100">
              Request a Quote
            </Link>
            <a href="tel:7802635501" className="border border-white text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/10 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
        <LocalProjectFaq topic={post.category === "Home Renovations" ? "renovation" : "article"} />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
