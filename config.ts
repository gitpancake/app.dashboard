export type AppCategory = "website" | "personal" | "flashcastr" | "tools";

export interface AppConfig {
  name: string;
  url: string;
  description: string;
  category: AppCategory;
  status?: "live" | "dev" | "offline";
}

export const apps: AppConfig[] = [
  // ── Website ───────────────────────────────────────────
  {
    name: "henrypye.xyz",
    url: "https://henrypye.xyz",
    description: "Personal site",
    category: "website",
    status: "live",
  },

  // ── Personal ──────────────────────────────────────────
  {
    name: "shelby",
    url: "https://shelby.henrypye.xyz",
    description: "Toyota 4Runner",
    category: "personal",
    status: "live",
  },
  {
    name: "housing",
    url: "https://housing.henrypye.xyz",
    description: "Housing",
    category: "personal",
    status: "live",
  },

  // ── Flashcastr ────────────────────────────────────────
  {
    name: "flashcastr",
    url: "https://flashcastr.app",
    description: "Flashcastr",
    category: "flashcastr",
    status: "live",
  },
  {
    name: "grafana",
    url: "https://grafana.flashcastr.app",
    description: "Grafana",
    category: "flashcastr",
    status: "live",
  },

  // ── Tools ─────────────────────────────────────────────
  {
    name: "catan",
    url: "https://catan.henrypye.xyz",
    description: "Catan leaderboard",
    category: "tools",
    status: "live",
  },
  {
    name: "finance",
    url: "https://finance.henrypye.xyz",
    description: "Finances",
    category: "tools",
    status: "live",
  },
  {
    name: "jobs",
    url: "https://jobs.henrypye.xyz",
    description: "Jobs",
    category: "tools",
    status: "live",
  },
];

export const categories: Record<AppCategory, string> = {
  website: "Website",
  personal: "Personal",
  flashcastr: "Flashcastr",
  tools: "Tools",
};
