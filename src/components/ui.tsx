import type { Settings } from "@/lib/defaults";
import { SERVICES } from "@/content/services";
import { Phone, WhatsApp } from "./icons";

export function JsonLd({ data }: { data: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c") }} />;
}
export const waLink = (s: Settings) => `https://wa.me/${s.whatsapp}?text=${encodeURIComponent("Hello, I would like to book a counselling session.")}`;
export const serviceImage = (s: Settings, slug: string) => s.serviceImages[slug] || `/images/${SERVICES.find((x) => x.slug === slug)?.image ?? "clinic"}.webp`;

export function Actions({ s, light = false }: { s: Settings; light?: boolean }) {
  return (
    <div className="btns">
      <a href="#book" className={`btn${light ? " light" : ""}`}>Book a session</a>
      <a href={waLink(s)} className="btn wa" target="_blank" rel="noopener"><WhatsApp />WhatsApp</a>
      <a href={`tel:${s.phone}`} className="btn ghost"><Phone />Call now</a>
    </div>
  );
}

export function Faq({ items, title = "Questions people ask" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <div className="two">
      <h2>{title}</h2>
      <div className="faq">{items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </div>
  );
}
