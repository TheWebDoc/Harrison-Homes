import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i} className="font-semibold text-primary">{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

type Block =
  | { t: "h1" | "h2" | "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] };

function parse(md: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ t: "p", text: para.join(" ") });
    para = [];
  };
  for (const raw of md.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    let m: RegExpMatchArray | null;
    if (!line) flush();
    else if ((m = line.match(/^(#{1,3}) (.+)$/))) {
      flush();
      blocks.push({ t: (["h1", "h2", "h3"] as const)[m[1].length - 1], text: m[2] });
    } else if ((m = line.match(/^[-*] (.+)$/))) {
      flush();
      const last = blocks[blocks.length - 1];
      if (last && last.t === "ul") last.items.push(m[1]);
      else blocks.push({ t: "ul", items: [m[1]] });
    } else if ((m = line.match(/^\d+\. (.+)$/))) {
      flush();
      const last = blocks[blocks.length - 1];
      if (last && last.t === "ol") last.items.push(m[1]);
      else blocks.push({ t: "ol", items: [m[1]] });
    } else para.push(line);
  }
  flush();
  return blocks;
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getHeadings(md: string) {
  return parse(md).filter((b): b is { t: "h2"; text: string } => b.t === "h2");
}

/** Renders body blocks; the H1 is skipped (the page header renders it). */
export function ArticleBody({ markdown }: { markdown: string }) {
  const blocks = parse(markdown).filter((b) => b.t !== "h1");
  return (
    <div className="article-body text-[1.1875rem] leading-[1.85] text-gray-700">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2 key={i} id={slugify(b.text)} className="scroll-mt-28 font-serif text-3xl md:text-4xl text-primary leading-tight mt-16 mb-6 pt-8 border-t border-gray-200">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="font-serif text-2xl text-primary mt-10 mb-3">
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="my-7 space-y-3 bg-accent px-6 py-6 md:px-8 border-l-2 border-primary list-none">
                {b.items.map((it, j) => (
                  <li key={j} className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-[0.8em] before:w-2 before:h-px before:bg-primary before:scale-x-150">
                    {inline(it)}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="my-7 space-y-5 list-none [counter-reset:q]">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-5 [counter-increment:q]">
                    <span className="font-serif text-3xl text-gray-300 leading-none pt-1 w-9 shrink-0 tabular-nums" aria-hidden="true">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>{inline(it)}</span>
                  </li>
                ))}
              </ol>
            );
          default:
            return (
              <p key={i} className="my-6">
                {inline(b.text)}
              </p>
            );
        }
      })}
    </div>
  );
}
