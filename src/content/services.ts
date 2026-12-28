export type Service = { slug: string; name: string; image: string };

/** The six services Mindshift offers, in the order they appear on the page. */
export const SERVICES: Service[] = [
  { slug: "stress-anxiety", name: "Stress & Anxiety Management", image: "health" },
  { slug: "relationship-marriage", name: "Relationship & Marriage Counselling", image: "couple" },
  { slug: "emotional-wellbeing", name: "Emotional Well-being & Regulation", image: "individual" },
  { slug: "work-life", name: "Work-Life & Interpersonal Challenges", image: "career" },
  { slug: "personal-growth", name: "Personal Growth & Self-Development", image: "personality" },
  { slug: "life-transitions", name: "Life Transitions & Adjustment", image: "teen" },
];
export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const serviceName = (slug: string) => serviceBySlug(slug)?.name ?? "Not sure yet";
