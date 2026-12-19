"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { proposalFields, options, packages, when, type Slot } from "@/lib/hosting";
import { HostBooking } from "./HostBooking";

const descriptions = [
  "Teach a practical skill in a hands-on workshop or small-group discussion.",
  "Host a panel, fireside chat, presentation, demo, networking mixer, or industry meetup.",
  "Combine talks, demos, and structured networking in an extended program.",
];

export function HostBoard() {
  const [mode, setMode] = useState<"loading" | "preview" | "live" | "closed">("loading");
  const [busy, setBusy] = useState<Slot[]>([]);
  const [format, setFormat] = useState("");
  const [tier, setTier] = useState(-1);
  const [starts, setStarts] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const plan = packages[tier];
  const slots = options(tier, busy);
  const selected = slots.find(s => s.starts === starts);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/hosting", {cache:"no-store", signal:controller.signal})
      .then(r => r.json())
      .then(data => {
        setBusy(data.busy ?? []);
        setMode(data.open ? "live" : process.env.NODE_ENV === "development" ? "preview" : "closed");
      })
      .catch(() => { if (!controller.signal.aborted) setMode("closed"); });
    return () => controller.abort();
  }, []);

  function go(next: number) {
    setError("");
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || step !== 3 || !selected) return;
    if (mode === "preview") return go(4);
    if (mode !== "live") return;
    const proposal = Object.fromEntries(new FormData(event.currentTarget));
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/hosting", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({tier, starts, proposal}),
      });
      const result = await response.json();
      if (result.ok) return go(4);
      if (response.status === 409) {
        setStarts("");
        go(2);
        setBusy(prev => [...prev, selected]);
        const fresh = await fetch("/api/hosting", {cache:"no-store"}).then(r => r.json());
        if (fresh.open) setBusy(fresh.busy);
      }
      setError(result.error);
    } catch {
      setError("We couldn’t verify your request. Please check your connection or contact the team.");
    } finally {
      setSending(false);
    }
  }

  const closed = mode === "closed";
  return (
    <div className="host-flow" id="apply">
      <h2 ref={heading} tabIndex={-1}>
        {step === 1 && (closed ? "Hosting packages" : "1. Choose a package")}
        {step === 2 && "2. Choose an event time"}
        {step === 3 && "3. Tell us about your event"}
        {step === 4 && (mode === "preview" ? "Preview complete" : "Request received")}
      </h2>
      {step === 1 && <>
        <p>You bring the speakers and program. Each package includes a venue slot, calendar listing, and shared promotion for approved events.</p>
        <ul className="tier-grid">
          {packages.map((item,index) => (
            <li key={item.name}>
              <article className="tier-card">
                <h3 className="tier-name">{item.name}</h3>
                <p className="tier-price">${item.price.toLocaleString("en-US")}</p>
                <p className="tier-summary">{descriptions[index]}</p>
                <p>{item.room} · {item.seats} seats</p>
                <p>{item.hours * 60} minutes</p>
                {!closed && <button className="partnership-cta" disabled={mode==="loading"}
                  aria-label={`Choose ${item.name}`} onClick={() => {
                    if (index !== tier) { setStarts(""); setFormat(""); }
                    setTier(index);
                    go(2);
                  }}>Choose package</button>}
              </article>
            </li>
          ))}
        </ul>
        {closed && <HostBooking className="partnership-cta" />}
      </>}
      {step > 1 && <p className="host-summary">{plan.name} · ${plan.price.toLocaleString("en-US")} · {plan.room} · {plan.hours*60} minutes
        {selected && step > 2 && <><br />{when(selected)}</>}</p>}
      {step === 2 && <>
        <p>All times are Eastern. We’ll hold your preferred time for review when you submit the form.</p>
        {[27,28].map(day => {
          const available = slots.filter(s => new Date(s.starts).getUTCDate() === day);
          return <fieldset key={day}>
            <legend>{day === 27 ? "Tuesday" : "Wednesday"}, April {day}, 2027</legend>
            <div className="host-times">
              {available.length === 0 && <p>No times available.</p>}
              {available.map(s => <button key={s.starts} aria-label={when(s)} aria-pressed={starts===s.starts}
                onClick={() => {setStarts(s.starts); setError("");}}>{when(s).split(" · ")[1].replace(" ET", "").replaceAll(":00", "")}</button>)}
            </div>
          </fieldset>;
        })}
        <div className="host-controls">
          <button onClick={() => go(1)}>Change package</button>
          <button className="partnership-cta" disabled={!selected || sending} onClick={() => go(3)}>Continue to details</button>
        </div>
      </>}
      <form hidden={step!==3} onSubmit={submit}>
        <div className="host-fields">
          {Object.entries(proposalFields(format)).map(([key,label]) => {
            if (key === "format") return (
              <label key={key}>{label}
                <select name="format" required value={format} onChange={e => setFormat(e.target.value)}>
                  <option value="" disabled>Choose an event format</option>
                  {plan?.formats.map(value => <option key={value}>{value}</option>)}
                </select>
              </label>
            );
            const short = ["organization","email","name","title"].includes(key);
            return <label key={key}>{label}
              {short ? <input name={key} type={key==="email" ? "email" : "text"} required maxLength={160}
                autoComplete={key==="title" ? "off" : key} /> :
                <textarea name={key} required={key!=="equipment"} maxLength={1200} rows={3} />}
            </label>;
          })}
        </div>
        <p>Submitting requests a time for review. No payment is due now. Next, schedule a separate planning call.</p>
        <div className="host-controls">
          <button type="button" disabled={sending} onClick={() => go(2)}>Change time</button>
          <button className="partnership-cta" disabled={sending || !selected}>{sending ? "Submitting…" : mode==="preview" ? "Preview submission" : "Submit event request"}</button>
        </div>
      </form>
      {error && <p role="alert">{error}</p>}
      {step === 4 && <>
        <p>Your event time still needs approval. Pick a separate time on Google Calendar to talk through your proposal with our team.</p>
        <HostBooking className="partnership-cta" label="Schedule a planning call" />
      </>}
    </div>
  );
}
