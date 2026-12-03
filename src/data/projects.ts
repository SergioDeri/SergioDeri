export interface Screenshot {
  /** File name inside src/assets/projects. */
  file: string;
  alt: string;
  caption: string;
}

export interface ProjectDetails {
  /** Opening paragraph of the expanded card. */
  overview: string;
  features: { title: string; text: string }[];
  /** Engineering decisions worth a recruiter's minute. */
  engineering: string[];
  /** Wide captures; the first one takes the full width. */
  desktop?: Screenshot[];
  /** Phone captures, shown side by side. */
  mobile?: Screenshot[];
  /** Shown under the captures, such as where their data comes from. */
  note?: string;
}

export interface Project {
  name: string;
  /** Last segment of the DOS path on the card. */
  dosName: string;
  description: string;
  /** Provisional CRT artwork, used until `image` is set. */
  screen: "week" | "tickets" | "menu" | "vote" | "chat";
  /** File name inside src/assets/projects, for a real screenshot. */
  image?: string;
  imageAlt?: string;
  /** What "More info" expands. */
  details: ProjectDetails;
  /** Link at the end of the expanded card; hidden while empty. */
  link?: { url: string; label: string };
  /** Stack pills; the row is hidden while empty. */
  stack: string[];
}

export const projects: Project[] = [
  {
    name: "tostad.app",
    dosName: "TOSTAD",
    description:
      "Online ordering for cafés, each on its own site. Customers order the week's meals from their phone, pay online or at the counter, and pick up with a QR code.",
    screen: "week",
    image: "tostadapp.png",
    imageAlt: "tostad.app: your restaurant's orders, on your own page, with its waving toast mascot and options to order and pay from your phone with Mercado Pago or at the counter.",
    details: {
      overview:
        "tostad.app replaces the WhatsApp thread and the paper list. Each café gets a storefront with its own brand and domain, and its team runs the whole week from one backoffice: what is on the menu, what to cook today, what has been paid and what is left to hand over.",
      features: [
        { title: "Weekly menu", text: "Dishes are created once and scheduled by day, with stock per branch and a daily cutoff time for orders." },
        { title: "Two ways to pay", text: "Mercado Pago, straight into the café's own account, or cash at the counter on pickup." },
        { title: "QR pickup", text: "Every order gets a QR code. The cashier scans it and hands over everything, or only today's part." },
        { title: "Kitchen and orders", text: "A live queue by day and branch, with the number of portions to prepare and push alerts for new orders." },
        { title: "Loyalty stamps", text: "Each paid meal earns a stamp, and nine stamps earn a free one." },
        { title: "Branches and metrics", text: "Prices, products and staff per branch, and weekly sales split by payment method." },
      ],
      engineering: [
        "Multi-tenant: one API serves every café, and each query is scoped on the server to the tenant of the session.",
        "Prices are frozen on each order line, so editing the menu never rewrites past sales.",
        "Each café's payment credentials are encrypted with AES-256-GCM and can't be read back from the backoffice.",
        "Integration tests run the real API against an in-memory MongoDB, with payments, email and push replaced by fakes.",
      ],
      desktop: [
        { file: "tostadapp-orders.png", alt: "Backoffice orders screen: filters by day, branch and payment, 19 orders for Wednesday and the portions to prepare at each branch.", caption: "Orders: the day's queue and what to cook at each branch" },
        { file: "tostadapp-menu.png", alt: "Backoffice weekly menu: the dishes of each weekday with their price and remaining stock.", caption: "Weekly menu, with stock per dish" },
        { file: "tostadapp-metrics.png", alt: "Backoffice metrics: the week's total sales, split between Mercado Pago and payment at the café, with orders and portions.", caption: "Weekly metrics by payment method" },
      ],
      mobile: [
        { file: "tostadapp-checkout.png", alt: "Customer's order on a phone: two dishes for Thursday, suggested extras, a note for the café and the total.", caption: "Reviewing the order" },
        { file: "tostadapp-qr.png", alt: "Pickup QR code of an order on a phone.", caption: "Pickup QR" },
        { file: "tostadapp-stamps.png", alt: "Loyalty card on a phone with six of nine stamps filled.", caption: "Loyalty stamps" },
      ],
      note: "Screens from a demo café with sample data. The product is in Spanish.",
    },
    link: { url: "https://tostad.app", label: "Visit tostad.app" },
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "MercadoPago"],
  },
  {
    name: "luzIA",
    dosName: "LUZIA",
    description:
      "Open-source AI agent for developer portfolios. Recruiters ask, and luzIA answers only from what you chose to share. It's the chat running on this site.",
    screen: "chat",
    image: "luzia.png",
    imageAlt: "luzIA, the AI agent for developer portfolios, next to the command npx luzia init.",
    details: {
      overview:
        "You write a knowledge base as files in your own repo, plus your CV if you like, and luzIA turns it into an agent that talks about you. It is self-hosted: your data stays in your repo, your keys in your environment, and there is no service to sign up for.",
      features: [
        { title: "Setup in one command", text: "npx luzia init detects Next.js, Astro or a static site, drafts the knowledge base from your CV and adds the chat." },
        { title: "Honest answers", text: "It says it doesn't know and shares your contact instead of guessing, and turns down off-topic requests." },
        { title: "Your instructions", text: "You decide how it handles salary, availability, relocation or any other topic." },
        { title: "Drop-in widget", text: "A Web Component with streamed replies that works on any site, plus a React wrapper." },
      ],
      engineering: [
        "Hybrid RAG: a core file is always in the prompt, and retrieval adds the details each question needs.",
        "No database: the knowledge base compiles to a single JSON file at build time.",
        "luzia eval grades answers with an LLM judge, including trap questions, and can block a deploy.",
        "Limits on messages, tokens and request size keep one visitor from running up the bill.",
      ],
      desktop: [
        { file: "luzia-chat.png", alt: "The luzIA chat open over this portfolio, answering what kind of role Sergio is looking for.", caption: "The chat on this site" },
        { file: "luzia-init.png", alt: "Terminal running npx luzia init: it detects an Astro site and asks which chat provider to use, Anthropic, OpenAI, Google or Groq.", caption: "The setup wizard, on an Astro project" },
      ],
      mobile: [
        { file: "luzia-greeting.png", alt: "luzIA on a phone, greeting the visitor and suggesting three questions.", caption: "Greeting and suggested questions" },
        { file: "luzia-answer.png", alt: "luzIA on a phone, listing the roles Sergio is looking for.", caption: "An answer from the knowledge base" },
        { file: "luzia-honest.png", alt: "Asked about Kubernetes, luzIA says it isn't in the information Sergio shared and gives his contact details.", caption: "Not in there? It says so" },
      ],
      note: "Real answers from the agent on this site.",
    },
    link: { url: "https://github.com/SergioDeri/luzia", label: "View on GitHub" },
    stack: ["TypeScript", "Node.js", "AI SDK", "RAG", "Embeddings", "Web Components", "npm"],
  },
  {
    name: "clientelia",
    dosName: "CLIENTEL",
    description:
      "Internal CRM that keeps each client's services, support cases and projects in one place, with drag-and-drop pipelines and a record of every change.",
    screen: "tickets",
    image: "clientelia.png",
    imageAlt: "Clientelia: clients, support and projects in one place, next to a support pipeline with cases in New, In progress and Waiting.",
    details: {
      overview:
        "Clientelia is for a team that supports and runs software for other companies. Opening a client shows everything about them: servers and licences, open cases, what was escalated to a vendor and how their projects are going.",
      features: [
        { title: "Support pipelines", text: "Cases move by drag and drop through stages the team sets up itself." },
        { title: "Vendor escalations", text: "Emails go out from each person's own Gmail, and the replies come back to the right escalation." },
        { title: "Projects", text: "Milestones, tasks and assignees, with PERT analysis of the critical path and a risk index." },
        { title: "Finance", text: "Licences and monthly income per client, visible only to people with the finance role." },
      ],
      engineering: [
        "Each audited change and its audit entry are saved in the same transaction, and entries are never edited or deleted.",
        "Sign-in is by invitation, with Google Workspace only. Removing someone ends their sessions at once.",
        "Gmail tokens are encrypted at rest with AES-256-GCM.",
        "Money is stored and added up in whole cents to avoid rounding errors.",
      ],
      desktop: [
        { file: "clientelia-cases.png", alt: "Support cases board with the columns New, In progress, Waiting for the client and Resolved, each card with its client, priority and assignee.", caption: "Support cases, moved by drag and drop" },
        { file: "clientelia-project.png", alt: "A project's page: status, stage, progress, risk index, agreed dates and the people assigned.", caption: "A project, with its progress and risk" },
        { file: "clientelia-pert.png", alt: "PERT network of a project's open tasks, with the critical path highlighted in red.", caption: "PERT network and critical path" },
        { file: "clientelia-overview.png", alt: "Projects overview: totals by status, overdue projects, average progress, and charts by status and client.", caption: "Overview of every project" },
        { file: "clientelia-finance.png", alt: "Finance page: bar chart of monthly income over a year.", caption: "Monthly income, for the finance role" },
      ],
      note: "Screens with sample data: every company, person and figure is made up. The product is in Spanish.",
    },
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Google OAuth", "Gmail API"],
  },
  {
    name: "Oshinagaki",
    dosName: "OSHINAGA",
    description:
      "Digital menus for restaurants. Diners scan a QR code and browse a menu designed for that restaurant, which its team keeps up to date from a shared backoffice.",
    screen: "menu",
    image: "oshinagaki.png",
    imageAlt: "Oshinagaki: the whole menu, one scan away, next to two phones showing the cover and the drinks of a sample coffee shop menu.",
    details: {
      overview:
        "Oshinagaki is named after the Japanese word for a menu. Every restaurant gets its own mobile site with its own look instead of a shared template with a logo on top, while one API and one backoffice run them all.",
      features: [
        { title: "A design per restaurant", text: "Each menu is its own lightweight app, built on a common starter and deployed separately." },
        { title: "Three languages", text: "Spanish, English and Japanese, falling back to Spanish where a translation is missing." },
        { title: "Branches", text: "Each location has its own QR code and can hide a dish that ran out without touching the others." },
        { title: "Simple to run", text: "Sections, prices, flavours and photos, cropped in the browser before they are uploaded." },
      ],
      engineering: [
        "Multi-tenant from day one: the server decides which restaurant a session can see, never the browser.",
        "Email, image storage and the clock sit behind ports, so tests swap them for fakes.",
        "Admins and editors have separate permissions, which can be limited to certain branches.",
        "The whole system starts locally on a throwaway database with demo data.",
      ],
    },
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vercel"],
  },
  {
    name: "ElegilosVos",
    dosName: "ELEGILOS",
    description:
      "Fans of Uruguay's two biggest football clubs pick their starting eleven before each match, then see how the crowd's team compares with the coach's.",
    screen: "vote",
    image: "elegilosvos.png",
    imageAlt: "ElegilosVos: pick your eleven, the crowd decides, next to a pixel-art pitch with a 4-3-3 in Peñarol shirts and the share of votes for each player.",
    details: {
      overview:
        "Elegilos Vos means \"you pick them\". Peñarol and Nacional supporters argue about lineups all week, and this app counts those opinions: each vote is a full lineup, and together they produce a single Fans' XI. Everything is drawn in 16-bit pixel art.",
      features: [
        { title: "Lineup editor", text: "Seven formations and drag and drop by mouse, touch or keyboard. It saves as you go, with no submit button." },
        { title: "Fans' XI", text: "Voting closes an hour before kick-off, and the result is frozen and later compared with the real lineup." },
        { title: "Made to share", text: "Lineups become images and public links that open without an account." },
        { title: "Match alerts", text: "Installable as an app, with push notifications when voting opens, is about to close or has a result." },
      ],
      engineering: [
        "The Hungarian algorithm assigns eleven different players so the team gets the most votes possible, even across formations.",
        "All authorization lives in Postgres with row-level security that denies by default, and has its own test suite.",
        "The database schedules its own jobs with pg_cron: closing votes, carrying lineups over and sending notifications.",
        "The admin area requires two-factor authentication.",
      ],
    },
    link: { url: "https://elegilosvos.sergioderi.dev/", label: "Visit ElegilosVos" },
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Web Push"],
  },
];
