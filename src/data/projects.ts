import postcardsMilano from "@/assets/postcards-milano.jpg";
import postcards2 from "@/assets/torino_postcard.jpg";
import postcards3 from "@/assets/SF_Postcards-02.jpg";
import tshirt1 from "@/assets/REGULAR_FRONT giusee.png";
import tshirt2 from "@/assets/REGULAR_BACK full line up tshirt.png";
import tshirt3 from "@/assets/REGULAR_FRONT coez.png";
import lemonPoster from "@/assets/LEMONpostr_b.jpg";
import lemonLinework from "@/assets/lemon-linework.jpg";
import lemonComps from "@/assets/lemon-comps.jpg";
import appHome from "@/assets/rrrrrrrrrrr 2.png";
import appSearch from "@/assets/app-search.png";
import appProfile from "@/assets/Profile.png";
import appReview from "@/assets/app-review.png";

export type Project = {
  title: string;
  slug: string;
  meta: string;
  description: string;
  year: string;
  role: string;
  tools: string[];
  // THIS IS THE KEY CHANGE:
  images: (string | { src: string; rounded?: boolean })[];
};

export const projects: Project[] = [
  {
    slug: "postcards",
    title: "Postcards",
    meta: "FILIPAVICI / AI (Adobe Illustrator)",
    description:
      "A series of vintage-inspired travel postcards exploring typography and place. Each card pairs bold, hand-set lettering with retro-tinted photography to evoke a particular city's atmosphere.",
    year: "2024",
    role: "Concept, illustration, typography",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    images: [postcardsMilano, postcards2, postcards3],
  },
  {
    slug: "merchandise",
    title: "Merchandise T-Shirts",
    meta: "Fest'23 / AI & APs (Adobe Photoshop)",
    description:
      "Festival merchandise designed for Fest'23. The collection plays with symbolic imagery — koi fish, bold display type — printed on cobalt-blue cotton.",
    year: "2023",
    role: "Apparel design, print prep",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    images: [tshirt1, tshirt2, tshirt3],
  },
  {
    slug: "geometrical-exploration",
    title: "Geometrical Exploration",
    meta: "FILIPAVICI / AI",
    description:
      "An open-ended visual study built from line, leaf and lattice. The series tests how minimal vector forms can read as both structure and ornament.",
    year: "2024",
    role: "Generative composition",
    tools: ["Adobe Illustrator"],
    images: [lemonPoster, lemonLinework, lemonComps],
  },
  {
    slug: "mobile-app-ui",
    title: "Mobile application UI",
    meta: "Figma",
    description:
      "Caffeinated Crammers — a prototype mobile app for finding study-friendly cafés. Includes search, profile, map and review flows designed end-to-end in Figma.",
    year: "2024",
    role: "UX & UI design",
    tools: ["Figma"],
    images: [appHome, appSearch, appProfile, appReview],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
