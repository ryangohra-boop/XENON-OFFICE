export type Look = {
  id: string;
  title: string;
  vibe: string;
  tags: string[];
  imageUrl?: string;
};

export const looks: Look[] = [
  {
    id: "look-minimal-date",
    title: "Minimal date night",
    vibe: "Clean + refined",
    tags: ["date", "refined", "minimal"],
  },
  {
    id: "look-campus-easy",
    title: "Campus easy",
    vibe: "Comfort that still looks sharp",
    tags: ["school", "daily", "easy"],
  },
  {
    id: "look-smart-errands",
    title: "Smart errands",
    vibe: "Smart casual",
    tags: ["business", "clean", "smart-casual"],
  },
  {
    id: "look-holiday-layered",
    title: "Holiday layered",
    vibe: "Light layers for AC + evenings",
    tags: ["comfort", "layering", "graphic"],
  },
  {
    id: "look-street-blackwide",
    title: "Street wide-leg",
    vibe: "Modern silhouette",
    tags: ["street", "modern", "comfort"],
  },
  {
    id: "look-festive-redaccent",
    title: "Festive accent",
    vibe: "Event-ready",
    tags: ["festive", "clean"],
  },
];

