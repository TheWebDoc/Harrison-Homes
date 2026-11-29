import { Link } from "wouter";
import { LOCAL_ANSWERS } from "@/content/local-answers";

const FAQS = [
  ...LOCAL_ANSWERS,
  {
    question: "How much experience does Harrison Homes have?",
    answer:
      "Harrison Homes has 8 years of experience. Explore the renovation portfolio and client feedback, then discuss your project scope and priorities during a consultation.",
  },
  {
    question: "Can Harrison Homes take on a down-to-the-studs renovation?",
    answer:
      "The renovation service includes full-home transformations from demolition through final finishes. Share the home's current condition and the rooms you want to change so the scope, trades, and quote can be confirmed for your project.",
  },
  {
    question: "How long does a home renovation take?",
    answer:
      "Timing depends on the size of the project, site conditions, material selections, and trade coordination. Harrison Homes discusses the expected schedule and milestones with you during planning rather than applying one timeline to every home.",
  },
  {
    question: "How much does a renovation or custom home project cost?",
    answer:
      "Cost depends on project scope, existing conditions, materials, and finish selections. Request a consultation with details about the space and your priorities to get a project-specific quote.",
  },
  {
    question: "What luxury kitchen and bathroom finishes can I choose?",
    answer:
      "Finish options can be tailored to the project and budget. Depending on the scope, choices may include custom cabinetry, stone surfaces, premium tile, feature lighting, upgraded appliances, and spa-inspired shower details. Specific products and inclusions are confirmed during planning.",
  },
  {
    question: "Can I discuss custom layouts and architectural design?",
    answer:
      "Harrison Homes offers design consultation and design input as part of home-building discussions. Ask what is included for your project; architectural drawings, engineering, or other regulated services may require separate qualified professionals.",
  },
  {
    question: "Do you consider urban infill or tear-down builds?",
    answer:
      "Harrison Homes offers custom home-building consultation. If you are considering an infill lot or replacing an existing home, share the location and project outline so the team can confirm whether the scope is a fit and what planning steps may be needed.",
  },
  {
    question: "How will I hear about project progress?",
    answer:
      "The project process includes planning materials, trades, and timelines before work begins, with updates at project milestones. Agree on a primary contact, update frequency, and preferred channel during consultation. When requesting a change, discuss cost and schedule effects and confirm how approval will be recorded before work proceeds.",
  },
  {
    question: "What should I bring to an Edmonton urban infill consultation?",
    answer:
      "Bring the property address, available lot information or drawings, your budget range, and your preferred layout. Discuss access, existing structures and utilities, grading, neighbouring properties, and approval requirements. The site must be assessed before feasibility, demolition scope, or a build schedule can be confirmed.",
  },
  {
    question: "Can I prioritize luxury finishes within a set renovation budget?",
    answer:
      "Yes, finish priorities can be discussed alongside your budget. Identify must-haves such as cabinetry, tile, lighting, or shower features, then compare alternatives for less important items. Ask for clear allowances and inclusions; product selections, existing conditions, and design changes can affect the final price.",
  },
  {
    question: "How do I compare quotes for a whole-home renovation?",
    answer:
      "Compare the same scope, not just the total price. Ask which trades, demolition, permits, materials, finish allowances, and cleanup are included, what remains provisional, and how changes are priced. Discuss payment stages and the expected schedule before deciding.",
  },
  {
    question: "Do you provide architectural drawings or work with my architect?",
    answer:
      "Harrison Homes provides design consultation and construction input for custom layouts and finish choices. Bring your architect's drawings or design brief to discuss how they fit the scope and budget. Confirm responsibility for drawings, engineering, permits, and coordination in your project agreement, including which qualified professionals are needed and who engages them.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export function HomeownersFaq() {
  return (
    <section className="py-24 bg-slate-50" aria-labelledby="homeowners-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">
            Before you get started
          </p>
          <h2
            id="homeowners-faq-title"
            className="text-4xl lg:text-5xl font-serif text-primary mb-5"
          >
            Home Renovation &amp; Building FAQs
          </h2>
          <p className="text-lg text-muted-foreground">
            Answers about project scope, planning, finish selections, and working
            with Harrison Homes in Edmonton.
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-slate-900 marker:content-none">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-light text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-block bg-primary px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-primary/90"
          >
            Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}