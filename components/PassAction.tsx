"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { salesStart, site } from "@/lib/site";
import { PassInterest } from "./PassInterest";
import { SaveDates } from "./SaveDates";

const soldOut = process.env.NEXT_PUBLIC_TICKETS_SOLD_OUT === "true";
const checkout = !soldOut && process.env.NEXT_PUBLIC_TICKET_URL?.trim();
const signupEnabled = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "true";

export function useTicketLink() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!checkout) return;
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      const remaining = salesStart - Date.now();
      if (remaining <= 0) setOpen(true);
      else timer = setTimeout(update, Math.min(remaining, 86400000));
    }
    update();
    return () => clearTimeout(timer);
  }, []);
  return open && checkout
    ? { href: checkout, label: "Get Tickets", open: true }
    : { href: "/tickets", label: soldOut ? "Join waitlist" : "View passes", open: false };
}

export function PassAction({ id, tickets = false, hero = false }: {
  id: string;
  tickets?: boolean;
  hero?: boolean;
}) {
  const { href, label, open } = useTicketLink();
  const updates = signupEnabled && (
    <PassInterest id={id} hint="" pass={soldOut ? "Festival ticket waitlist" : undefined} buttonLabel={soldOut ? "Join waitlist" : open ? "Join the email list" : "Get ticket updates"}
      successMessage={soldOut ? "You’re on the ticket waitlist." : "You’re on the list for Baltimore Tech Week updates."} />
  );

  if (!tickets && !hero) return updates || null;

  return (
    <div className="festival-action" id={tickets ? "pass-options" : undefined}>
      {!open && <p>{soldOut ? "Festival passes are sold out." : "Tickets go on sale soon."}</p>}
      {tickets && !open ? updates || (soldOut
        ? <a className="guide-button" href={`mailto:${site.email}?subject=Please%20add%20me%20to%20the%20ticket%20waitlist`}>Request a waitlist spot by email</a>
        : <SaveDates className="guide-button" />) : (
        <div className="intro-links">
          <Link className="pass-link" href={href}>{label}</Link>
          {hero && <Link className="underline underline-offset-4" href="/schedule">Festival Guide</Link>}
        </div>
      )}
    </div>
  );
}
