import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { MessageSquare, Ruler, Hammer, Sparkles } from "lucide-react";
import { Link } from "wouter";

const STEPS = [
  {
    icon: MessageSquare,
    title: "Consultation",
    description:
      "Share your property details, priorities, and inspiration. Include your target budget range and desired timing. For a custom build, bring lot details. For a renovation, describe the current conditions and the rooms involved.",
  },
  {
    icon: Ruler,
    title: "Scope & budget",
    description:
      "Clarify the scope of work, key material selections, allowances, and assumptions. Identify any items that will be handled separately. Discuss design input and trade or consultant coordination before agreeing on the final scope.",
  },
  {
    icon: MessageSquare,
    title: "Schedule",
    description:
      "Review the expected sequence, selection deadlines, and key milestones. Confirm how updates and decisions will be communicated. Note that timing depends on project scope, site conditions, selections, and trade availability.",
  },
  {
    icon: Hammer,
    title: "Construction",
    description:
      "Work follows the confirmed scope and sequence. You receive updates at milestones and when decisions need your input. Before any requested change proceeds, discuss its effect on cost and schedule.",
  },
  {
    icon: Sparkles,
    title: "Final walkthrough",
    description:
      "Review the completed work and finish details together. Ask about any outstanding items, care requirements, and applicable warranty documents for your project.",
  },
];

export function HowWeWork() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">
            Our Process
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif text-primary mb-6">How We Work</h2>
          <p className="text-lg text-muted-foreground">
            From first conversation to final walkthrough, Harrison Homes manages every phase with clarity and craft. Each step below outlines what to expect and what to prepare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`group relative transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Connector line */}
                {index < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gray-200 z-0" />
                )}

                <div className="relative bg-white border border-gray-100 p-8 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-primary/5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 flex items-center justify-center mb-6 mx-auto">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Step number */}
                  <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-2 text-center">
                    Step {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-serif text-primary mb-3 text-center">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-center text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-16 max-w-6xl mx-auto">
          <h3 className="text-3xl font-serif text-primary text-center mb-3">Choose a starting point</h3>
          <p className="text-center text-muted-foreground mb-8">Not sure which service fits? Start with the kind of work you need.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Renovation",
                description: "Improve an existing kitchen, bathroom, basement, or other part of your home.",
                href: "/services/renovation-work",
                link: "Explore renovations",
              },
              {
                title: "Custom-build consultation",
                description: "Discuss a new-home project, lot, layout, design priorities, and early planning.",
                href: "/services/home-building",
                link: "Explore home building",
              },
              {
                title: "Repair & finishing",
                description: "Ask about a defined repair or finishing scope for a home or commercial space.",
                href: "/services/repair",
                link: "Explore repair services",
              },
            ].map((service) => (
              <article key={service.title} className="border border-gray-200 p-6">
                <h4 className="text-xl font-serif text-primary mb-2">{service.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <Link href={service.href} className="font-semibold text-primary underline underline-offset-4">{service.link}</Link>
              </article>
            ))}
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-12 border-t border-gray-200 pt-10">
          <h3 className="text-2xl font-serif text-primary mb-4">Communication and decisions during your project</h3>
          <p className="text-muted-foreground leading-relaxed mb-5">
            Project updates cover milestones and decisions that need your input.
            During consultation, agree on three things: your main contact, your
            preferred update channel (phone, text, email, or site meetings), and
            how often you need updates. Confirm these details explicitly — do not
            assume a default format or frequency.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Share feedback with your project contact. Photos or reference examples
            help communicate preferences clearly. Before any requested change
            proceeds, confirm its effect on scope, price, materials, and timing,
            and agree on how approval will be recorded. Raise questions about
            upcoming selections early so they can be coordinated with trade and
            delivery schedules.
          </p>
        </div>
      </div>
    </section>
  );
}
