import type {
  RuleActionItem,
  RuleConditionItem,
} from "./components/showcase/RuleCardMockup";

export type CompetitorSlug =
  | "raindrop"
  | "pocket"
  | "omnivore"
  | "readwise-reader"
  | "mymind"
  | "instapaper"
  | "browser-bookmarks";

export type CompetitorStatus = "active" | "shutdown";

export interface ComparisonRow {
  feature: string;
  karakeep: string;
  competitor: string;
}

export interface ComparisonFitSection {
  title: string;
  points: readonly string[];
}

export interface ComparisonMigration {
  title: string;
  intro: string;
  formatLabel: string;
  steps: readonly string[];
  preserves: string;
  note?: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
}

export interface ComparisonFaq {
  question: string;
  answer: string;
}

export interface ComparisonHeroHighlight {
  title: string;
  description: string;
  href: string;
}

export interface ComparisonSource {
  label: string;
  href: string;
}

export interface ComparisonRuleExample {
  title: string;
  subtitle: string;
  trigger: string;
  conditions: readonly RuleConditionItem[];
  actions: readonly RuleActionItem[];
}

export interface ComparisonQueryExample {
  query: string;
  description: string;
}

export interface ComparisonReaderMockup {
  title: string;
  domain: string;
  readingProgress: string;
  excerptBefore: string;
  highlightText: string;
  excerptAfter: string;
  tags: readonly string[];
  listName: string;
  note: string;
  caption: string;
}

export interface ComparisonDeepDive {
  id: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly {
    label: string;
    text: string;
  }[];
  ruleExample?: ComparisonRuleExample;
  queryExamples?: {
    title: string;
    items: readonly ComparisonQueryExample[];
  };
  readerMockup?: ComparisonReaderMockup;
  miniTable?: {
    competitorColumn: string;
    rows: readonly ComparisonRow[];
  };
  media?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  link?: {
    label: string;
    href: string;
  };
}

export interface ComparisonReplacementHighlights {
  heading: string;
  keptTitle: string;
  keptPoints: readonly string[];
  addedTitle: string;
  addedPoints: readonly string[];
}

export interface CompetitorComparison {
  slug: CompetitorSlug;
  name: string;
  status: CompetitorStatus;
  statusBadge?: string;
  metaTitle: string;
  metaDescription: string;
  hubTagline: string;
  hubQuickFact: string;
  hubImportBadge: string;
  h1: string;
  subtitle: string;
  heroHighlights: readonly ComparisonHeroHighlight[];
  intro: readonly string[];
  sources?: readonly ComparisonSource[];
  table?: readonly ComparisonRow[];
  replacementHighlights?: ComparisonReplacementHighlights;
  deepDives: {
    heading: string;
    sections: readonly ComparisonDeepDive[];
  };
  whenKarakeepFits: ComparisonFitSection;
  whenCompetitorFits: ComparisonFitSection;
  migration: ComparisonMigration;
  faqs: readonly ComparisonFaq[];
}

export const COMPARE_UPDATED = "2027-01-02";

export const COMPARE_HUB_META = {
  title: "Compare Karakeep: Bookmark Manager Alternatives",
  description:
    "How Karakeep compares with browser bookmarks, Raindrop.io, Pocket, Omnivore, Readwise Reader, mymind, and Instapaper: what each does better, pricing, and how to import your library.",
} as const;

export const COMPARISONS: readonly CompetitorComparison[] = [
  {
    slug: "browser-bookmarks",
    name: "Browser Bookmarks",
    status: "active",
    metaTitle: "Karakeep vs. Browser Bookmarks: Chrome & Firefox Alternative",
    metaDescription:
      "Outgrowing Chrome, Firefox, Safari, or Edge bookmarks? See what changes with Karakeep: search inside saved pages, archived copies, and one library across browsers.",
    hubTagline:
      "For when Chrome, Firefox, or Safari bookmarks stop being enough: search inside pages, keep archived copies, and use one library in every browser.",
    hubQuickFact: "Built into Chrome, Firefox, Safari, Edge · Free",
    hubImportBadge: "HTML import & floccus sync",
    h1: "Karakeep vs. Browser Bookmarks",
    subtitle:
      "Browser bookmarks are the right home for the sites you open every day. Here is what changes when you move the rest of your saves into Karakeep.",
    heroHighlights: [
      {
        title: "Search inside every save",
        description:
          "Find a saved page by the words in it, even when you have forgotten the title.",
        href: "#instant-search",
      },
      {
        title: "Keep pages after links break",
        description:
          "Karakeep stores a copy of the page, so it stays readable when the site moves or shuts down.",
        href: "#archives-and-reader",
      },
      {
        title: "One library in every browser",
        description:
          "Chrome at work, Firefox at home, and Safari on your phone all open the same bookmarks.",
        href: "#cross-browser-sync",
      },
    ],
    intro: [
      "Everyone starts with browser bookmarks. Hitting Ctrl+D takes half a second, it is already built into Chrome, Firefox, Safari, and Edge, and for pinning your daily shortcuts on the bookmarks bar nothing beats it.",
      "The cracks show once bookmarks turn into a reading list or a research archive. You can't search inside the pages, links die without warning, and the library splits the day you start using a second browser. Those are the problems Karakeep is built for.",
      "If a few dozen shortcuts are all you keep, stay with your browser. You don't need another app.",
    ],
    deepDives: {
      heading: "What changes when you move to Karakeep",
      sections: [
        {
          id: "instant-search",
          title: "1. Search the content of what you saved",
          paragraphs: [
            "Every bookmark folder eventually runs into the same wall: you remember reading a great paragraph about a topic three months ago, you type a word from that paragraph into the address bar, and nothing shows up because the page title was something vague.",
            "Browser bookmark search looks at titles, URLs, and, in Firefox, tags you typed by hand. Karakeep indexes the full text of saved pages, notes, and PDFs, and reads the text in screenshots. Results filter as you type.",
          ],
          media: {
            src: "/demos/fts-search.gif",
            alt: "Screen recording of Karakeep instant full-text search matching peace memorial inside a saved Mount Fuji article and chashu inside a saved miso ramen recipe",
            caption:
              'Searching "peace memorial" finds a saved Mount Fuji guide from its article body, and "chashu" finds a saved ramen recipe.',
            width: 1020,
            height: 646,
          },
          queryExamples: {
            title: "Searches browser bookmarks can't run",
            items: [
              {
                query: "chashu #recipes",
                description: "A word inside the page, combined with a tag",
              },
              {
                query: "age:<30d -is:archived",
                description: "Unarchived saves from the last month",
              },
              {
                query: "is:broken",
                description: "Links that failed to load",
              },
              {
                query: "has:notes or has:highlights",
                description: "Saves you annotated or highlighted",
              },
            ],
          },
        },
        {
          id: "archives-and-reader",
          title: "2. Keep your saves readable when links rot",
          paragraphs: [
            "A browser bookmark is only a pointer. When a blog shuts down, a documentation URL changes, or a paywall goes up, the bookmark turns into a 404. Safari's Reading List can keep offline copies, but it is separate from your bookmarks and only works in Safari.",
            "Karakeep saves the content itself. It can keep a full-page archive and a screenshot of each link, and the browser extension can capture pages you are logged in to. Saved articles open in a reader view, and a Broken links page lists the ones whose source has gone.",
          ],
          media: {
            src: "/demos/reader-archive.gif",
            alt: "Screen recording opening a saved Mount Fuji travel article in Karakeep reader view, showing preserved photos, article text, tags, and lists",
            caption:
              "Opening a bookmark shows the saved article text and photos next to its tags and lists.",
            width: 1020,
            height: 646,
          },
        },
        {
          id: "more-than-urls",
          title: "3. Save notes, screenshots, and PDFs next to links",
          paragraphs: [
            "Research is rarely just URLs. You copy a paragraph of notes, screenshot a chart, download a PDF, and bookmark three blog posts on the same topic. Browser bookmarks only hold the URLs, so the rest ends up in a notes app, a downloads folder, and your camera roll.",
            "Karakeep keeps all of them in one feed, and one search box covers everything.",
          ],
          media: {
            src: "/demos/library-dashboard.webp",
            alt: "Karakeep dashboard showing illustrated bookmarks, tags, nested lists, Smart Lists, and quick-save note composer",
            caption: "Links, notes, screenshots, and PDFs in the same library.",
            width: 1200,
            height: 760,
          },
        },
        {
          id: "cross-browser-sync",
          title:
            "4. Stop splitting bookmarks across Chrome, Firefox, and Safari",
          paragraphs: [
            "Built-in sync works well when every device runs the same browser. Once you use Chrome at work, Firefox on a personal laptop, and Safari on an iPhone, your bookmarks split into separate silos.",
            "Karakeep is one library behind its own web app, browser extensions, and mobile apps. If you still want some links on the bookmarks bar, floccus can keep a browser folder in two-way sync with Karakeep.",
          ],
          miniTable: {
            competitorColumn: "Built-in browser sync",
            rows: [
              {
                feature: "Chrome, Firefox, and Safari together",
                karakeep:
                  "Extensions for Chrome, Firefox, and macOS Safari share one library",
                competitor:
                  "Separate per vendor: Chrome Sync, Firefox Sync, iCloud",
              },
              {
                feature: "iOS and Android",
                karakeep: "Apps with share-sheet saving and offline reading",
                competitor: "Tied to each vendor's mobile browser",
              },
              {
                feature: "Bookmarks bar",
                karakeep: "Optional two-way folder sync through floccus",
                competitor: "Built in",
              },
            ],
          },
        },
        {
          id: "automation-and-ownership",
          title: "5. Let tagging and filing happen on their own",
          paragraphs: [
            "Most bookmark folders turn into an unsorted pile because filing every link by hand is too much work. Karakeep tags and summarizes new saves with AI. Rules can file a link the moment it arrives, and a Smart List is a saved search that keeps itself up to date.",
            "You can also connect your library to Claude, Cursor, or Codex over MCP, export back to the same HTML format browsers import, and run on Karakeep Cloud or host the open-source app yourself.",
          ],
          ruleExample: {
            title: "Auto-file developer docs",
            subtitle: "Reference links get tagged and archived on save.",
            trigger: "A bookmark is added",
            conditions: [
              { icon: "link", label: "URL contains", value: "docs." },
              {
                combinator: "OR",
                icon: "link",
                label: "URL contains",
                value: "developer.mozilla.org",
              },
            ],
            actions: [
              { icon: "tag", label: "Add tag", value: "docs" },
              { icon: "list", label: "Add to list", value: "Reference" },
              { icon: "archive", label: "Download full-page archive" },
            ],
          },
          link: {
            label: "See how Karakeep's MCP server works",
            href: "/mcp/",
          },
        },
      ],
    },
    whenKarakeepFits: {
      title: "When Karakeep fits better",
      points: [
        "You use more than one browser, or want the same bookmarks on your phone.",
        "You look for saved pages by what they said, not by their title.",
        "You save things you would hate to lose when the site goes away.",
        "You keep notes, screenshots, and PDFs on the same topics as your links.",
        "Your folders are a mess and you would rather not sort them by hand.",
      ],
    },
    whenCompetitorFits: {
      title: "When browser bookmarks are enough",
      points: [
        "You keep a few dozen shortcuts and open most of them daily.",
        "Every device you use runs the same browser.",
        "You don't want another account, app, or extension.",
        "You never need the page itself, only the way back to it.",
      ],
    },
    migration: {
      title: "How to move browser bookmarks into Karakeep",
      intro:
        "Every major browser exports a standard HTML bookmarks file. Import it once in Settings, or keep a browser folder in sync with floccus.",
      formatLabel: "HTML bookmarks & floccus sync",
      steps: [
        "In Chrome, open chrome://bookmarks, click the three-dot menu, and choose Export bookmarks. In Firefox, open Bookmarks → Manage bookmarks (Ctrl+Shift+O / Cmd+Shift+O), click Import and Backup, and choose Export Bookmarks to HTML. In Edge, open Favorites → More options → Export favorites. In Safari, choose File → Export Browsing Data to File, select Bookmarks, and unzip the download to get the HTML file.",
        "In Karakeep, open Settings → Import / export and choose Browser bookmarks (HTML).",
        "Upload the .html file. Karakeep imports your bookmarks, creates lists from your folders, and starts fetching each page.",
      ],
      preserves:
        "URLs, titles, save dates, tags, and folder paths, when the HTML export includes them.",
      note: "Prefer ongoing sync with a browser folder? Install the floccus extension, choose Karakeep as the sync method, enter your server URL and an API key, and pick the folder.",
      secondaryLink: {
        label: "Set up sync with floccus",
        href: "https://floccus.org/",
      },
    },
    faqs: [
      {
        question:
          "Can I import bookmarks from Chrome, Firefox, Safari, or Edge?",
        answer:
          "Yes. Export an HTML bookmarks file from your browser and upload it in Karakeep under Settings → Import / export → Browser bookmarks (HTML). Folders become lists.",
      },
      {
        question:
          "Can Karakeep stay synced with my browser's built-in bookmarks?",
        answer:
          "Yes, through floccus. It is a separate browser extension that syncs a bookmark folder with Karakeep using your server URL and an API key.",
      },
      {
        question: "Do I have to give up my bookmarks bar?",
        answer:
          "No. Plenty of people keep daily shortcuts in the browser and use Karakeep for everything else. floccus can sync a folder between the two if you want them connected.",
      },
      {
        question: "What does Karakeep cost?",
        answer:
          "Self-hosting is free, since Karakeep is open source. Karakeep Cloud has a Free plan that holds 10 bookmarks so you can try it, and Pro is $4/month or $40/year.",
      },
    ],
  },
  {
    slug: "raindrop",
    name: "Raindrop.io",
    status: "active",
    metaTitle: "Karakeep vs. Raindrop.io: Raindrop.io Alternative",
    metaDescription:
      "An honest comparison of Karakeep and Raindrop.io: pricing, free plans, automation, search, archiving, self-hosting, and how to import your Raindrop bookmarks.",
    hubTagline:
      "Karakeep adds rules, RSS feeds, standalone notes, and self-hosting. Raindrop is cheaper and has an unlimited free plan.",
    hubQuickFact: "Raindrop Free + Pro ($28/yr) · Hosted only",
    hubImportBadge: "HTML bookmarks import",
    h1: "Karakeep vs. Raindrop.io",
    subtitle:
      "Two bookmark managers with a lot in common. The difference is what happens after you save.",
    heroHighlights: [
      {
        title: "Rules and RSS feeds",
        description:
          "Tag, file, and archive new saves automatically, and pull posts in from feeds.",
        href: "#automation",
      },
      {
        title: "Notes and screenshots",
        description:
          "Save a plain note or an image next to your links and search the text in both.",
        href: "#everything-in-one-place",
      },
      {
        title: "Open source",
        description:
          "Use Karakeep Cloud, or run the same app on your own server.",
        href: "#cloud-and-ownership",
      },
    ],
    intro: [
      "Raindrop.io and Karakeep overlap a lot. Both save links from the web, mobile, or browser extensions, keep permanent copies of pages, and search inside what you saved. Raindrop has an unlimited free plan and Pro at $28/year; Karakeep Cloud is $40/year.",
      "The main difference is what happens after you save. Karakeep automates filing with rules, pulls new posts in from RSS feeds, stores standalone notes, runs OCR on screenshots, and lets you self-host the same open-source app.",
      "If you prefer organizing links into collections by hand, Raindrop covers the basics well. If you want your library to organize itself and hold more than URLs, Karakeep goes further.",
    ],
    sources: [
      { label: "Raindrop.io pricing", href: "https://raindrop.io/pro/buy" },
      {
        label: "Raindrop.io limits",
        href: "https://help.raindrop.io/limitations",
      },
      {
        label: "Raindrop.io search",
        href: "https://help.raindrop.io/using-search",
      },
      { label: "Raindrop.io export", href: "https://help.raindrop.io/export" },
    ],
    table: [
      {
        feature: "What you can save",
        karakeep: "Links, standalone notes, images, and PDFs.",
        competitor:
          "Links, articles, images, videos, PDFs, and EPUBs. Notes attach to a bookmark.",
      },
      {
        feature: "Automation",
        karakeep:
          "Rules, RSS feed subscriptions, Smart Lists, and webhooks, all built in.",
        competitor:
          "Manual collections and filters. Automation runs through IFTTT, Zapier, Make, or n8n.",
      },
      {
        feature: "AI & search",
        karakeep:
          "AI tagging and summaries, full-text and semantic search, and OCR for images.",
        competitor:
          "On Pro: the Stella AI assistant (beta) and full-text search across pages, PDFs, EPUBs, and YouTube transcripts. No image OCR.",
      },
      {
        feature: "Archiving",
        karakeep:
          "Full-page archives, screenshots, a broken-link list, and capture of logged-in pages from the extension.",
        competitor:
          "On Pro: permanent copies and a broken and duplicate link finder.",
      },
      {
        feature: "Reading & highlights",
        karakeep:
          "Reader view with saved progress, highlights, and offline reading on mobile.",
        competitor:
          "Article preview with adjustable font and theme, and highlights. Notes on highlights need Pro.",
      },
      {
        feature: "AI agents & API",
        karakeep: "MCP server, CLI, webhooks, REST API, and TypeScript SDK.",
        competitor:
          "REST API, official agent skills, and an MCP server on Pro.",
      },
      {
        feature: "Platforms",
        karakeep:
          "Web, iOS, Android, and Chrome, Firefox, and macOS Safari extensions. No desktop app.",
        competitor:
          "Web, macOS and Windows desktop apps, iOS, Android, and Chrome, Firefox, Safari, and Edge extensions.",
      },
      {
        feature: "Cloud pricing",
        karakeep:
          "Pro is $4/month or $40/year for 50,000 bookmarks and 50GB. The Free plan holds 10 bookmarks.",
        competitor:
          "Free plan with unlimited bookmarks and 100MB of uploads a month. Pro is $3/month or $28/year with 10GB a month.",
      },
      {
        feature: "Export & backups",
        karakeep: "JSON or HTML export anytime, plus scheduled backups.",
        competitor:
          "HTML, CSV, and TXT export on every plan. Daily backups on Pro.",
      },
      {
        feature: "Open source & self-hosting",
        karakeep:
          "AGPL-3.0. Self-host for free with Docker, with optional local AI through Ollama.",
        competitor:
          "The apps are open source. The backend is hosted by Raindrop only.",
      },
    ],
    deepDives: {
      heading: "Where Karakeep differs from Raindrop.io",
      sections: [
        {
          id: "automation",
          title: "Rules and RSS feeds do the filing",
          paragraphs: [
            "In Raindrop.io you save a link, pick a collection, and add tags, with help from its AI assistant on Pro. Anything more automatic goes through an outside service such as IFTTT or Zapier.",
            "Karakeep has this built in. A rule runs when a bookmark arrives and can tag it, add it to a list, or download a full-page archive, based on its URL, title, tags, type, or source. RSS feeds bring new posts from blogs, subreddits, or YouTube channels into the same library, where the same rules apply.",
            "You can also save any search as a Smart List that updates as bookmarks arrive.",
          ],
          ruleExample: {
            title: "Route dev links and feeds",
            subtitle: "GitHub repos and RSS posts land in your queue.",
            trigger: "A bookmark is added",
            conditions: [
              { icon: "link", label: "URL contains", value: "github.com" },
              {
                combinator: "OR",
                icon: "rss",
                label: "Bookmark source is",
                value: "RSS",
              },
            ],
            actions: [
              { icon: "tag", label: "Add tag", value: "dev" },
              { icon: "list", label: "Add to list", value: "To Read" },
              { icon: "archive", label: "Download full-page archive" },
            ],
          },
          queryExamples: {
            title: "Example Smart Lists",
            items: [
              {
                query: "source:rss age:<7d -is:archived",
                description: "Unarchived RSS saves from the last 7 days",
              },
              {
                query: "is:fav and (list:reading or #work)",
                description: "Favourites in Reading or tagged #work",
              },
              {
                query: "has:notes -has:highlights",
                description: "Saves with notes but no highlights yet",
              },
              {
                query: "is:broken",
                description: "Links that failed to load",
              },
            ],
          },
        },
        {
          id: "everything-in-one-place",
          title: "Notes and screenshots are searchable too",
          paragraphs: [
            "Raindrop is built around bookmarks and uploaded files. A note belongs to a bookmark, and text inside an image isn't searchable.",
            "In Karakeep a note can stand on its own, so a code snippet or a half-formed idea sits in the same feed as your links. Screenshots and photos go through OCR, which means a search for a phrase can turn up an article, a note, and an image together.",
          ],
          media: {
            src: "/demos/fts-search.gif",
            alt: "Screen recording of Karakeep instant full-text search matching phrases inside saved article content as you type",
            caption:
              'Typing "peace memorial" or "chashu" matches text inside saved pages.',
            width: 1020,
            height: 646,
          },
        },
        {
          id: "cloud-and-ownership",
          title: "Open source, with a hosted option",
          paragraphs: [
            "Raindrop publishes the source of its apps, but the service behind them runs only on Raindrop's servers.",
            "Karakeep Cloud gives you the hosted version with nothing to maintain, backed by an open-source app. You can export your library or move to your own server later, and a self-hosted install can use a local model through Ollama so tagging never leaves your machine.",
          ],
        },
      ],
    },
    whenKarakeepFits: {
      title: "When Karakeep fits better",
      points: [
        "You want new saves tagged, filed, and archived by rules instead of by hand.",
        "You follow RSS feeds and want new posts to land next to your bookmarks.",
        "Your library includes plain notes and screenshots you need to search.",
        "You want to self-host, or to keep AI tagging on your own hardware.",
      ],
    },
    whenCompetitorFits: {
      title: "When Raindrop.io fits better",
      points: [
        "You want a free plan with unlimited bookmarks. Karakeep Cloud's Free plan stops at 10.",
        "Raindrop Pro at $28/year covers what you need.",
        "You use a macOS or Windows desktop app every day. Karakeep doesn't have one.",
        "Visual collections, custom icons, and the moodboard view are how you browse.",
        "You want a duplicate finder built in.",
      ],
    },
    migration: {
      title: "How to move from Raindrop.io to Karakeep",
      intro:
        "Raindrop exports on every plan, and Karakeep imports its HTML file directly.",
      formatLabel: "Raindrop HTML export",
      steps: [
        "In Raindrop.io, open Settings → Backups, create a new backup, and download it as HTML. To move one collection, open it and choose Export → HTML.",
        "In Karakeep, open Settings → Import / export and choose Browser bookmarks (HTML).",
        "Upload the .html file. Karakeep imports your bookmarks and creates lists from your collections.",
      ],
      preserves:
        "URLs, titles, save dates, tags, and collection paths. Highlights and uploaded files aren't part of the HTML file.",
    },
    faqs: [
      {
        question: "How does Raindrop.io pricing compare to Karakeep Cloud?",
        answer:
          "Raindrop Pro is $28/year and Karakeep Cloud Pro is $40/year, which includes 50GB of storage, AI tagging, rules, RSS feeds, standalone notes, and screenshot OCR. Raindrop also offers an unlimited free plan, while Karakeep Cloud's Free plan holds 10 bookmarks to try it out and self-hosting is free.",
      },
      {
        question: "What does Karakeep do that Raindrop.io doesn't?",
        answer:
          "It does the filing for you. Rules tag, list, and archive new saves as they arrive, and RSS feeds bring posts in on their own. It also keeps plain notes, reads the text in screenshots, and is open source, so you can host it yourself.",
      },
      {
        question: "What does Raindrop.io do better than Karakeep?",
        answer:
          "It has a generous free plan, a lower Pro price, desktop apps for macOS and Windows, and more ways to browse visually, including a moodboard view and custom collection icons.",
      },
      {
        question: "Do I have to self-host Karakeep?",
        answer:
          "No. Karakeep Cloud is the hosted version, with nothing to install. Self-hosting is there if you want it.",
      },
      {
        question: "Can I import my Raindrop.io bookmarks into Karakeep?",
        answer:
          "Yes. Export your library as HTML from Settings → Backups in Raindrop, then upload it in Karakeep under Settings → Import / export → Browser bookmarks (HTML). Tags and collections come across.",
      },
    ],
  },
  {
    slug: "pocket",
    name: "Pocket",
    status: "shutdown",
    statusBadge: "Shut down in 2025",
    metaTitle: "Karakeep vs. Pocket: Pocket Alternative & CSV Importer",
    metaDescription:
      "Mozilla shut Pocket down in 2025. If you kept your export, here is how to import it into Karakeep, what transfers, and how the reading experience compares.",
    hubTagline:
      "Mozilla shut Pocket down in 2025. If you kept your export, Karakeep imports it and gives you a reader view, highlights, and offline reading.",
    hubQuickFact: "Shut down July 2025 · Exports closed Nov 2025",
    hubImportBadge: "Pocket CSV importer",
    h1: "Karakeep vs. Pocket",
    subtitle:
      "Pocket is gone. If you kept your export, here is how to bring it into Karakeep and what reading there is like.",
    heroHighlights: [
      {
        title: "Import your Pocket export",
        description:
          "Upload the CSV from your export. Links, tags, archive status, and save dates come across.",
        href: "#migration-heading",
      },
      {
        title: "A familiar way to read",
        description:
          "Reader view, highlights, and offline reading on iOS and Android.",
        href: "#reading-experience",
      },
      {
        title: "Harder to lose again",
        description:
          "Karakeep is open source, with exports and backups, so your library doesn't depend on one company.",
        href: "#cloud-and-ownership",
      },
    ],
    intro: [
      "Pocket started in 2007 as Read It Later, and it was one of the first apps to make saving an article for later a habit. Mozilla announced its shutdown on May 22, 2025, turned the apps off on July 8, 2025, and closed exports on November 12, 2025.",
      "If you downloaded your Pocket export before that date, Karakeep can import your links, titles, tags, archive status, and save dates directly from the CSV.",
      "Karakeep is built on the same idea: save it now, and read it when you have time, in a quiet reader view that works offline. It then goes further than Pocket did, keeping your articles alongside regular bookmarks, notes, images, and PDFs, with search across the text of all of them.",
    ],
    sources: [
      {
        label: "Mozilla: Pocket's shutdown",
        href: "https://support.mozilla.org/en-US/kb/future-of-pocket",
      },
      {
        label: "Mozilla: exporting your Pocket list",
        href: "https://support.mozilla.org/en-US/kb/exporting-your-pocket-list",
      },
    ],
    replacementHighlights: {
      heading: "What will feel familiar, and what is new",
      keptTitle: "Familiar from Pocket",
      keptPoints: [
        "A reader view that remembers your place",
        "Offline reading on iOS and Android",
        "Highlights, with no cap",
        "Full-text search and saved copies, which Pocket kept for Premium",
        "Saving from a browser extension or the share sheet",
        "Tags and an archive",
      ],
      addedTitle: "New in Karakeep",
      addedPoints: [
        "Notes, images, and PDFs next to your articles",
        "AI tagging and summaries",
        "RSS feeds, and rules that file new saves",
        "Lists you can nest or share",
        "JSON and HTML export, plus scheduled backups",
        "An open-source app you can host yourself",
      ],
    },
    deepDives: {
      heading: "What reading in Karakeep is like",
      sections: [
        {
          id: "reading-experience",
          title: "A quiet reader view, on the web and offline",
          paragraphs: [
            "Most people used Pocket for one thing: a calm place to catch up on long reads, with no ads or popups, that also worked on a plane.",
            "Karakeep's reader view does the same job. It remembers how far you got, lets you highlight in several colours, and works offline in the iOS and Android apps.",
          ],
          media: {
            src: "/screenshots/reader-view.webp",
            alt: "Karakeep reader view showing a saved article with reading progress bar and highlighted passage",
            caption:
              "The reader view remembers where you left off and keeps your highlights.",
            width: 1950,
            height: 1422,
          },
        },
        {
          id: "search-and-archiving",
          title: "Search the article text, and keep a copy",
          paragraphs: [
            "In Pocket, full-text search and the Permanent Library were Premium features, and the saved copies went away with the service.",
            "Karakeep searches the full text of everything you save as you type. It can also keep a full-page archive and a screenshot of each article, so a page that later disappears is still readable.",
          ],
          media: {
            src: "/demos/fts-search.gif",
            alt: "Screen recording of Karakeep instant full-text search matching words inside saved article bodies",
            caption:
              "Search matches words inside the article, not just titles.",
            width: 1020,
            height: 646,
          },
        },
        {
          id: "cloud-and-ownership",
          title: "Your reading list stays yours",
          paragraphs: [
            "Pocket's closure showed the risk of keeping years of reading in a closed service.",
            "With Karakeep Cloud you get a hosted app that works right away, backed by an open-source codebase. You can export your library as JSON or HTML at any time, schedule backups, or run the same app on your own server.",
          ],
        },
      ],
    },
    whenKarakeepFits: {
      title: "Why Karakeep suits former Pocket users",
      points: [
        "It imports the Pocket CSV directly, with tags, archive status, and save dates.",
        "The reading basics are covered: reader view, highlights, and offline reading on mobile.",
        "It also holds the notes, screenshots, and PDFs Pocket had no place for.",
      ],
    },
    whenCompetitorFits: {
      title: "What to know before you switch",
      points: [
        "You need an export downloaded before November 12, 2025. Pocket's servers are closed, so a library that wasn't exported can't be recovered.",
        "Pocket highlights and archived copies don't transfer.",
        "Karakeep doesn't include text-to-speech.",
      ],
    },
    migration: {
      title: "How to import your Pocket export into Karakeep",
      intro: "Karakeep reads the CSV files inside the export Pocket gave you.",
      formatLabel: "Pocket CSV importer",
      steps: [
        "Unzip the Pocket export you downloaded to get its CSV file or files.",
        "In Karakeep, open Settings → Import / export and select Pocket (.csv).",
        "Upload the CSV. Karakeep adds the links to a list for the import and starts fetching each page.",
      ],
      preserves:
        "URLs, titles, tags, archive status, and the dates you saved each link. Highlights and Pocket's saved copies don't transfer.",
      note: "Pocket closed exports on November 12, 2025. You need an export downloaded before that date.",
    },
    faqs: [
      {
        question: "Can I still import my Pocket list into Karakeep?",
        answer:
          "Yes, if you downloaded your Pocket export before November 12, 2025. Unzip it and upload the CSV under Settings → Import / export → Pocket (.csv).",
      },
      {
        question: "Does Karakeep keep my Pocket tags and save dates?",
        answer:
          "Yes. The importer keeps URLs, titles, tags, archive status, and save dates.",
      },
      {
        question: "Do my Pocket highlights and saved articles transfer?",
        answer:
          "No. Pocket's export CSV only includes links and tags, so highlights and Pocket's saved copies don't transfer.",
      },
      {
        question: "Do I need a server to use Karakeep?",
        answer:
          "No. Karakeep Cloud is hosted for you, at $4/month or $40/year after a Free plan that holds 10 bookmarks. Self-hosting with Docker is free.",
      },
    ],
  },
  {
    slug: "omnivore",
    name: "Omnivore",
    status: "shutdown",
    statusBadge: "Hosted app closed in 2024",
    metaTitle: "Karakeep vs. Omnivore: Omnivore Alternative & JSON Importer",
    metaDescription:
      "Omnivore's hosted app closed in November 2024. Here is how to import your Omnivore export into Karakeep, what transfers, and how rules and RSS feeds compare.",
    hubTagline:
      "Omnivore's hosted app closed in 2024. Karakeep imports your export and has its own rules, RSS feeds, and saved searches.",
    hubQuickFact: "Hosted app closed Nov 2024 · Team joined ElevenLabs",
    hubImportBadge: "Omnivore JSON importer",
    h1: "Karakeep vs. Omnivore",
    subtitle:
      "Omnivore's hosted app closed in November 2024. Here is how to import your export into Karakeep and rebuild the rules and feeds you relied on.",
    heroHighlights: [
      {
        title: "Import your Omnivore export",
        description:
          "Upload the metadata files. Links, labels, save dates, and archived state come across.",
        href: "#migration-heading",
      },
      {
        title: "Rules, feeds, and saved searches",
        description:
          "Rebuild your triage with a rule engine, RSS feeds, and Smart Lists.",
        href: "#rules-and-rss",
      },
      {
        title: "Hosted, or on your own server",
        description:
          "Use Karakeep Cloud with no setup, or self-host the same app with Docker.",
        href: "#cloud-and-docker",
      },
    ],
    intro: [
      "Omnivore's team joined ElevenLabs in October 2024, and the hosted app at omnivore.app closed that November. The open-source project is still maintained, but only as something you host yourself.",
      "Karakeep imports the metadata files from your Omnivore export: links, titles, labels, save dates, and archived state. Rules, feed subscriptions, and highlights don't transfer, so you set those up again.",
      "What Karakeep offers in return is a hosted service with the same kind of workflow: rules, RSS feeds, and saved searches.",
    ],
    sources: [
      {
        label: "ElevenLabs: Omnivore joins ElevenLabs",
        href: "https://elevenlabs.io/blog/omnivore-joins-elevenlabs",
      },
      {
        label: "Omnivore on GitHub",
        href: "https://github.com/omnivore-app/omnivore",
      },
    ],
    table: [
      {
        feature: "Status",
        karakeep: "Actively developed, with a hosted service.",
        competitor:
          "Hosted service closed in November 2024. The open-source project is still maintained for self-hosting.",
      },
      {
        feature: "Rules, feeds & triage",
        karakeep:
          "Rule engine, RSS feeds, Smart Lists, and a search query language.",
        competitor:
          "Rules, RSS feeds, labels, a search query language, and a newsletter inbox.",
      },
      {
        feature: "Reading",
        karakeep:
          "Reader view with highlights and notes, and offline reading on mobile. No text-to-speech.",
        competitor:
          "Reader view with highlights and notes, PDFs, and text-to-speech on iOS.",
      },
      {
        feature: "What you can save",
        karakeep: "Links, standalone notes, images, and PDFs.",
        competitor: "Articles, newsletters, RSS items, and PDFs.",
      },
      {
        feature: "Search & archiving",
        karakeep:
          "Full-text and semantic search, OCR for images, full-page archives, and screenshots.",
        competitor: "Full-text search over the saved article text.",
      },
      {
        feature: "Integrations",
        karakeep:
          "MCP server, CLI, webhooks, REST API, and a community Obsidian plugin.",
        competitor: "GraphQL API, webhooks, and Obsidian and Logseq plugins.",
      },
      {
        feature: "What transfers on import",
        karakeep:
          "Links, titles, labels, save dates, and archived state. Rules, feeds, and highlights don't.",
        competitor:
          "Needs the metadata files from an export made before the hosted service closed.",
      },
      {
        feature: "Hosting",
        karakeep:
          "Karakeep Cloud at $4/month or $40/year, or free self-hosting with Docker. AGPL-3.0.",
        competitor: "Self-hosting only, with Docker. Open source.",
      },
    ],
    deepDives: {
      heading: "Rebuilding an Omnivore workflow in Karakeep",
      sections: [
        {
          id: "rules-and-rss",
          title: "Rules, Smart Lists, and RSS feeds",
          paragraphs: [
            "People who stayed with Omnivore usually did so for its query language, labels, feeds, and rules. Most read-it-later apps don't have an equivalent.",
            "Karakeep does. RSS feeds bring posts in and skip duplicates. Rules use AND/OR conditions to tag, file, or archive whatever arrives. A Smart List is a saved search, and the query language filters by feed, source, age, tags, highlights, and more.",
          ],
          ruleExample: {
            title: "Triage feeds and essays",
            subtitle: "Long-form posts get tagged and archived automatically.",
            trigger: "A bookmark is added",
            conditions: [
              { icon: "rss", label: "Bookmark source is", value: "RSS" },
              {
                combinator: "OR",
                icon: "link",
                label: "URL contains",
                value: "substack.com",
              },
            ],
            actions: [
              { icon: "tag", label: "Add tag", value: "longform" },
              { icon: "list", label: "Add to list", value: "Reading Queue" },
              { icon: "archive", label: "Download full-page archive" },
            ],
          },
          queryExamples: {
            title: "Example Smart Lists",
            items: [
              {
                query: "source:rss -is:archived",
                description: "Unarchived articles from RSS feeds",
              },
              {
                query: "feed:Hackernews age:<7d",
                description: "Items from one feed in the past week",
              },
              {
                query: "has:highlights -is:archived",
                description: "Unarchived articles you have highlighted",
              },
              {
                query: "-is:tagged and -is:inlist",
                description: "Saves you haven't triaged yet",
              },
            ],
          },
        },
        {
          id: "reading-and-search",
          title: "Reading, notes, and getting highlights into Obsidian",
          paragraphs: [
            "The reader view puts the article next to its tags, lists, and your notes, and the mobile apps work offline.",
            "If you synced Omnivore into a notes app, a community plugin does the same for Obsidian. There is no Logseq plugin. Webhooks and the REST API are there if you would rather build your own sync.",
          ],
          readerMockup: {
            title: "Designing Durable Local-First Sync Engines",
            domain: "inkandswitch.com · 12 min read",
            readingProgress: "Reading progress · 62%",
            excerptBefore:
              "When sync state lives alongside the document, offline edits become ordinary writes rather than special cases.",
            highlightText:
              "Treat the local archive as the source of truth, and let background sync reconcile changes whenever the device reconnects.",
            excerptAfter:
              "This architecture keeps reading, annotating, and searching instant on mobile and desktop alike.",
            tags: ["#local-first", "#architecture", "#longform"],
            listName: "Reading Queue",
            note: "Great breakdown of CRDT vs. log-based sync. Pull highlights into Obsidian research note.",
            caption:
              "Reader view keeps your progress, highlights, tags, lists, and notes side by side.",
          },
        },
        {
          id: "cloud-and-docker",
          title: "Managed Cloud or self-hosted with Docker",
          paragraphs: [
            "Karakeep Cloud is a paid service ($4/month or $40/year), and subscriptions directly fund ongoing hosting and development.",
            "If you would rather host it yourself, Karakeep runs from a Docker Compose file, with guides for Kubernetes, Unraid, and TrueNAS.",
          ],
        },
      ],
    },
    whenKarakeepFits: {
      title: "Why Karakeep suits former Omnivore users",
      points: [
        "You want a hosted service again, not a server to look after.",
        "Your workflow ran on rules, feeds, and saved searches.",
        "You kept your export and want your links and labels back.",
        "You also save notes, images, and links you won't read end to end.",
      ],
    },
    whenCompetitorFits: {
      title: "What to know before you switch",
      points: [
        "You need the metadata files from an export made before the hosted app closed in November 2024.",
        "Rules, feed subscriptions, and highlights don't transfer.",
        "Karakeep has no newsletter inbox. Self-hosted Omnivore still does, and so does Readwise Reader.",
        "Karakeep has no text-to-speech.",
      ],
    },
    migration: {
      title: "How to import your Omnivore export into Karakeep",
      intro:
        "If you downloaded your Omnivore export before the hosted app closed, Karakeep imports its metadata files.",
      formatLabel: "Omnivore JSON importer",
      steps: [
        "Unzip your Omnivore export and find the metadata_*.json files.",
        "Import the files one at a time, or merge them first with jq: jq -r '.[]' metadata_*.json | jq -s > omnivore.json.",
        "In Karakeep, open Settings → Import / export, choose Omnivore (.json), and upload the file.",
      ],
      preserves:
        "URLs, titles, labels, save dates, and archived state. Rules, RSS subscriptions, and highlights don't transfer.",
      note: "The hosted Omnivore app closed in November 2024. You need an export made before then.",
    },
    faqs: [
      {
        question: "Can I use Karakeep without self-hosting?",
        answer:
          "Yes. Karakeep Cloud is hosted for you at $4/month or $40/year, after a Free plan that holds 10 bookmarks.",
      },
      {
        question: "Can I import my Omnivore export into Karakeep?",
        answer:
          "Yes. Open Settings → Import / export → Omnivore (.json) and upload the metadata_*.json files from your export, one at a time or merged into one file.",
      },
      {
        question: "Do my Omnivore highlights, rules, and feeds transfer?",
        answer:
          "No. The import brings in links, titles, labels, save dates, and archived state. You add feeds and rules again in Karakeep, and highlights start fresh.",
      },
      {
        question: "Does Karakeep have a newsletter inbox like Omnivore?",
        answer:
          "No. Karakeep subscribes to RSS feeds, and many newsletters publish one, but it has no email address to forward newsletters to.",
      },
    ],
  },
  {
    slug: "readwise-reader",
    name: "Readwise Reader",
    status: "active",
    metaTitle: "Karakeep vs. Readwise Reader: Readwise Reader Alternative",
    metaDescription:
      "Readwise Reader is a reading app. Karakeep is a bookmark manager with a reader inside. Compare what each saves, pricing, archiving, and how to import your library.",
    hubTagline:
      "Reader is the stronger reading app. Karakeep is a library for links, notes, and screenshots, at about half the price.",
    hubQuickFact: "Reader only from $7.99/mo · Hosted only",
    hubImportBadge: "Readwise CSV importer",
    h1: "Karakeep vs. Readwise Reader",
    subtitle:
      "Readwise Reader is built for reading. Karakeep is built for keeping everything you save. Here is how to tell which one you need.",
    heroHighlights: [
      {
        title: "More than a reading queue",
        description:
          "Links, notes, screenshots, and PDFs in one library, including things you never plan to read in full.",
        href: "#mixed-library",
      },
      {
        title: "Full-page archives and rules",
        description:
          "Keep a copy of the page as it looked, and let rules file new saves.",
        href: "#archiving-and-automation",
      },
      {
        title: "$4 a month",
        description:
          "One plan, against $7.99/month billed yearly for Reader only.",
        href: "#pricing-and-value",
      },
    ],
    intro: [
      "Readwise Reader is a reading app first. It takes in newsletters, EPUBs, and YouTube transcripts, reads articles aloud, and answers questions about a document with its built-in AI. With Full Readwise, your highlights also feed a daily spaced-repetition review. If that is how you read, it is hard to beat.",
      "Karakeep is a bookmark manager with a reader inside it. It keeps links, notes, screenshots, and PDFs in one library, saves a copy of the full page, and files new saves with rules. It costs $4/month, and it is open source.",
      "Pick Reader for a reading inbox. Pick Karakeep for a library you search more often than you read end to end.",
    ],
    sources: [
      { label: "Readwise pricing", href: "https://readwise.io/pricing" },
      {
        label: "Reader: adding content",
        href: "https://docs.readwise.io/reader/docs/faqs/adding-new-content",
      },
      {
        label: "Reader: exporting",
        href: "https://docs.readwise.io/reader/docs/faqs/exporting",
      },
    ],
    table: [
      {
        feature: "Cloud pricing",
        karakeep:
          "Pro is $4/month or $40/year for 50,000 bookmarks and 50GB. The Free plan holds 10 bookmarks.",
        competitor:
          "30-day trial, then Reader only at $7.99/month billed yearly ($8.99 monthly) or Full Readwise at $9.99/month billed yearly ($12.99 monthly).",
      },
      {
        feature: "What you can save",
        karakeep:
          "Links, articles, standalone notes, images, PDFs, and RSS feeds.",
        competitor:
          "Articles, newsletters sent to a Reader address, RSS feeds, PDFs, EPUBs, and YouTube videos with transcripts.",
      },
      {
        feature: "AI & search",
        karakeep:
          "AI tagging and summaries, full-text and semantic search, and OCR for images.",
        competitor:
          "Ghostreader AI for summaries, questions about a document, translation, custom prompts, and auto-tagging. Full-text search across your library.",
      },
      {
        feature: "Archiving",
        karakeep:
          "Full-page archives, screenshots, a broken-link list, and capture of logged-in pages from the extension.",
        competitor: "Saves a parsed copy of the article for reading.",
      },
      {
        feature: "Organizing",
        karakeep:
          "Rules, Smart Lists, nested lists, and lists shared with collaborators.",
        competitor:
          "Filtered views, shareable bundles, and a keyboard-driven inbox.",
      },
      {
        feature: "Reading & highlights",
        karakeep:
          "Reader view with saved progress, highlights, and offline reading on mobile.",
        competitor:
          "Keyboard-first reader with highlights and text-to-speech. Kindle, Kobo, and Apple Books highlight sync and Daily Review come with Full Readwise.",
      },
      {
        feature: "AI agents & API",
        karakeep: "MCP server, CLI, webhooks, REST API, and TypeScript SDK.",
        competitor: "MCP server, CLI, webhooks, REST API, and a ChatGPT app.",
      },
      {
        feature: "Platforms",
        karakeep:
          "Web, iOS, Android, and Chrome, Firefox, and macOS Safari extensions. No desktop app.",
        competitor:
          "Web, macOS and Windows desktop apps, iOS, Android, and Chrome, Firefox, and Safari extensions.",
      },
      {
        feature: "Export",
        karakeep:
          "JSON or HTML export, scheduled backups, and a community Obsidian plugin.",
        competitor:
          "CSV, OPML, and full-file export. Highlight sync to Obsidian, Notion, Roam, and Logseq comes with Full Readwise.",
      },
      {
        feature: "Open source & self-hosting",
        karakeep:
          "AGPL-3.0. Self-host for free with Docker, with optional local AI through Ollama.",
        competitor: "Proprietary. No self-hosting.",
      },
    ],
    deepDives: {
      heading: "Where Karakeep differs from Readwise Reader",
      sections: [
        {
          id: "mixed-library",
          title: "A library, with a reader inside it",
          paragraphs: [
            "Reader treats everything as a document to read, highlight, and archive. That suits essays and books. It suits a tool you want to remember, a recipe, or a screenshot of a receipt less well.",
            "Karakeep starts from the library. Saves show up as a grid of cards, a note can stand on its own, and text inside images is searchable. When a save is an article, it opens in a reader view with highlights and your place remembered.",
          ],
          media: {
            src: "/demos/library-dashboard.webp",
            alt: "Karakeep dashboard showing illustrated bookmarks, tags, nested lists, Smart Lists, and quick-save note composer",
            caption: "Articles, tools, notes, images, and PDFs in one library.",
            width: 1200,
            height: 760,
          },
        },
        {
          id: "archiving-and-automation",
          title: "A copy of the whole page, filed by rules",
          paragraphs: [
            "Reader saves a parsed copy of an article, which is what you want for reading. Karakeep can also keep the page as it looked, as a full-page archive and a screenshot, and the browser extension can capture pages behind a login.",
            "Rules then do the filing. A rule runs when a bookmark arrives and can tag it, add it to a list, or archive it. Lists can be shared with other people, who can add to them too.",
          ],
          ruleExample: {
            title: "Collect research papers",
            subtitle: "Papers and benchmarks get filed and archived on save.",
            trigger: "A bookmark is added",
            conditions: [
              { icon: "link", label: "URL contains", value: "arxiv.org" },
              {
                combinator: "OR",
                icon: "title",
                label: "Title contains",
                value: "benchmark",
              },
            ],
            actions: [
              { icon: "tag", label: "Add tag", value: "papers" },
              { icon: "list", label: "Add to list", value: "Reading Queue" },
              { icon: "archive", label: "Download full-page archive" },
            ],
          },
          queryExamples: {
            title: "Example Smart Lists",
            items: [
              {
                query: "is:link -is:archived age:<14d",
                description: "Unarchived links from the last two weeks",
              },
              {
                query: "has:highlights #postgres",
                description: "Highlighted saves tagged #postgres",
              },
              {
                query: "is:text or is:media",
                description: "Notes, screenshots, and PDFs",
              },
              {
                query: "is:broken",
                description: "Links that failed to load",
              },
            ],
          },
        },
        {
          id: "pricing-and-value",
          title: "Pricing",
          paragraphs: [
            "Karakeep Cloud Pro is one plan at $4/month or $40/year. Reader only is $7.99/month billed yearly, and Full Readwise, which adds highlight sync and Daily Review, is $9.99.",
            "The higher price buys reading features Karakeep doesn't have. Whether it is worth it comes down to whether you would use them.",
          ],
          miniTable: {
            competitorColumn: "Readwise Reader",
            rows: [
              {
                feature: "Monthly billing",
                karakeep: "$4/month",
                competitor: "$8.99 (Reader only) or $12.99 (Full Readwise)",
              },
              {
                feature: "Annual billing",
                karakeep: "$40/year",
                competitor:
                  "$7.99/month (Reader only) or $9.99/month (Full Readwise), billed yearly",
              },
              {
                feature: "Free option",
                karakeep:
                  "Free plan that holds 10 bookmarks, or free self-hosting",
                competitor: "30-day trial",
              },
            ],
          },
        },
      ],
    },
    whenKarakeepFits: {
      title: "When Karakeep fits better",
      points: [
        "You save tools, references, notes, and screenshots as much as articles.",
        "You want a copy of the page as it looked, not only its text.",
        "You want rules to file new saves, or lists you can share and edit with others.",
        "You would rather pay $4/month, or self-host for free.",
      ],
    },
    whenCompetitorFits: {
      title: "When Readwise Reader fits better",
      points: [
        "You read newsletters, EPUBs, and long PDFs in one keyboard-driven inbox.",
        "You want Kindle, Kobo, or Apple Books highlights in a daily review.",
        "You need highlights to sync to Obsidian, Notion, Roam, or Logseq automatically.",
        "You listen to articles, or ask questions about a document as you read.",
      ],
    },
    migration: {
      title: "How to move from Readwise Reader to Karakeep",
      intro:
        "Karakeep imports the CSV that Reader exports, which covers your saved documents.",
      formatLabel: "Readwise Reader CSV importer",
      steps: [
        "In Reader, open your Account profile, and under Export account data choose Export Library as CSV. You can also run Generate CSV export from the command palette.",
        "In Karakeep, open Settings → Import / export and choose Readwise Reader (.csv).",
        "Upload the CSV. Karakeep adds the documents to a list for the import and starts fetching each page.",
      ],
      preserves:
        "URLs, titles, document tags, archive status, and save dates, for documents that have a URL. Feed items, documents without a URL, notes, and highlights don't transfer.",
    },
    faqs: [
      {
        question: "How does Karakeep Cloud pricing compare to Readwise Reader?",
        answer:
          "Karakeep Cloud Pro is $4/month or $40/year. Reader only is $7.99/month billed yearly, or $8.99 monthly, and Full Readwise is $9.99/month billed yearly, or $12.99 monthly. Self-hosting Karakeep is free.",
      },
      {
        question:
          "Does Karakeep support EPUBs and email newsletters like Readwise Reader?",
        answer:
          "No. Karakeep saves links, articles, notes, images, PDFs, and RSS feeds. It has no EPUB reader and no address to send newsletters to. Reader is the better choice if those are central to how you read.",
      },
      {
        question: "Do my Readwise highlights and notes transfer?",
        answer:
          "No. The import covers saved documents that have a URL, with their titles, tags, archive status, and save dates.",
      },
      {
        question: "Can I import my Readwise Reader library into Karakeep?",
        answer:
          "Yes. Export your library as CSV from Reader, then upload it in Karakeep under Settings → Import / export → Readwise Reader (.csv).",
      },
    ],
  },
  {
    slug: "mymind",
    name: "mymind",
    status: "active",
    metaTitle: "Karakeep vs. mymind: mymind Alternative",
    metaDescription:
      "mymind and Karakeep both tag what you save with AI. Compare organization, pricing, reading, export, and self-hosting, and see how to import your mymind cards.",
    hubTagline:
      "Both tag what you save with AI. mymind has no folders by design. Karakeep adds lists, rules, and self-hosting at a lower price.",
    hubQuickFact: "mymind Guest + $4.99–$12.99/mo plans · Hosted only",
    hubImportBadge: "mymind CSV importer",
    h1: "Karakeep vs. mymind",
    subtitle:
      "Both are visual libraries that tag things for you. mymind goes without folders on purpose. Karakeep lets you add structure when you want it.",
    heroHighlights: [
      {
        title: "One plan",
        description:
          "AI tagging, OCR, reader view, and page archives for $4/month.",
        href: "#one-price",
      },
      {
        title: "Lists and rules when you want them",
        description:
          "Start with AI tags alone. Add lists, shared lists, and rules later.",
        href: "#organization-and-search",
      },
      {
        title: "Self-host with local AI",
        description:
          "Karakeep is open source, and a self-hosted install can tag with a local model.",
        href: "#cloud-and-ownership",
      },
    ],
    intro: [
      "mymind and Karakeep start from the same idea: save links, notes, and images into one visual space and let AI tag them, so you can find them later without filing anything. mymind does it with more polish. It recognizes products, books, and colors, and it has no folders by design.",
      "Karakeep differs in three ways. Lists, shared lists, and rules are there when you want structure. Reader view, AI summaries, and page archives are part of its $4/month plan, where mymind keeps them for its $12.99/month tier. And it is open source, so you can host it yourself.",
      "If a private, folder-free moodboard is what you are after, mymind is the better fit.",
    ],
    sources: [
      { label: "mymind pricing", href: "https://mymind.com/pricing" },
      {
        label: "mymind: supported browsers",
        href: "https://mymind.helpscoutdocs.com/article/71-what-browsers-does-mymind-support",
      },
      {
        label: "mymind: export",
        href: "https://mymind.helpscoutdocs.com/article/18-can-i-export",
      },
    ],
    table: [
      {
        feature: "Cloud pricing",
        karakeep:
          "Pro is $4/month or $40/year for 50,000 bookmarks and 50GB. The Free plan holds 10 bookmarks.",
        competitor:
          "The free Guest plan keeps your newest 100 cards open. Bookmarker is $4.99/month with no AI features. Student of Life is $7.99/month ($79/year) with AI tagging and OCR. Mastermind is $12.99/month ($129/year) and adds Reading Mode, AI summaries, and article backups.",
      },
      {
        feature: "What you can save",
        karakeep: "Links, notes, images, PDFs, and RSS feeds.",
        competitor:
          "Links, notes, images, quotes, colors, products, and PDFs. Video uploads on Mastermind.",
      },
      {
        feature: "AI & search",
        karakeep:
          "AI tagging and summaries, full-text and semantic search, and OCR for images.",
        competitor:
          "AI tagging, image OCR, and search by color or brand. AI summaries and the PDF analyzer are on Mastermind.",
      },
      {
        feature: "Organizing",
        karakeep: "Tags, nested lists, shared lists, Smart Lists, and rules.",
        competitor:
          "No folders or collections by design. Smart Spaces group cards for you. No shared spaces.",
      },
      {
        feature: "Reading & archiving",
        karakeep:
          "Reader view with highlights and offline reading on mobile, full-page archives, and screenshots.",
        competitor: "Reading Mode and article backups on Mastermind.",
      },
      {
        feature: "AI agents & API",
        karakeep: "MCP server, CLI, webhooks, REST API, and TypeScript SDK.",
        competitor: "An API and MCP, both in beta.",
      },
      {
        feature: "Platforms",
        karakeep:
          "Web, iOS, Android, and Chrome, Firefox, and macOS Safari extensions. No desktop app.",
        competitor:
          "Web, a macOS app, iOS, Android, and Chrome, Safari, and Edge extensions. No officially supported Firefox extension.",
      },
      {
        feature: "Export",
        karakeep:
          "JSON or HTML export from any browser, plus scheduled backups.",
        competitor:
          "Export my mind downloads a CSV plus your image and PDF files. It needs desktop Chrome or Edge.",
      },
      {
        feature: "Open source & self-hosting",
        karakeep:
          "AGPL-3.0. Self-host for free with Docker, with optional local AI through Ollama.",
        competitor: "Proprietary. No self-hosting.",
      },
    ],
    deepDives: {
      heading: "Where Karakeep differs from mymind",
      sections: [
        {
          id: "organization-and-search",
          title: "Structure when you want it",
          paragraphs: [
            "mymind leaves out folders, collections, and shared spaces on purpose. That is freeing for a moodboard. It gets in the way when you want a trip list shared with a partner, or a reading queue kept apart from everything else.",
            "Karakeep works the same way on day one: drop something in and AI tags it. Later you can add nested lists, share a list with someone, or write a rule that files new saves for you.",
          ],
          media: {
            src: "/demos/library-dashboard.webp",
            alt: "Karakeep masonry library showing illustrated cards, AI tags, nested lists, Smart Lists, and quick-save note composer",
            caption:
              "A visual library with AI tags, plus lists when you want them.",
            width: 1200,
            height: 760,
          },
        },
        {
          id: "one-price",
          title: "Pricing",
          paragraphs: [
            "mymind's free Guest plan keeps your newest 100 cards open. Its paid plans add features in steps: Bookmarker has no AI features, Student of Life adds AI tagging and OCR, and Mastermind adds Reading Mode, AI summaries, and article backups.",
            "Karakeep Cloud has one paid plan. Its free plan is smaller than mymind's, at 10 bookmarks, and is there to let you try the app.",
          ],
          miniTable: {
            competitorColumn: "mymind",
            rows: [
              {
                feature: "AI tagging and image OCR",
                karakeep: "$4/month ($40/year)",
                competitor: "$7.99/month ($79/year) on Student of Life",
              },
              {
                feature: "Reader view, AI summaries, and archiving",
                karakeep: "Same plan",
                competitor: "$12.99/month ($129/year) on Mastermind",
              },
              {
                feature: "Free option",
                karakeep:
                  "Free plan that holds 10 bookmarks, or free self-hosting",
                competitor: "Guest plan with your newest 100 cards open",
              },
            ],
          },
        },
        {
          id: "reading",
          title: "Reading what you saved",
          paragraphs: [
            "Saved articles open in a reader view that remembers your place and keeps your highlights and notes next to the text. Karakeep can also keep a full-page archive of the original.",
          ],
          readerMockup: {
            title: "The Art of Risograph Printing and Spot Color",
            domain: "stencil.wiki · 7 min read",
            readingProgress: "Reading progress · 45%",
            excerptBefore:
              "Unlike CMYK offset printing, risograph machines lay down one soy-based spot ink drum at a time.",
            highlightText:
              "Slight misregistration between fluorescent pink and federal blue layers gives risograph posters their unmistakable depth.",
            excerptAfter:
              "Keep archived copies and colour notes right next to the saved source so design references never disappear.",
            tags: ["#printmaking", "#graphic-design", "#color"],
            listName: "Design Inspiration",
            note: "Reference palette for Q2 landing illustrations. Check soy ink overlays.",
            caption:
              "Reader view with highlights, tags, lists, and notes side by side.",
          },
        },
        {
          id: "cloud-and-ownership",
          title: "Self-hosting and local AI",
          paragraphs: [
            "mymind is a hosted, closed-source service. Karakeep Cloud is hosted too, but the app behind it is open source. If you host it yourself, you can point it at a local model through Ollama, and tagging and summaries then run on your own hardware.",
          ],
        },
      ],
    },
    whenKarakeepFits: {
      title: "When Karakeep fits better",
      points: [
        "You want lists, shared lists, or rules on top of AI tagging.",
        "You use Firefox.",
        "You want reader view, summaries, and page archives without paying for the top tier.",
        "You want to self-host, or to keep AI tagging on your own hardware.",
      ],
    },
    whenCompetitorFits: {
      title: "When mymind fits better",
      points: [
        "You browse visually, by color, and like being shown old saves at random.",
        "You want a private space with no folders and no sharing.",
        "You save products and books and like how mymind formats them.",
        "You want a native macOS app.",
      ],
    },
    migration: {
      title: "How to move from mymind to Karakeep",
      intro:
        "Karakeep imports the cards.csv file from a mymind export, which holds your links, notes, and tags.",
      formatLabel: "mymind CSV importer",
      steps: [
        "In mymind, on desktop Chrome or Edge, open your Account page from the cog icon and click Export my mind. The download includes cards.csv.",
        "In Karakeep, open Settings → Import / export and choose mymind (.csv).",
        "Upload cards.csv.",
      ],
      preserves:
        "Links, standalone notes, titles, tags, and creation dates. Cards with a URL import as links.",
      note: "mymind exports images and PDFs as separate files. The CSV import doesn't pick those up, so upload the ones you want to keep.",
    },
    faqs: [
      {
        question: "How does Karakeep Cloud pricing compare to mymind?",
        answer:
          "Karakeep Cloud Pro is $4/month or $40/year. On mymind, AI tagging and OCR start at $7.99/month with Student of Life, and Reading Mode, AI summaries, and article backups need Mastermind at $12.99/month. mymind's free Guest plan is larger than Karakeep's: your newest 100 cards stay open, against 10 bookmarks.",
      },
      {
        question: "What does mymind do that Karakeep doesn't?",
        answer:
          "It formats products, books, and other card types on its own, searches by color, resurfaces old saves, and has a native macOS app. Karakeep puts its effort into search, lists, and rules instead.",
      },
      {
        question: "Can I import my mymind cards into Karakeep?",
        answer:
          "Links and notes, yes. Export from mymind, then upload cards.csv in Karakeep under Settings → Import / export → mymind (.csv). Images and PDFs need to be uploaded separately.",
      },
      {
        question: "Can Karakeep's AI run on my own machine?",
        answer:
          "If you self-host, yes. Karakeep can use a local model through Ollama for tagging and summaries. On Karakeep Cloud, AI works without any setup.",
      },
    ],
  },
  {
    slug: "instapaper",
    name: "Instapaper",
    status: "active",
    metaTitle: "Karakeep vs. Instapaper: Instapaper Alternative",
    metaDescription:
      "Instapaper is a quiet article queue. Karakeep is a library with a reader view inside. Compare reading, search, pricing, and how to import your Instapaper articles.",
    hubTagline:
      "Instapaper is the simpler article queue, with a free plan. Karakeep keeps notes, screenshots, and bookmarks next to your reading.",
    hubQuickFact: "Instapaper Free + Premium ($59.99/yr) · Hosted only",
    hubImportBadge: "Instapaper CSV importer",
    h1: "Karakeep vs. Instapaper",
    subtitle:
      "Instapaper is a quiet place to read articles. Karakeep is a library for everything you save, with a reader view inside.",
    heroHighlights: [
      {
        title: "More than articles",
        description:
          "Notes, screenshots, and bookmarks you won't read end to end live next to your reading list.",
        href: "#beyond-an-article-queue",
      },
      {
        title: "Tags and filing without folders",
        description:
          "AI tags new saves, and rules and RSS feeds keep the queue filled and sorted.",
        href: "#automation",
      },
      {
        title: "Search and copies included",
        description:
          "Full-text search and archived copies are part of the $4/month plan.",
        href: "#pricing-and-features",
      },
    ],
    intro: [
      "Instapaper does one thing well: it strips an article down to clean text so you can read it later. Its free plan saves unlimited articles, and it can send a digest to your Kindle, read articles aloud, and speed-read them.",
      "Karakeep has a similar reader view, with highlights and offline reading on mobile, inside a broader library. It also keeps notes, screenshots, and bookmarks you never plan to read end to end, tags them with AI, and searches all of it. Full-text search and archived copies need Instapaper Premium ($5.99/month). In Karakeep they are part of the $4/month plan.",
      "If all you want is an article queue, Instapaper's free plan is hard to argue with.",
    ],
    sources: [
      {
        label: "Instapaper Premium",
        href: "https://www.instapaper.com/premium",
      },
      {
        label: "Instapaper: export",
        href: "https://www.instapaper.com/docs/account/export-and-download",
      },
    ],
    table: [
      {
        feature: "Cloud pricing",
        karakeep:
          "Pro is $4/month or $40/year for 50,000 bookmarks and 50GB. The Free plan holds 10 bookmarks.",
        competitor:
          "Free plan with unlimited articles. Premium is $5.99/month or $59.99/year and adds full-text search, permanent copies, and unlimited highlights and notes.",
      },
      {
        feature: "What you can save",
        karakeep:
          "Articles, links, standalone notes, images, PDFs, and RSS feeds.",
        competitor:
          "Articles, web pages, and videos. PDFs and file uploads on Premium.",
      },
      {
        feature: "Reading",
        karakeep:
          "Reader view with saved progress, highlights, and offline reading on mobile. No text-to-speech.",
        competitor:
          "Minimal reader with offline reading, speed reading, and text-to-speech. Kindle digests and AI voices are on Premium. The free plan allows 5 highlights a month.",
      },
      {
        feature: "Search & archiving",
        karakeep:
          "Full-text and semantic search, OCR for images, full-page archives, and screenshots.",
        competitor:
          "On Premium: full-text search and permanent copies of article text.",
      },
      {
        feature: "Organizing",
        karakeep:
          "AI tagging, rules, RSS feeds, Smart Lists, and shared lists.",
        competitor: "Folders and tags you apply yourself, plus AI summaries.",
      },
      {
        feature: "AI agents & API",
        karakeep: "MCP server, CLI, webhooks, REST API, and TypeScript SDK.",
        competitor: "REST API, and an MCP server on Premium.",
      },
      {
        feature: "Platforms",
        karakeep:
          "Web, iOS, Android, and Chrome, Firefox, and macOS Safari extensions.",
        competitor:
          "Web, a macOS app, iOS, Android, and Chrome, Firefox, and Safari extensions. Also sends to Kindle and Kobo.",
      },
      {
        feature: "Export",
        karakeep: "JSON or HTML export anytime, plus scheduled backups.",
        competitor: "CSV export on every plan.",
      },
      {
        feature: "Open source & self-hosting",
        karakeep:
          "AGPL-3.0. Self-host for free with Docker, with optional local AI through Ollama.",
        competitor: "Proprietary. No self-hosting.",
      },
    ],
    deepDives: {
      heading: "Where Karakeep differs from Instapaper",
      sections: [
        {
          id: "beyond-an-article-queue",
          title: "A reader view inside a bigger library",
          paragraphs: [
            "Instapaper is built for one job, and a note to yourself, a screenshot, or a link you only want to keep doesn't have a natural place in it.",
            "Karakeep keeps that reading experience. Articles open in a clean reader view that remembers your place, and the mobile apps work offline. Notes, screenshots, PDFs, and regular links live in the same searchable library.",
          ],
          media: {
            src: "/screenshots/reader-view.webp",
            alt: "Karakeep distraction-free reader view showing a saved article with reading progress indicator and green highlight",
            caption: "Reader view with saved progress and highlights.",
            width: 1950,
            height: 1422,
          },
        },
        {
          id: "automation",
          title: "Tags and filing without folders",
          paragraphs: [
            "In Instapaper you move articles into folders and tag them yourself. Karakeep tags and summarizes each save with AI, and a rule can add it to a list or archive it as it arrives. RSS feeds can fill the queue for you.",
          ],
          ruleExample: {
            title: "Build a weekend reading list",
            subtitle:
              "Essays and feeds get queued and preserved automatically.",
            trigger: "A bookmark is added",
            conditions: [
              { icon: "link", label: "URL contains", value: "paulgraham.com" },
              {
                combinator: "OR",
                icon: "rss",
                label: "Bookmark source is",
                value: "RSS",
              },
            ],
            actions: [
              { icon: "tag", label: "Add tag", value: "essays" },
              { icon: "list", label: "Add to list", value: "Weekend Reading" },
              { icon: "archive", label: "Download full-page archive" },
            ],
          },
          queryExamples: {
            title: "Example Smart Lists",
            items: [
              {
                query: "is:link -is:archived age:<7d",
                description: "Unarchived links from the last 7 days",
              },
              {
                query: "has:highlights",
                description: "Every article you highlighted",
              },
              {
                query: "is:fav and (#essays or list:reading)",
                description: "Favourite essays and reading-list saves",
              },
              {
                query: "is:text",
                description: "All standalone notes",
              },
            ],
          },
        },
        {
          id: "pricing-and-features",
          title: "Pricing",
          paragraphs: [
            "Instapaper's free plan is the better deal if you only save articles. The comparison changes once you want search inside articles or permanent copies, which need Premium.",
          ],
          miniTable: {
            competitorColumn: "Instapaper Premium",
            rows: [
              {
                feature: "Price",
                karakeep: "$4/month or $40/year",
                competitor: "$5.99/month or $59.99/year",
              },
              {
                feature: "Search",
                karakeep: "Full-text and semantic search, and OCR for images",
                competitor: "Full-text search",
              },
              {
                feature: "Saved copies",
                karakeep: "Full-page archives and screenshots",
                competitor: "Permanent copies of article text",
              },
              {
                feature: "Listening and Kindle",
                karakeep: "Not available",
                competitor: "AI voices, playlists, and Kindle digests",
              },
            ],
          },
        },
      ],
    },
    whenKarakeepFits: {
      title: "When Karakeep fits better",
      points: [
        "You save notes, screenshots, and reference links as well as articles.",
        "You want saves tagged and filed for you.",
        "You want search inside articles and archived copies for less than Instapaper Premium.",
        "You want to self-host.",
      ],
    },
    whenCompetitorFits: {
      title: "When Instapaper fits better",
      points: [
        "You want a free, unlimited queue for articles and nothing else.",
        "You listen to saved articles.",
        "You read on a Kindle, or use speed reading.",
        "You want a reader with as few settings as possible.",
      ],
    },
    migration: {
      title: "How to move from Instapaper to Karakeep",
      intro:
        "Every Instapaper account, free ones included, can export a CSV, and Karakeep imports it.",
      formatLabel: "Instapaper CSV importer",
      steps: [
        "Sign in to Instapaper on the web, open Settings, and in the Import section click Export .CSV to email. Instapaper emails you a link to the file.",
        "In Karakeep, open Settings → Import / export and choose Instapaper (.csv).",
        "Upload the CSV.",
      ],
      preserves:
        "URLs, titles, tags, folders, archive status, and save dates. Highlights on articles don't transfer.",
    },
    faqs: [
      {
        question:
          "How does Karakeep Cloud pricing compare to Instapaper Premium?",
        answer:
          "Instapaper's free plan saves unlimited articles. Premium, which adds full-text search, permanent copies, and unlimited highlights, is $5.99/month or $59.99/year. Karakeep Cloud's Free plan holds 10 bookmarks, and Pro is $4/month or $40/year. Self-hosting Karakeep is free.",
      },
      {
        question: "Can I import my Instapaper articles into Karakeep?",
        answer:
          "Yes. Export a CSV from Instapaper's settings, which is free on every account, and upload it in Karakeep under Settings → Import / export → Instapaper (.csv).",
      },
      {
        question:
          "Does Karakeep have a reader view and offline reading like Instapaper?",
        answer:
          "Yes, both, along with highlights. It doesn't have Kindle digests, speed reading, or text-to-speech.",
      },
      {
        question: "Do my Instapaper highlights transfer?",
        answer:
          "No. The import brings in your articles with their titles, tags, folders, archive status, and save dates.",
      },
    ],
  },
];

export function getComparisonBySlug(
  slug: string,
): CompetitorComparison | undefined {
  return COMPARISONS.find((item) => item.slug === slug);
}
