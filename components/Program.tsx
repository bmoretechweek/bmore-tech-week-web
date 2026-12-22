"use client";

import { useState } from "react";
import { schedule } from "@/lib/site";

const filters = { day: "Day", format: "Format", category: "Topic" };
export function Program() {
  const [selection, setSelection] = useState({ day: "", format: "", category: "" });
  if (!schedule.length) return null;
  const keys = Object.keys(filters) as (keyof typeof filters)[];
  const matches = schedule.filter(item => keys.every(key => !selection[key] || selection[key] === item[key]));
  return (
    <section className="festival-inquiry">
      <h2>Confirmed sessions</h2>
      {keys.map(key => (
        <label key={key}>{filters[key]}
          <select value={selection[key]} onChange={e => setSelection({...selection, [key]: e.target.value})}>
            <option value="">All</option>
            {Array.from(new Set(schedule.map(item => item[key]))).map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
      ))}
      {!matches.length && <p role="status">No sessions match. Try another day or topic.</p>}
      {matches.map(item => (
        <article key={item.id} id={item.id}>
          <h3>{item.title}</h3>
          <p>{item.host} · {item.day} · {item.time} ET · {item.venue}</p>
          <p>{item.format} · {item.category} · {item.audience}</p>
          <p>{item.description}</p>
          <p>{item.outcome}</p>
          {item.speakers.length > 0 && <p>{item.speakers.join(", ")}</p>}
          <p>{item.accessibility}</p>
          <p>{item.registration}</p>
          {item.registrationUrl && <a className="underline" href={item.registrationUrl}>Register for {item.title}</a>}
        </article>
      ))}
    </section>
  );
}
