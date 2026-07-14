// data/projects.ts
export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  bgColor: string;

  heroImage: string;
  challenge: string;
  solution: string;
  results: string;
  gallery: string[];
  siteVideo?: string;        // ← new: optional, shown as the last gallery item
  year: string;
  role: string;
  liveUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "rolex",
    name: "Rolex — concept redesign",
    category: "Luxury / concept",
    description:
      "A reimagined Oyster Perpetual landing experience exploring dual-hero scroll interactions, precision typography, and restrained motion to match the brand's tone.",
    image: "/home/rolex.png",
    bgColor: "#02362D",

    heroImage: "/case-studies/rolex/hero.png",
    challenge:
      "Luxury brands live and die by restraint. The brief was to explore a scroll-driven concept that felt premium without leaning on typical e-commerce animation clichés.",
    solution:
      "Built a editorial, typography-carried hero section. Other section include scroll interaction with precision-timed reveals, letting typography and negative space carry the same weight watchmaking photography usually does.",
    results:
      "Used as a design-craft portfolio piece to demonstrate scroll choreography to design-aware prospective clients.",
    siteVideo:"/case-studies/rolex/video.mp4",
    gallery: [
      "/case-studies/rolex/1.png",
      "/case-studies/rolex/2.png",
      "/case-studies/rolex/3.png",
    ],
    year: "2026",
    role: "Design & Development",
  },
  {
    slug: "calavera",
    name: "Cempoal Calavera Negra",
    category: "Restaurant / brand site",
    description:
    "A Mexican-inspired café site built around a Día de los Muertos palette — bold typography, folk-art imagery, and a menu structure designed to convert first-time visitors into regulars.",
    image: "/home/cafe.png",
    bgColor: "#6B1B2A",
    siteVideo:"/case-studies/calavara-cafe/video.mp4",
    
    heroImage: "/case-studies/calavera/hero.png",
    challenge:
      "A Halifax café needed a site that reflected its distinctive Día de los Muertos brand identity while staying easy for first-time visitors to navigate — menu, hours, and location needed to be immediate.",
    solution:
      "Built a bold, folk-art-driven site with clear information hierarchy, prioritizing menu and visit-planning content above decorative elements.",
    results:
      "Delivered as the agency's first confirmed local client engagement, used as a testimonial and portfolio anchor for future local business outreach.",
    gallery: ["/case-studies/calavera/1.png", "/case-studies/calavera/2.png"],
    year: "2026",
    role: "Design & Development",
    liveUrl: "https://cempoalcalaveranegra.com",
  },
  {
    slug: "crumble",
    name: "Crumble — concept redesign",
    category: "Bakery / concept",
    description:
      "A scroll-driven cookie site — built to demonstrate both design craft and technical depth for potential clients.",
    image: "/home/crumble.png",
    bgColor: "#000133",

    heroImage: "/case-studies/crumble/hero.png",
    siteVideo:"/case-studies/crumble/video.mp4",
    challenge:
      "Wanted to produce a portfolio piece specifically showcasing scroll-driven storytelling technique for prospective e-commerce clients.",
    solution:
    "A playful, scroll-scrubbed concept site pairing cartoony photography with the same phase-based scroll animation approach used elsewhere in the portfolio.",
    results:
    "Used in social content and outreach as a demonstration piece of technical and design range.",
    gallery: ["/case-studies/crumble/1.png"],
    year: "2026",
    role: "Design & Development",
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}