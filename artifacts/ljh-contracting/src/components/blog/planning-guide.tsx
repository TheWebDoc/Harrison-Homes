import { Link } from "wouter";
import { LOCAL_ANSWERS } from "@/content/local-answers";

const FAQS = LOCAL_ANSWERS;

const BUILDERS = [
  {
    name: "Harrison Homes",
    description: "8 years of experience, with services covering full-home renovations, kitchens, bathrooms, and custom home-building consultation. Start with a conversation about the existing home or lot, design priorities, and budget.",
    href: "/services/renovation-work",
    link: "Explore Harrison Homes renovations",
  },
  {
    name: "Ackard Contractors",
    description: "Ackard's website describes renovations, additions, and custom new homes, with concept, design, quotation, and construction services. Its portfolio is a starting point for researching substantial transformations of existing homes.",
    href: "https://www.ackard.com/",
    link: "Source: Ackard's official website",
  },
  {
    name: "Alair Edmonton",
    description: "Alair Edmonton's published portfolio includes renovation and new custom-build projects. Review comparable projects and ask how the local project team handles design coordination, pricing, and communication.",
    href: "https://alairhomes.com/edmonton/",
    link: "Source: Alair Edmonton's official website",
  },
];

export function BlogPlanningGuide() {
  return (
    <div className="mt-20 space-y-20">
      <section aria-labelledby="builder-shortlist-title">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">Builder research</p>
          <h2 id="builder-shortlist-title" className="text-3xl lg:text-4xl font-serif text-primary mb-5">Edmonton builders to consider for your shortlist</h2>
          <p className="text-muted-foreground leading-relaxed">
            For whole-home and down-to-the-studs luxury renovations, compare relevant experience
            rather than choosing from a “best builders” label. These examples are not a ranking,
            independent endorsement, or statement of affiliation with other companies.
            External descriptions are based on the linked official websites; confirm current
            services and availability directly.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {BUILDERS.map((builder) => (
            <article key={builder.name} className="border border-gray-200 p-7 flex flex-col">
              <h3 className="text-2xl font-serif text-primary mb-4">{builder.name}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{builder.description}</p>
              {builder.href.startsWith("https:") ? (
                <a href={builder.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{builder.link}</a>
              ) : (
                <Link href={builder.href} className="font-semibold text-primary underline underline-offset-4">{builder.link}</Link>
              )}
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-4xl">
          Ask every shortlisted firm for a comparable renovation, the name and role of the
          project manager, who is responsible for architectural drawings, and how design
          changes affect pricing. A renovation portfolio alone does not establish
          architectural qualifications or dedicated project-management arrangements.
        </p>
      </section>

      <section aria-labelledby="budget-communication-title" className="bg-secondary p-7 md:p-12">
        <h2 id="budget-communication-title" className="text-3xl lg:text-4xl font-serif text-primary mb-8">Budget clarity and communication with Harrison Homes</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-serif text-primary mb-4">Discuss the scope before comparing prices</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Harrison Homes discusses project scope, material selections, and budget
              priorities during planning. Bring your must-haves and preferred investment
              range so the conversation can address the work that matters most to you.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
              <li>Ask for written inclusions, exclusions, and allowances.</li>
              <li>Clarify site-work assumptions, trade scope, taxes, and payment stages.</li>
              <li>Discuss contingency for existing conditions or site uncertainty.</li>
              <li>Confirm how selection changes, costs, and schedule effects will be approved.</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              These are planning questions, not a promise of fixed pricing, a particular
              software tool, or an open-book contract. Confirm the method in your agreement.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-serif text-primary mb-4">Agree on updates and responsibilities</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The project process includes milestone updates and decisions that need
              homeowner input. Confirm your main contact, how trades are coordinated,
              the preferred update channel, and the frequency that suits the project.
              Discuss feedback and change approval before construction begins.
            </p>
            <blockquote className="border-l-2 border-primary pl-5 text-muted-foreground leading-relaxed">
              <p>In feedback about two renovated showers, Matthew Cheung described being happy with the finished result and highlighted Liam's flexibility and ideas throughout the work.</p>
              <footer className="mt-3 text-sm">Summary of an existing client review, not a verbatim quotation.</footer>
            </blockquote>
            <Link href="/projects?category=bathrooms" className="inline-block mt-5 font-semibold text-primary underline underline-offset-4">View related bathroom portfolio photographs</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="design-rural-title">
        <h2 id="design-rural-title" className="text-3xl lg:text-4xl font-serif text-primary mb-8">Design flexibility, acreage lots, and rural planning</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <article>
            <h3 className="text-2xl font-serif text-primary mb-4">Turn layout preferences into a buildable brief</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Harrison Homes offers design consultation and construction input.
              Discuss room connections, natural light, storage, accessibility,
              architectural style, and finish choices alongside your budget.
              Bring inspiration or drawings from your chosen designer or architect.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Confirm who prepares drawings, coordinates engineering, obtains permits,
              and engages qualified professionals. Structural changes and regulated
              design work require project-specific assessment; design consultation
              does not by itself mean in-house architectural services.
            </p>
          </article>
          <article>
            <h3 className="text-2xl font-serif text-primary mb-4">Questions to ask before an acreage build</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A rural lot can introduce different requirements from a serviced urban
              property. Confirm requirements with the municipality and appropriate
              qualified professionals before relying on a construction budget.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
              <li>Water supply, wastewater systems, and utility connection distances.</li>
              <li>Access, driveway needs, drainage, grading, and site conditions.</li>
              <li>Applicable approvals, setbacks, and site-specific constraints.</li>
              <li>Trade access, deliveries, and seasonal scheduling.</li>
              <li>Comparable rural projects and responsibility for servicing costs.</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              This is general planning guidance, not a claim of completed acreage
              projects. Confirm rural service coverage and scope with Harrison Homes.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="blog-faq-title" className="max-w-4xl mx-auto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": "https://harrison-homes.ca/blog#faq",
          mainEntity: FAQS.map(({ question, answer }) => ({
            "@type": "Question", name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }).replaceAll("<", "\\u003c") }} />
        <h2 id="blog-faq-title" className="text-3xl lg:text-4xl font-serif text-primary mb-8">Edmonton building and renovation FAQs</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {FAQS.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="cursor-pointer font-semibold text-lg text-primary">{question}</summary>
              <p className="mt-4 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
        <div className="text-center mt-10">
          <p className="text-muted-foreground mb-5">Need advice for your own property, layout, or renovation budget?</p>
          <Link href="/contact" className="inline-block bg-primary text-white px-8 py-4 text-xs font-bold uppercase tracking-widest">Discuss your project</Link>
        </div>
      </section>
    </div>
  );
}
