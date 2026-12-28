import Image from "next/image";
import { Actions, Faq, JsonLd, serviceImage } from "@/components/ui";
import { CopyPhone, Gallery, QuickForm } from "@/components/client";
import { Booking } from "@/components/booking";
import { LOCALITIES } from "@/content/places";
import { SERVICES } from "@/content/services";
import { getGallery, mediaUrl } from "@/lib/media";
import { pageMeta, schema } from "@/lib/seo";
import { getSettings, prettyPhone } from "@/lib/settings";

export const revalidate = 3600;
export const metadata = pageMeta;

const CLINIC: { file: string; w: number; h: number; alt: string }[] = [
  { file: "clinic-plants-sofa", w: 1448, h: 540, alt: "Sofa, indoor plant and curtains in the counselling room" },
  { file: "clinic-plants", w: 1448, h: 540, alt: "The counselling room with a sofa, chair, table and indoor plant" },
  { file: "clinic-table", w: 1179, h: 1534, alt: "Notebooks and dried flowers on the table in the counselling room" },
];
/**
 * Messages clients sent. `quote` is copied word for word from the screenshot
 * feedback-{n}.webp, which holds the full message and no name or number.
 */
const REVIEWS: { quote: string; w: number; h: number }[] = [
  { quote: "From the first session it is evident that she truly cares.", w: 800, h: 1035 },
  { quote: "I felt surprisingly comfortable opening up to her about deep seated issues and insecurities.", w: 800, h: 1042 },
  { quote: "I do not know after how many months I slept peacefully. It’s like finding clarity.", w: 800, h: 320 },
  { quote: "I started focusing on my goals and started studying.", w: 800, h: 491 },
  { quote: "We worked on it and things are in positive direction", w: 800, h: 439 },
  { quote: "I will always be grateful to Malika and would recommend her to anyone who is thinking about taking their first step in counselling.", w: 800, h: 371 },
];
const SUPPORT = ["Stress", "Anxiety", "Relationship issues", "Emotional challenges", "Work-life concerns", "Personal growth"];
export default async function Home() {
  const [s, gallery] = await Promise.all([getSettings(), getGallery()]);
  const faqs = [
    { q: "Who is the counsellor at Mindshift?", a: "Malika Vasudeva, a Well-being Counsellor. She leads Mindshift, her counselling and well-being practice." },
    { q: "What are the session fees?", a: `An in-person counselling session is ₹${s.priceClinic}. An online counselling session is ₹${s.priceOnline}.` },
    { q: "Where is the clinic?", a: `${s.addressLine}, ${s.locality} ${s.postalCode}, Uttar Pradesh.` },
    { q: "Do you offer online sessions?", a: "Yes. You can choose an online counselling session when you book." },
    { q: "Which service should I choose?", a: "You do not need to know. Choose \"I don't know yet\" when you book or ask for a call back, and we will work it out together." },
  ];
  const services: [string, string][] = SERVICES.map((x) => [x.slug, x.name]);
  return (
    <>
      <JsonLd data={schema(s, faqs)} />
      <section className="hero" data-zone="hero">
        <div className="hero-text">
          <h1><small>Mindshift, led by Malika Vasudeva</small>Counselling &amp; Well-being in Gorakhpur</h1>
          <p className="exp">5+ years of experience</p>
          <p className="lede">A safe and supportive space to understand yourself better, manage your emotions and deal with life&apos;s challenges.</p>
          <Actions s={s} />
        </div>
        <div className="hero-pic">
          <div><Image src={s.heroImage || "/images/malika.webp"} alt="Malika Vasudeva, Well-being Counsellor" fill priority sizes="(max-width: 860px) 100vw, 45vw" /></div>
        </div>
      </section>

      <section className="section" id="about" data-zone="about">
        <div className="wrap split">
          <div className="prose-lines">
            <h2 style={{ marginBottom: 24 }}>Meet Malika Vasudeva</h2>
            <p>Malika Vasudeva is a Well-being Counsellor.</p>
            <p>Through her counselling practice, Mindshift, she provides a safe and supportive space for individuals to understand themselves better, manage their emotions and deal with life&apos;s challenges.</p>
            <p>She supports individuals dealing with:</p>
            <ul className="chips" style={{ marginTop: 16 }}>{SUPPORT.map((x) => <li key={x}><span>{x}</span></li>)}</ul>
          </div>
          <div className="pic"><Image src={s.aboutImage || "/images/malika-garden.webp"} alt="Malika Vasudeva" width={900} height={1106} sizes="(max-width: 860px) 100vw, 40vw" /></div>
        </div>
      </section>

      <section className="section tight" id="services" data-zone="service tiles">
        <div className="wrap">
          <div className="head"><h2>What can we help with?</h2></div>
          <div className="tiles">
            {SERVICES.map((x) => (
              <a key={x.slug} href="#book" data-service={x.slug} className="tile rise">
                <Image src={serviceImage(s, x.slug)} unoptimized={serviceImage(s, x.slug).endsWith(".svg")} alt="" width={640} height={640} sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 400px" />
                <span>{x.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" data-zone="gallery">
        <div className="wrap head"><h2>{gallery.length ? "Moments from Mindshift" : "Inside the clinic"}</h2></div>
        <Gallery label="Photo gallery. Scroll sideways to see more.">
          {gallery.length
            ? gallery.map((g) => <li key={g.id}><Image src={mediaUrl(g.id)} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 700px) 84vw, 640px" /></li>)
            : CLINIC.map((c) => <li key={c.file} className={c.w > c.h ? "wide" : undefined}><Image src={`/images/${c.file}.webp`} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 700px) 86vw, 960px" /></li>)}
        </Gallery>
      </section>

      <section className="section" id="fees" data-zone="fees">
        <div className="wrap">
          <div className="head"><h2>Session fees</h2></div>
          <div className="fees">
            {([["In-person counselling", s.priceClinic, "At the clinic in Kunraghat, Gorakhpur"], ["Online counselling", s.priceOnline, "From wherever you are"]] as const).map(([t, price, d]) => (
              <div key={t} className="glass fee">
                <h3>{t}</h3>
                <p className="price">₹{price}<span> per session</span></p>
                <p className="soft">{d}</p>
                <a href="#book" className="btn">Book a session</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint" id="book" data-zone="booking">
        <div className="wrap">
          <div className="head"><h2>Book a session</h2></div>
          <Booking services={services} fees={{ Clinic: s.priceClinic, Online: s.priceOnline }} phone={s.phone} phoneLabel={prettyPhone(s.phone)} whatsapp={s.whatsapp} />
        </div>
      </section>

      <section className="section" id="areas" data-zone="areas">
        <div className="wrap two">
          <div>
            <h2>Counselling in Gorakhpur</h2>
            <p className="soft" style={{ marginTop: 16 }}>The clinic is in Kunraghat, for people across Gorakhpur.</p>
          </div>
          <div>
            <h3>Localities we serve</h3>
            <ul className="chips" style={{ marginTop: 14 }}>{LOCALITIES.map((x) => <li key={x}><span>{x}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section tight"><div className="wrap"><Faq items={faqs} /></div></section>

      <section className="banner full" id="contact" data-zone="closing banner">
        <Image src={s.clinicImage || "/images/clinic-plants.webp"} alt="The Mindshift counselling room in Gorakhpur" fill sizes="100vw" />
        <div className="wrap banner-grid">
          <div>
            <h2>Come as you are. We will take it from there.</h2>
            <p>{s.addressLine}, {s.locality} {s.postalCode}. Call, send a WhatsApp message, or leave your number and we will call you.</p>
            <Actions s={s} light />
            <p style={{ marginBottom: 0 }}><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></p>
          </div>
          <QuickForm services={services} />
        </div>
      </section>

      <section className="section" id="reviews" data-zone="feedback">
        <div className="wrap head">
          <div>
            <h2>What clients say</h2>
            <p className="soft" style={{ marginTop: 12 }}>In their own words. Open any card to see the original message.</p>
          </div>
        </div>
        <Gallery className="reviews" label="Client messages. Scroll sideways to see more.">
          {REVIEWS.map((r, i) => (
            <li key={r.quote} className="review glass">
              <blockquote><p>{r.quote}</p></blockquote>
              <button type="button" className="link-btn" popoverTarget={`message-${i + 1}`}>See the original message</button>
              <div id={`message-${i + 1}`} popover="auto" className="message">
                <button type="button" className="btn ghost" popoverTarget={`message-${i + 1}`} popoverTargetAction="hide">Close</button>
                <Image src={`/images/feedback-${i + 1}.webp`} alt="Screenshot of the client's full message" width={r.w} height={r.h} sizes="(max-width: 600px) 92vw, 520px" />
              </div>
            </li>
          ))}
        </Gallery>
        <div className="wrap"><p className="soft small" style={{ marginTop: 20 }}>Messages sent by clients. No names are shown. Everyone&apos;s experience is different.</p></div>
      </section>
    </>
  );
}
