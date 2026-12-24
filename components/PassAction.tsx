"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { site, ticketUrl } from "@/lib/site";
import { PassInterest } from "./PassInterest";

const soldOut = process.env.NEXT_PUBLIC_TICKETS_SOLD_OUT === "true";
const signupEnabled = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "true";

export function useTicketLink() {
  return soldOut
    ? { href: "/tickets", label: "Join waitlist", open: false }
    : { href: ticketUrl, label: "Get Tickets", open: true };
}

export function PassAction({ id, tickets = false, hero = false }: {
  id: string;
  tickets?: boolean;
  hero?: boolean;
}) {
  const { href, label, open } = useTicketLink();
  const updates = signupEnabled && (
    <PassInterest id={id} hint="" pass={soldOut ? "Festival ticket waitlist" : undefined} buttonLabel={soldOut ? "Join waitlist" : "Join the email list"}
      successMessage={soldOut ? "You’re on the ticket waitlist." : "You’re on the list for Baltimore Tech Week updates."} />
  );

  if (!tickets && !hero) return updates || null;

  return (
    <div className="festival-action" id={tickets ? "pass-options" : undefined}>
      {!open && <p>Festival passes are sold out.</p>}
      {tickets && !open ? updates || (
        <a className="guide-button" href={`mailto:${site.email}?subject=Please%20add%20me%20to%20the%20ticket%20waitlist`}>Request a waitlist spot by email</a>
      ) : (
        <div className="intro-links">
          <Link className="pass-link" href={href}>{open ? "Get my festival pass" : label} <ArrowRight aria-hidden="true" /></Link>
        </div>
      )}
    </div>
  );
}
