"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow, Menu } from "./icons";
import { context, track } from "./track";

const NAV = [["#about", "About"], ["#services", "Services"], ["#fees", "Fees"], ["#contact", "Contact"], ["#reviews", "Reviews"]];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><Menu /></button>
      <nav id="nav" className="nav" data-open={open} data-zone="header" onClick={() => setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <a href="#book" className="btn">Book a session</a>
      </nav>
    </>
  );
}

export function CopyPhone({ number, children }: { number: string; children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button" className="phone"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(number);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {}
        track("copy_phone", "copy button");
      }}
    >
      <span aria-live="polite">{done ? "Number copied" : children}</span><span className="sr"> (copy number)</span>
    </button>
  );
}

export function Gallery({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.7, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <>
      <ul className={`gallery ${className}`} ref={ref} tabIndex={0} aria-label={label}>{children}</ul>
      <div className="wrap btns" style={{ marginTop: 24 }}>
        <button className="round" aria-label="Previous" onClick={() => go(-1)}><Arrow left /></button>
        <button className="round" aria-label="Next" onClick={() => go(1)}><Arrow /></button>
      </div>
    </>
  );
}

export function QuickForm({ services }: { services: [string, string][] }) {
  const [state, set] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  if (state === "done")
    return (
      <div className="quick" role="status">
        <h3>Thank you. We have your number.</h3>
        <p style={{ margin: 0, color: "var(--soft)" }}>You will get a call or a WhatsApp message during clinic hours. If it is urgent, please call us now.</p>
      </div>
    );
  return (
    <form
      className="quick" noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        set("busy");
        setError("");
        try {
          const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(f), page: location.pathname, ...context() }) });
          if (!r.ok) throw new Error((await r.json().catch(() => null))?.error);
          set("done");
        } catch (x) {
          setError(x instanceof Error && x.name === "Error" && x.message ? x.message : "That did not go through. Please call or WhatsApp us.");
          set("idle");
        }
      }}
    >
      <h3>Ask for a call back</h3>
      <div className="field">
        <label htmlFor="q-phone">Mobile number</label>
        <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="98765 43210" aria-describedby={error ? "q-err" : undefined} />
      </div>
      <div className="field">
        <label htmlFor="q-service">What is it about?</label>
        <select id="q-service" name="service" defaultValue="not-sure">
          <option value="not-sure">I don&apos;t know yet</option>
          {services.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {error && <p id="q-err" className="err" role="alert" style={{ margin: 0 }}>{error}</p>}
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending" : "Call me back"}</button>
    </form>
  );
}
