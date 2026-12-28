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
/** Screenshots of messages clients sent. No names or numbers appear in them. */
const PROOF: [number, number, string][] = [
  [800, 1035, "I came to counsellor Malika at my lowest point. From the first session it is evident that she truly cares. I now understand why patterns were repeating in my life and have the tools to manage these feelings. I will always be grateful to Malika."],
  [800, 1042, "I felt surprisingly comfortable opening up to her about deep seated issues and insecurities. A truly refreshing and impactful experience so far."],
  [800, 320, "I do not know after how many months I slept peacefully. It is like finding clarity. Very happy to have found Malika."],
  [800, 491, "I wanted to share my progress with you. I started focusing on my goals and started studying. Thank you so much for taking out time."],
  [800, 438, "Many things that were harming our relationship came to light. We worked on them and things are going in a positive direction."],
  [800, 372, "I will always be grateful to Malika and would recommend her to anyone thinking about taking their first step in counselling."],
];
const SUPPORT = ["Stress", "Anxiety", "Relationship issues", "Emotional challenges", "Work-life concerns", "Personal growth"];
const WORKSHOPS = ["Emotional well-being", "Communication", "Stress management", "Healthy workplace relationships"];

export default async function Home() {
  const [s, gallery] = await Promise.all([getSettings(), getGallery()]);
  const wins = s.achievements.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((x) => x[0]);
  const list = (hidden = false) => (
    <ul aria-hidden={hidden || undefined}>{wins.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
  );
  const faqs = [
    { q: "Who is the counsellor at Mindshift?", a: "Malika Vasudeva, a Well-being Counsellor with over 5 years of experience in counselling and emotional wellness. She leads Mindshift, her counselling and well-being practice." },
    { q: "What are the session fees?", a: `An in-person counselling session is ₹${s.priceClinic}. An online counselling session is ₹${s.priceOnline}.` },
    { q: "Where is the clinic?", a: `${s.addressLine}, ${s.locality} ${s.postalCode}, Uttar Pradesh.` },
    { q: "Do you offer online sessions?", a: "Yes. You can choose an online counselling session when you book." },
    { q: "Do you run workshops or group sessions?", a: "Yes. Interactive group sessions and workshops on emotional well-being, communication, stress management and building healthy workplace relationships. Call or send a WhatsApp message to plan one." },
    { q: "Which service should I choose?", a: "You do not need to know. Choose \"I don't know yet\" when you book or ask for a call back, and we will work it out together." },
  ];
  const services: [string, string][] = SERVICES.map((x) => [x.slug, x.name]);
  return (
    <>
      <JsonLd data={schema(s, faqs)} />
      <section className="hero" data-zone="hero">
        <div className="hero-text">
          <h1><small>Mindshift, led by Malika Vasudeva</small>Counselling &amp; Well-being in Gorakhpur</h1>
          <p className="lede">A safe and supportive space to understand yourself better, manage your emotions and deal with life&apos;s challenges.</p>
          <Actions s={s} />
        </div>
        <div className="hero-pic">
          <div><Image src={s.heroImage || "/images/malika.webp"} alt="Malika Vasudeva, Well-being Counsellor" fill priority sizes="(max-width: 860px) 100vw, 45vw" /></div>
        </div>
      </section>

      <section className="marquee" aria-label="About the practice" style={{ "--dur": `${wins.length * 11}s` } as React.CSSProperties}>
        <div className="marquee-track">{list()}{list(true)}</div>
      </section>

      <section className="section" id="about" data-zone="about">
        <div className="wrap split">
          <div className="prose-lines">
            <h2 style={{ marginBottom: 24 }}>Meet Malika Vasudeva</h2>
            <p>Malika Vasudeva is a Well-being Counsellor with over 5 years of experience in counselling and emotional wellness.</p>
            <p>Through her counselling practice, Mindshift, she provides a safe and supportive space for individuals to understand themselves better, manage their emotions and deal with life&apos;s challenges.</p>
            <p>She supports individuals dealing with:</p>
            <ul className="chips" style={{ marginTop: 16 }}>{SUPPORT.map((x) => <li key={x}><span>{x}</span></li>)}</ul>
          </div>
          <div className="pic"><Image src={s.aboutImage || "/images/malika-garden.webp"} alt="Malika Vasudeva" width={900} height={1106} sizes="(max-width: 860px) 100vw, 40vw" /></div>
        </div>
      </section>

      <section className="section tint" id="proof" data-zone="feedback">
        <div className="wrap">
          <div className="head"><h2>Why people trust Malika</h2></div>
          <div className="trust">
            <div className="glass"><strong>5+ years</strong><p>of experience in counselling and emotional wellness</p></div>
            <div className="glass"><strong>Her own clinic</strong><p><a className="link" href={s.mapUrl} target="_blank" rel="noopener" data-track="map">Rama Complex, Kunraghat, Gorakhpur</a></p></div>
            <div className="glass"><strong>Groups and workshops</strong><p>Interactive sessions on well-being, communication and stress</p></div>
          </div>
          <h3 style={{ margin: "48px 0 20px" }}>Real messages from her clients</h3>
          <div className="proof">
            {PROOF.map(([w, h, alt], i) => <Image key={i} src={`/images/feedback-${i + 1}.webp`} alt={`Client message, in short: ${alt}`} width={w} height={h} sizes="(max-width: 640px) 90vw, (max-width: 900px) 45vw, 400px" />)}
          </div>
          <p className="soft small" style={{ marginTop: 8 }}>Screenshots of messages sent by clients. No names are shown. Everyone&apos;s experience is different.</p>
        </div>
      </section>

      <section className="section tight" id="services" data-zone="service tiles">
        <div className="wrap">
          <div className="head"><h2>What can we help with?</h2></div>
          <div className="tiles">
            {SERVICES.map((x) => (
              <a key={x.slug} href="#book" data-service={x.slug} className="tile rise">
                <Image src={serviceImage(s, x.slug)} alt="" width={640} height={640} sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 400px" />
                <span>{x.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head"><h2>How it works</h2></div>
          <ol className="path">
            <li>Book a time, or leave your number and we will call.</li>
            <li>Meet at the Gorakhpur clinic, or online from home.</li>
            <li>Talk things through, at your pace, in a supportive space.</li>
          </ol>
        </div>
      </section>

      <section className="section tint" data-zone="workshops">
        <div className="wrap two even">
          <div>
            <h2>Group sessions and workshops</h2>
            <p className="soft" style={{ marginTop: 16 }}>Interactive sessions for groups and teams. Send a message to plan one.</p>
          </div>
          <ul className="chips">{WORKSHOPS.map((x) => <li key={x}><span>{x}</span></li>)}</ul>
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
    </>
  );
}
