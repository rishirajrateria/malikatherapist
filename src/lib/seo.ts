import type { Metadata } from "next";
import { CITIES, LOCALITIES } from "@/content/places";
import { SERVICES } from "@/content/services";
import type { Settings } from "./defaults";
import { abs, COUNSELLOR, NAME, SITE_URL } from "./site";

const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TITLE = "Counselling in Gorakhpur | Mindshift by Malika Vasudeva";
const DESCRIPTION = "Mindshift is a counselling and well-being practice in Gorakhpur led by Malika Vasudeva. Stress, anxiety, relationships and personal growth. In person or online.";

export const pageMeta: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: abs("/") },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: abs("/"), siteName: `${NAME} Counselling & Well-being`, locale: "en_IN", images: [{ url: abs("/og"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [abs("/og")] },
};

export function schema(s: Settings, faqs: { q: string; a: string }[]) {
  const [lat, lon] = s.geo.split(",").map((x) => x.trim());
  const business = `${SITE_URL}/#practice`;
  const person = `${SITE_URL}/#counsellor`;
  return [
    {
      "@type": "ProfessionalService",
      "@id": business,
      name: "Mindshift Counselling & Well-being",
      url: SITE_URL,
      image: abs(s.clinicImage || s.heroImage || "/images/clinic-room.webp"),
      telephone: s.phone,
      email: s.publicEmail || undefined,
      address: { "@type": "PostalAddress", streetAddress: s.addressLine, addressLocality: s.locality, addressRegion: "Uttar Pradesh", postalCode: s.postalCode, addressCountry: "IN" },
      ...(lat && lon ? { geo: { "@type": "GeoCoordinates", latitude: Number(lat), longitude: Number(lon) } } : {}),
      hasMap: s.mapUrl || undefined,
      priceRange: `₹${Math.min(s.priceClinic, s.priceOnline)}-₹${Math.max(s.priceClinic, s.priceOnline)}`,
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: s.days.map((d) => DAY[d]), opens: s.open, closes: s.close }],
      areaServed: [...CITIES.map((name) => ({ "@type": "City", name })), ...LOCALITIES.map((l) => ({ "@type": "Place", name: `${l}, Gorakhpur` }))],
      employee: { "@id": person },
      sameAs: [s.instagram, s.facebook].filter(Boolean),
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Counselling and well-being", itemListElement: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.name } })) },
    },
    { "@type": "Person", "@id": person, name: COUNSELLOR, jobTitle: "Well-being Counsellor", worksFor: { "@id": business }, knowsAbout: SERVICES.map((x) => x.name) },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
}
