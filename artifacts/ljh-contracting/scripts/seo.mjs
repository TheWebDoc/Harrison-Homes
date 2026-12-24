export const siteUrl = "https://harrison-homes.ca";

export const pages = [
  {
    pathname: "/",
    output: "index.html",
    title: "Edmonton Home Renovations & Custom Builds | Harrison Homes",
    description:
      "Harrison Homes provides home renovations, custom home building consultation, kitchens, bathrooms, basements, and repairs in Edmonton and area.",
  },
  {
    pathname: "/projects",
    output: "projects/index.html",
    title: "Edmonton Renovation Portfolio & Work | Harrison Homes",
    description:
      "View Harrison Homes residential renovation and repair projects in Edmonton, including kitchens, bathrooms, staircases, feature walls, decks, and landscaping.",
  },
  {
    pathname: "/contact",
    output: "contact/index.html",
    title: "Edmonton Renovation Consultations | Harrison Homes",
    description:
      "Discuss a home renovation, custom build, or repair project with Harrison Homes in Edmonton. Call, text, or request a project consultation online.",
  },
  {
    pathname: "/services/home-building",
    output: "services/home-building/index.html",
    title: "Edmonton Custom Home Building Advice | Harrison Homes",
    description:
      "Explore custom home building consultation, design input, budgeting, material selection, builder coordination, and project management with Harrison Homes.",
  },
  {
    pathname: "/services/renovation-work",
    output: "services/renovation-work/index.html",
    title: "Edmonton Kitchen & Home Renovations | Harrison Homes",
    description:
      "Harrison Homes handles Edmonton home renovations, kitchens, bathrooms, basements, feature walls, carpentry, and full-home transformations.",
  },
  {
    pathname: "/services/repair",
    output: "services/repair/index.html",
    title: "Edmonton Home & Commercial Repairs | Harrison Homes",
    description:
      "Get residential and commercial repair and finishing work in Edmonton, including drywall, painting, flooring, tile, decks, and interior finishing.",
  },
  {
    pathname: "/blog",
    output: "blog/index.html",
    title: "Edmonton Home Building & Renovation Blog | Harrison Homes",
    description:
      "Read Harrison Homes guides for Edmonton homeowners planning custom homes and renovations, starting with practical advice on choosing a home builder.",
  },
  {
    pathname: "/blog/cost-to-build-custom-home-edmonton",
    output: "blog/cost-to-build-custom-home-edmonton/index.html",
    title: "Cost to Build a Custom Home Edmonton | Harrison Homes",
    description:
      "Explore Edmonton custom-home cost factors with Harrison Homes, including lot preparation, design, finishes, energy performance, permits, and budget planning.",
    articleHeadline: "What Affects the Cost to Build a Custom Home in Edmonton?",
  },
  {
    pathname: "/blog/planning-home-renovations-edmonton",
    output: "blog/planning-home-renovations-edmonton/index.html",
    title: "Home Renovations Edmonton: Planning | Harrison Homes",
    description:
      "Plan your Edmonton home renovation with Harrison Homes. Explore project scope, budgeting, permits, durable finishes, and preparing for construction.",
    articleHeadline: "Planning Home Renovations in Edmonton with Harrison Homes",
  },
  {
    pathname: "/blog/how-to-choose-home-builders-edmonton",
    output: "blog/how-to-choose-home-builders-edmonton/index.html",
    title: "How to Choose Home Builders in Edmonton | Harrison Homes",
    description:
      "Learn how to compare Edmonton home builders, assess lot conditions, review proposals, and plan a productive custom-home consultation with Harrison Homes.",
    articleHeadline:
      "How to Choose Home Builders in Edmonton: A Practical Guide for Your Custom Build",
  },
  /* SEO-HUB-PAGE:kitchen-renovation-cost-in-edmonton:START */
  { pathname: "/blog/kitchen-renovation-cost-in-edmonton", output: "blog/kitchen-renovation-cost-in-edmonton/index.html", title: "Kitchen Renovation Cost in Edmonton | Harrison Homes", description: "Learn what affects kitchen renovation cost in Edmonton, from layouts and cabinetry to labour, permits, and practical budgeting tips for your project today.", articleHeadline: "Kitchen Renovation Cost in Edmonton" },
  /* SEO-HUB-PAGE:kitchen-renovation-cost-in-edmonton:END */
];

export function getPageSchema(page) {
  if (page.pathname.startsWith("/services/")) {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}${page.pathname}#service`,
      name: ({
        "/services/home-building": "Custom home building and design consultation",
        "/services/renovation-work": "Home, kitchen, and bathroom renovations",
        "/services/repair": "Residential and commercial repair",
      })[page.pathname],
      description: page.description,
      url: `${siteUrl}${page.pathname}`,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: { "@type": "City", name: "Edmonton" },
    };
  }
  if (!page.articleHeadline) return null;
  const articleUrl = `${siteUrl}${page.pathname}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: page.articleHeadline,
        description: page.description,
        url: articleUrl,
        inLanguage: "en-CA",
        author: { "@type": "Organization", name: "Harrison Homes", url: `${siteUrl}/` },
        publisher: { "@type": "Organization", name: "Harrison Homes", url: `${siteUrl}/` },
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: page.articleHeadline, item: articleUrl },
        ],
      },
    ],
  };
}

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function updateMeta(html, page) {
  const canonicalUrl = `${siteUrl}${page.pathname === "/" ? "/" : page.pathname}`;
  const replacements = [
    [/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(page.title)}</title>`],
    [
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttribute(page.description)}" />`,
    ],
    [
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttribute(page.title)}" />`,
    ],
    [
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttribute(page.description)}" />`,
    ],
    [
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttribute(page.title)}" />`,
    ],
    [
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttribute(page.description)}" />`,
    ],
  ];

  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(html)) throw new Error(`Missing metadata shell tag: ${pattern}`);
    html = html.replace(pattern, replacement);
  }

  const schema = getPageSchema(page);
  const schemaTag = schema
    ? `\n  <script id="page-structured-data" type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`
    : "";
  return html.replace(
    "</head>",
    `  <link rel="canonical" href="${canonicalUrl}" />\n  <meta property="og:url" content="${canonicalUrl}" />${schemaTag}\n  </head>`,
  );
}