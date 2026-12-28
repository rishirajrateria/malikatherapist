import { Nav, CopyPhone } from "@/components/client";
import { Phone, WhatsApp } from "@/components/icons";
import { Daylight } from "@/components/daylight";
import { Liquid } from "@/components/liquid";
import { Tracker } from "@/components/track";
import { waLink } from "@/components/ui";
import { getSettings, prettyPhone } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Daylight />
      <a href="#main" className="skip">Skip to content</a>
      <header className="header">
        <div className="wrap" style={{ position: "relative" }} data-liquid="9">
          <a href="#main" className="brand">Mindshift<span>Counselling &amp; Well-being</span></a>
          <Nav />
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer" data-zone="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <h2>Mindshift</h2>
              <p>Counselling and well-being practice led by Malika Vasudeva.</p>
            </div>
            <div>
              <h2>Clinic</h2>
              <address>{s.addressLine}, {s.locality} {s.postalCode}, Uttar Pradesh</address>
            </div>
            <div>
              <h2>Contact</h2>
              <ul>
                <li><CopyPhone number={s.phone}>{prettyPhone(s.phone)}</CopyPhone></li>
                <li><a href={waLink(s)} target="_blank" rel="noopener">WhatsApp</a></li>
                {s.publicEmail && <li><a href={`mailto:${s.publicEmail}`}>Email</a></li>}
                {s.mapUrl && <li><a href={s.mapUrl} target="_blank" rel="noopener" data-track="map">Google Maps</a></li>}
                {s.instagram && <li><a href={s.instagram} target="_blank" rel="noopener" data-track="social">Instagram</a></li>}
                {s.facebook && <li><a href={s.facebook} target="_blank" rel="noopener" data-track="social">Facebook</a></li>}
              </ul>
            </div>
          </div>
          <details style={{ marginTop: 32 }}>
            <summary style={{ cursor: "pointer" }}>Privacy</summary>
            <p className="small" style={{ marginTop: 10, maxWidth: "70ch" }}>
              When you book or ask for a call back, we keep what you type so we can contact you and arrange the session. We count visits and button clicks using a random ID stored in your browser, with no advertising cookies. We do not sell your details. Call or message us to see, correct or delete them.
            </p>
          </details>
          <p className="legal">
            This is not an emergency service. If you or someone else is in danger, call <a href="tel:112" data-at="emergency">112</a>. For free support at any hour, call Tele MANAS on <a href="tel:14416" data-at="emergency">14416</a>.
          </p>
        </div>
      </footer>
      <a href={`tel:${s.phone}`} className="stick call" data-liquid="4" data-at="sticky button"><Phone />Call</a>
      <a href={waLink(s)} className="stick wa" data-liquid="4" target="_blank" rel="noopener" data-at="sticky button"><WhatsApp />WhatsApp</a>
      <Liquid />
      <Tracker phones={[s.phone, s.phone2].filter(Boolean)} />
    </>
  );
}
