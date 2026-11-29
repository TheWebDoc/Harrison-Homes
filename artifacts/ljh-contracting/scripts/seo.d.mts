export interface SeoPage {
  pathname: string;
  output: string;
  title: string;
  description: string;
  articleHeadline?: string;
}

export const siteUrl: string;
export const pages: SeoPage[];
export function updateMeta(html: string, page: SeoPage): string;
export function getPageSchema(page: SeoPage): Record<string, unknown> | null;
