import { Link } from "wouter";
import kitchenImage from "@assets/unnamed_(51)_1785528786143.webp";
import bathroomImage from "@assets/481675405_643294081578596_7957712439738192022_n_1785528888253.jpg";

const FEATURED = [
  {
    title: "Kitchen cabinetry and finish coordination",
    image: kitchenImage,
    alt: "Kitchen with dark cabinetry, a tiled backsplash, and under-cabinet lighting",
    description:
      "This portfolio kitchen brings together dark cabinetry, a tiled backsplash, and task lighting. Each element serves a distinct purpose. Dark cabinetry anchors the room visually. A tiled backsplash protects surfaces and adds texture. Task lighting ensures workspaces are functional and well-lit. Together, these choices show how cabinetry, surfaces, and lighting create a coordinated interior.",
    planning:
      "When planning your kitchen, address storage, work surfaces, appliance placement, and lighting together — not as separate decisions. Confirm cabinet specifications, surface materials, and installation details before choosing finishes.",
  },
  {
    title: "Bathroom tile and glass shower detailing",
    image: bathroomImage,
    alt: "Bathroom with a dark vanity, light veined tile, and a glass-enclosed shower",
    description:
      "This portfolio bathroom features a dark vanity, light veined tile, and a glass-enclosed shower. The tile layout creates visual continuity across the floor and walls. The glass enclosure keeps the space open while defining the shower zone. Both are concrete details to consider when planning a high-end bathroom renovation.",
    planning:
      "Bring your preferences for shower access, storage, tile, and fixtures to the consultation. Waterproofing, ventilation, site conditions, and product specifications need project-specific assessment.",
  },
];

const STORIES = [
  {
    title: "A statement living-room feature wall",
    client: "Clay Aboughoche",
    challenge:
      "A tall, wide living-room wall needed a design that felt right for the room.",
    approach:
      "The client shared inspiration and a general direction. Liam designed the wainscoting and helped narrow down the colour.",
    outcome:
      "An 18-foot-tall by 15-foot-wide feature wall, with the design decisions worked through with the homeowner.",
    projectHref: "/projects?category=carpentry",
  },
  {
    title: "Two renovated bathroom showers",
    client: "Matthew Cheung",
    challenge: "The project included tiling and renovating two bathroom showers.",
    approach:
      "The client highlighted flexibility throughout the project and ideas contributed along the way.",
    outcome:
      "The finished showers met the homeowner's expectations, according to their review.",
    projectHref: "/projects?category=bathrooms",
  },
  {
    title: "A secondary deck with a finished surrounding area",
    client: "Kelsi Bell",
    challenge: "The homeowners wanted a secondary deck that suited their space.",
    approach:
      "The build included additional shape and style ideas, followed by landscaping around the deck.",
    outcome:
      "The client said the completed deck looked fantastic and the surrounding area felt finished.",
    projectHref: "/projects?category=exterior",
  },
];

export function ProjectStories() {
  return (
    <section className="py-24 bg-white" aria-labelledby="project-stories-title">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase mb-3">
            From real client feedback
          </p>
          <h2
            id="project-stories-title"
            className="text-4xl lg:text-5xl font-serif text-primary mb-6"
          >
            Featured Renovations &amp; Client Experiences
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore kitchen and bathroom details for high-end renovations, then
            read examples drawn from client feedback. Photo descriptions identify
            visible features; they do not specify unconfirmed products or materials.
          </p>
        </div>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Featured kitchen and bathroom renovation portfolio",
          itemListElement: FEATURED.map((project, index) => ({
            "@type": "ListItem", position: index + 1,
            item: { "@type": "CreativeWork", name: project.title, description: project.description,
              about: { "@type": "Thing", name: index === 0 ? "Kitchen renovation" : "Bathroom renovation" },
              url: "https://harrison-homes.ca/projects" },
          })),
        }).replaceAll("<", "\\u003c") }} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto mb-14">
          {FEATURED.map((project) => (
            <article key={project.title} className="border border-gray-200">
              <img src={project.image} alt={project.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <div className="p-7 lg:p-8">
                <h3 className="text-2xl font-serif text-primary mb-4">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                <h4 className="font-semibold text-slate-900 mb-2">Planning your renovation</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.planning}</p>
              </div>
            </article>
          ))}
        </div>
        <h3 className="text-3xl font-serif text-primary text-center mb-8">8 years of experience</h3>
        <p className="max-w-3xl mx-auto text-center text-muted-foreground mb-10">
          Harrison Homes brings 8 years of experience to every project.
          Client accounts describe shower renovations, large-scale decorative
          carpentry, and deck construction. The examples below outline the scope,
          design input, and results each client reported.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {STORIES.map((story) => (
            <article
              key={story.title}
              className="border border-gray-200 bg-slate-50 p-7 lg:p-8"
            >
              <h3 className="text-2xl font-serif text-primary mb-6">
                {story.title}
              </h3>
              <dl className="space-y-5 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-slate-900 mb-1">
                    Project brief
                  </dt>
                  <dd className="text-muted-foreground">{story.challenge}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 mb-1">
                    Design and delivery
                  </dt>
                  <dd className="text-muted-foreground">{story.approach}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 mb-1">
                    Client-reported result
                  </dt>
                  <dd className="text-muted-foreground">{story.outcome}</dd>
                </div>
              </dl>
              <p className="mt-6 pt-5 border-t border-gray-200 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Client review: {story.client}
              </p>
              <Link
                href={story.projectHref}
                className="mt-4 inline-block font-semibold text-primary underline underline-offset-4"
              >
                View related portfolio examples
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="font-semibold text-primary underline underline-offset-4"
          >
            View completed renovation projects
          </Link>
        </div>
      </div>
    </section>
  );
}