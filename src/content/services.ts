export type Service = { slug: string; name: string };

/** The six services Mindshift offers, in the order they appear on the page. */
export const SERVICES: Service[] = [
  { slug: "stress-anxiety", name: "Stress & Anxiety Management" },
  { slug: "relationship-marriage", name: "Relationship & Marriage Counselling" },
  { slug: "emotional-wellbeing", name: "Emotional Well-being & Regulation" },
  { slug: "work-life", name: "Work-Life & Interpersonal Challenges" },
  { slug: "personal-growth", name: "Personal Growth & Self-Development" },
  { slug: "life-transitions", name: "Life Transitions & Adjustment" },
];
export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const serviceName = (slug: string) => serviceBySlug(slug)?.name ?? "Not sure yet";
