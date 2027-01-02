export type CompetitorSlug =
  | "browser-bookmarks"
  | "raindrop"
  | "pocket"
  | "omnivore"
  | "readwise-reader"
  | "mymind"
  | "instapaper";

/**
 * What the hub, the footer, and the page shell need to know about each
 * comparison. The pages themselves live in src/pages/compare/<slug>.astro.
 */
export interface Comparison {
  slug: CompetitorSlug;
  name: string;
  statusBadge?: string;
  hubTagline: string;
  hubQuickFact: string;
  hubImportBadge: string;
}

export const COMPARE_UPDATED = "2027-01-02";

export const COMPARE_HUB_META = {
  title: "Compare Karakeep: Bookmark Manager Alternatives",
  description:
    "How Karakeep compares with browser bookmarks, Raindrop.io, Pocket, Omnivore, Readwise Reader, mymind, and Instapaper: what each does better, pricing, and how to import your library.",
} as const;

export const COMPARISONS: readonly Comparison[] = [
  {
    slug: "browser-bookmarks",
    name: "Browser Bookmarks",
    hubTagline:
      "For when Chrome, Firefox, or Safari bookmarks stop being enough: search inside pages, keep archived copies, and use one library in every browser.",
    hubQuickFact: "Built into Chrome, Firefox, Safari, Edge · Free",
    hubImportBadge: "HTML import & floccus sync",
  },
  {
    slug: "raindrop",
    name: "Raindrop.io",
    hubTagline:
      "Karakeep adds rules, RSS feeds, standalone notes, and self-hosting. Raindrop is cheaper and has an unlimited free plan.",
    hubQuickFact: "Raindrop Free + Pro ($28/yr) · Hosted only",
    hubImportBadge: "HTML bookmarks import",
  },
  {
    slug: "pocket",
    name: "Pocket",
    statusBadge: "Shut down in 2025",
    hubTagline:
      "Mozilla shut Pocket down in 2025. If you kept your export, Karakeep imports it and gives you a reader view, highlights, and offline reading.",
    hubQuickFact: "Shut down July 2025 · Exports closed Nov 2025",
    hubImportBadge: "Pocket CSV importer",
  },
  {
    slug: "omnivore",
    name: "Omnivore",
    statusBadge: "Hosted app closed in 2024",
    hubTagline:
      "Omnivore's hosted app closed in 2024. Karakeep imports your export and has its own rules, RSS feeds, and saved searches.",
    hubQuickFact: "Hosted app closed Nov 2024 · Team joined ElevenLabs",
    hubImportBadge: "Omnivore JSON importer",
  },
  {
    slug: "readwise-reader",
    name: "Readwise Reader",
    hubTagline:
      "Reader is the stronger reading app. Karakeep is a library for links, notes, and screenshots, at about half the price.",
    hubQuickFact: "Reader only from $7.99/mo · Hosted only",
    hubImportBadge: "Readwise CSV importer",
  },
  {
    slug: "mymind",
    name: "mymind",
    hubTagline:
      "Both tag what you save with AI. mymind has no folders by design. Karakeep adds lists, rules, and self-hosting at a lower price.",
    hubQuickFact: "mymind Guest + $4.99–$12.99/mo plans · Hosted only",
    hubImportBadge: "mymind CSV importer",
  },
  {
    slug: "instapaper",
    name: "Instapaper",
    hubTagline:
      "Instapaper is the simpler article queue, with a free plan. Karakeep keeps notes, screenshots, and bookmarks next to your reading.",
    hubQuickFact: "Instapaper Free + Premium ($59.99/yr) · Hosted only",
    hubImportBadge: "Instapaper CSV importer",
  },
];
