export type PortfolioCategory =
  | "Design"
  | "Branding"
  | "Signage"
  | "Car Branding"
  | "Window Branding"
  | "Embroidery"
  | "Packaging"
  | "Digital";

export type PortfolioItem = {
  title: string;
  category: PortfolioCategory;
  tags: string[];
  images: string[];
  description: string;
  clientName?: string;
};

const imgs = ["/placeholders/portfolio-1.svg", "/placeholders/portfolio-2.svg", "/placeholders/portfolio-3.svg"];

export const portfolioItems: PortfolioItem[] = [
  { title: "Retail Launch Visual Kit", category: "Branding", tags: ["identity", "launch"], images: imgs, description: "Complete brand rollout for a local retail launch.", clientName: "Client Alpha" },
  { title: "Fleet Wrap Campaign", category: "Car Branding", tags: ["vehicle", "outdoor"], images: imgs, description: "Bold fleet wrap system designed for visibility.", clientName: "Client Bravo" },
  { title: "Window Promo Series", category: "Window Branding", tags: ["vinyl", "window"], images: imgs, description: "Seasonal window graphics to increase foot traffic." },
  { title: "Corporate Uniform Embroidery", category: "Embroidery", tags: ["apparel", "uniform"], images: imgs, description: "High-detail logo embroidery for staff uniforms." },
  { title: "Product Box Refresh", category: "Packaging", tags: ["packaging", "print"], images: imgs, description: "Packaging redesign with a premium shelf look." },
  { title: "Event Signage System", category: "Signage", tags: ["event", "directional"], images: imgs, description: "Wayfinding and display signage for a business expo." },
  { title: "Social Ad Creative Sprint", category: "Digital", tags: ["ads", "social"], images: imgs, description: "A/B ready ad creative packs for paid campaigns." },
  { title: "Menu & Flyer Design", category: "Design", tags: ["layout", "print"], images: imgs, description: "Print-ready collateral for hospitality promotions." },
  { title: "Storefront Rebrand", category: "Branding", tags: ["storefront", "logo"], images: imgs, description: "Exterior branding refresh for a local storefront." },
  { title: "Directional Campus Signs", category: "Signage", tags: ["signs", "campus"], images: imgs, description: "Durable directional signs with legible hierarchy." }
];

export const portfolioCategories: PortfolioCategory[] = [
  "Design",
  "Branding",
  "Signage",
  "Car Branding",
  "Window Branding",
  "Embroidery",
  "Packaging",
  "Digital"
];
