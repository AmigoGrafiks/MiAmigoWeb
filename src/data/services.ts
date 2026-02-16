export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  bullets: string[];
  requirements: string[];
  typicalTurnaround: string;
  gallery: string[];
};

const gallery = [
  "/placeholders/service-1.svg",
  "/placeholders/service-2.svg",
  "/placeholders/service-3.svg"
];

export const services: Service[] = [
  {
    slug: "graphic-design",
    name: "Graphic Design",
    shortDescription: "Creative visuals that communicate clearly across print and digital touchpoints.",
    bullets: ["Brand collateral", "Social media designs", "Flyers and posters", "Layout and print-ready files"],
    requirements: ["Your goals", "Brand assets", "Preferred style", "Content copy"],
    typicalTurnaround: "2–4 business days",
    gallery
  },
  { slug: "branding", name: "Branding", shortDescription: "Build a recognizable identity that feels premium and consistent.", bullets: ["Logo refinement", "Color and type system", "Brand guideline mini-kit", "Stationery mockups"], requirements: ["Business overview", "Target audience", "Competitor references", "Mood inspiration"], typicalTurnaround: "5–10 business days", gallery },
  { slug: "signage", name: "Signage", shortDescription: "High-impact signage solutions for storefronts and events.", bullets: ["Indoor/outdoor signs", "Banners", "Wayfinding graphics", "Print and install guidance"], requirements: ["Measurements", "Site photos", "Material preference", "Installation timeline"], typicalTurnaround: "3–7 business days", gallery },
  { slug: "car-branding", name: "Car Branding", shortDescription: "Turn vehicles into mobile billboards with bold, durable graphics.", bullets: ["Vehicle wraps", "Partial wraps", "Cut vinyl graphics", "Fleet branding"], requirements: ["Vehicle model", "Photos of vehicle", "Coverage scope", "Brand assets"], typicalTurnaround: "4–8 business days", gallery },
  { slug: "window-deco-branding", name: "Window Deco & Branding", shortDescription: "Window graphics that boost visibility and privacy while promoting your brand.", bullets: ["Frosted vinyl", "Window decals", "Promotional graphics", "Seasonal campaign graphics"], requirements: ["Window dimensions", "Glass photos", "Messaging copy", "Desired opacity"], typicalTurnaround: "3–6 business days", gallery },
  { slug: "vinyl-printing", name: "Vinyl Printing", shortDescription: "Crisp, vibrant vinyl prints for long-lasting promotional applications.", bullets: ["Indoor/outdoor vinyl", "Matte and gloss options", "Custom sizes", "Contour-cut options"], requirements: ["Artwork file", "Final dimensions", "Finish preference", "Quantity"], typicalTurnaround: "2–5 business days", gallery },
  { slug: "laminating", name: "Laminating", shortDescription: "Protect important prints with premium matte or glossy lamination.", bullets: ["Document lamination", "Poster lamination", "Water and tear resistance", "Multiple size options"], requirements: ["Print size", "Thickness preference", "Matte or gloss", "Quantity"], typicalTurnaround: "1–2 business days", gallery },
  { slug: "packaging", name: "Packaging", shortDescription: "Custom packaging design and print solutions that elevate shelf appeal.", bullets: ["Box and label design", "Packaging mockups", "Print production support", "Brand-consistent finishes"], requirements: ["Product dimensions", "Packaging type", "Regulatory text", "Quantity run"], typicalTurnaround: "5–12 business days", gallery },
  { slug: "embroidery", name: "Embroidery", shortDescription: "Professional embroidery for uniforms, caps, and promotional apparel.", bullets: ["Digitizing artwork", "Corporate wear branding", "Cap and shirt embroidery", "Batch production"], requirements: ["Garment type", "Logo file", "Thread colors", "Quantity and sizes"], typicalTurnaround: "4–9 business days", gallery },
  { slug: "digital-marketing", name: "Digital Marketing", shortDescription: "Performance-focused digital campaigns to grow awareness and leads.", bullets: ["Campaign strategy", "Social media management", "Ad creative design", "Monthly reporting"], requirements: ["Campaign objective", "Budget range", "Target audience", "Current channels"], typicalTurnaround: "3–5 business days setup", gallery },
  { slug: "visual-marketing", name: "Visual Marketing", shortDescription: "Bold visual systems that unify your brand across every touchpoint.", bullets: ["In-store campaigns", "Display systems", "Brand consistency audit", "Creative direction"], requirements: ["Campaign brief", "Brand assets", "Location details", "Timeline"], typicalTurnaround: "4–8 business days", gallery }
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
