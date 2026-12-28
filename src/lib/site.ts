export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");
export const NAME = "Mindshift";
export const COUNSELLOR = "Malika Vasudeva";
export const abs = (p: string) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);
