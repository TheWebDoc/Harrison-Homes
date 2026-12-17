import { LOCAL_ANSWERS, LOCAL_FAQ_TOPICS } from "@/content/local-answers";

export function LocalProjectFaq({ topic }: { topic: keyof typeof LOCAL_FAQ_TOPICS }) {
  const faqs = LOCAL_FAQ_TOPICS[topic].map((index) => LOCAL_ANSWERS[index]);
  return (
    <section className="py-16" aria-labelledby={`local-faq-${topic}`}>
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 id={`local-faq-${topic}`} className="text-3xl lg:text-4xl font-serif text-primary mb-8">Edmonton project questions</h2>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question", name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }).replaceAll("<", "\\u003c") }} />
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="py-5">
              <summary className="cursor-pointer text-lg font-semibold text-primary">{question}</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="text-muted-foreground mb-5">Discuss your Edmonton-area property, goals, budget, and timeline with Harrison Homes.</p>
          <a href={`${import.meta.env.BASE_URL}contact#consultation-form`} className="inline-block bg-primary text-white px-8 py-4 text-xs font-bold uppercase tracking-widest">Request a consultation</a>
        </div>
      </div>
    </section>
  );
}

export function LocalPlanningContext() {
  return (
    <section className="py-16 bg-secondary" aria-labelledby="local-planning-title">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 id="local-planning-title" className="text-3xl font-serif text-primary mb-5">Plan for the property, not just the floor plan</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Harrison Homes serves Edmonton and surrounding communities, including
          St. Albert and Sherwood Park. Different neighbourhoods raise different
          planning questions. A project in Glenora or Westmount involves
          mature-area considerations — existing structures, tight site access,
          and heritage-adjacent zoning — that differ from newer developments in
          Windermere or Terwillegar. Existing structures, servicing, lot
          constraints, and design priorities all need individual review. These
          neighbourhoods are planning examples, not claims of completed Harrison
          Homes projects in each location.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          For an Edmonton infill or tear-down proposal, verify zoning,
          development permits, building permits, and applicable Alberta Building
          Code requirements with the responsible professionals. St. Albert,
          Sherwood Park, and rural properties each have their own local approval
          authorities. Do not assume Edmonton rules apply outside city limits.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <a href="https://www.edmonton.ca/residential_neighbourhoods/new-home-construction" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">City of Edmonton: new-home planning and permits</a>
          <a href="https://www.alberta.ca/building-codes-and-standards" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Alberta: building codes and standards</a>
        </div>
      </div>
    </section>
  );
}
