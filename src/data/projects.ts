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
  /** Destination of "More info"; the link is hidden while empty. */
  url?: string;
  /** Stack pills; the row is hidden while empty. */
  stack: string[];
  inProduction?: boolean;
}

export const projects: Project[] = [
  {
    name: "tostad.app",
    dosName: "TOSTAD",
    description: "SaaS platform for weekly food ordering at cafés.",
    screen: "week",
    image: "tostadapp.png",
    imageAlt: "tostad.app: your restaurant's orders, on your own page, with its waving toast mascot and options to order and pay from your phone with Mercado Pago or at the counter.",
    url: "https://tostad.app",
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "MercadoPago"],
    inProduction: true,
  },
  {
    name: "luzIA",
    dosName: "LUZIA",
    description:
      "Open-source AI agent for developer portfolios: recruiters ask, luzIA answers from what you chose to share. A setup CLI, a server handler with RAG over your CV and a drop-in chat widget, all published on npm. It's the chat running on this site.",
    screen: "chat",
    image: "luzia.png",
    imageAlt: "luzIA, the AI agent for developer portfolios, next to the command npx luzia init.",
    url: "https://github.com/SergioDeri/luzia",
    stack: ["TypeScript", "Node.js", "AI SDK", "RAG", "Embeddings", "Web Components", "npm"],
    inProduction: true,
  },
  {
    name: "clientelia",
    dosName: "CLIENTEL",
    description: "Complete platform to follow projects, manage tickets and keep client data in one place.",
    screen: "tickets",
    image: "clientelia.png",
    imageAlt: "Clientelia: clients, support and projects in one place, next to a support pipeline with cases in New, In progress and Waiting.",
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Google OAuth", "Gmail API"],
  },
  {
    name: "Oshinagaki",
    dosName: "OSHINAGA",
    description: "Online menu for restaurants.",
    screen: "menu",
    image: "oshinagaki.png",
    imageAlt: "Oshinagaki: the whole menu, one scan away, next to two phones showing the cover and the drinks of a sample coffee shop menu.",
    stack: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Vercel"],
    inProduction: true,
  },
  {
    name: "ElegilosVos",
    dosName: "ELEGILOS",
    description: "Football fans pick their team's starting eleven before each match and see how the crowd's choice compares with the coach's.",
    url: "https://elegilosvos.sergioderi.dev/",
    screen: "vote",
    image: "elegilosvos.png",
    imageAlt: "ElegilosVos login screen: pixel-art logo over a football pitch, with Google and email sign-in.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "PWA", "Web Push"],
  },
];
