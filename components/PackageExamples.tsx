"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef } from "react";
import styles from "./PackageExamples.module.css";
import communityRoom from "@/images/packages/community-room.webp";
import communityWebsite from "@/images/packages/community-website.webp";
import communityAnnouncements from "@/images/packages/community-announcements.webp";
import signatureRoom from "@/images/packages/signature-room.webp";
import signatureFeaturedSpot from "@/images/packages/signature-featured-spot.webp";
import signatureSocialPost from "@/images/packages/signature-social-post.webp";
import signatureSignage from "@/images/packages/signature-signage.webp";
import presentingPanel from "@/images/packages/presenting-panel.webp";
import presentingSpeakerEntry from "@/images/packages/presenting-speaker-entry.webp";
import presentingAttendeeBadge from "@/images/packages/presenting-attendee-badge.webp";
import presentingOpeningCelebration from "@/images/packages/presenting-opening-celebration.webp";
import silverWebsite from "@/images/packages/silver-website.webp";
import silverSignage from "@/images/packages/silver-signage.webp";
import silverSocialPost from "@/images/packages/silver-social-post.webp";
import goldPriorityPlacement from "@/images/packages/gold-priority-placement.webp";
import goldAttendeeBadge from "@/images/packages/gold-attendee-badge.webp";
import goldSocialPost from "@/images/packages/gold-social-post.webp";
import goldEmailFeature from "@/images/packages/gold-email-feature.webp";
import goldOpeningCelebration from "@/images/packages/gold-opening-celebration.webp";

const examples = {
  "Community Host": [
    {
      label: "Session room",
      src: communityRoom,
      alt: "A dedicated room for a Community Host session with up to 20 people.",
    },
    {
      label: "Website",
      src: communityWebsite,
      alt: "The host’s name and logo on the Tech Week website.",
    },
    {
      label: "Tech Week announcements",
      src: communityAnnouncements,
      alt: "A Tech Week announcement email to passholders highlights your session title and company alongside two other events.",
    },
  ],
  "Signature Host": [
    {
      label: "Session room",
      src: signatureRoom,
      alt: "A Signature Host session room for up to 75 people.",
    },
    {
      label: "Featured listing",
      src: signatureFeaturedSpot,
      alt: "A Signature Host event marked Featured on the Tech Week schedule.",
    },
    {
      label: "Social post",
      src: signatureSocialPost,
      alt: "A Tech Week social post promoting the host’s event.",
    },
    {
      label: "Event signs",
      src: signatureSignage,
      alt: "The Signature Host’s logo on event signage.",
    },
  ],
  "Presenting Host": [
    {
      label: "Panel",
      src: presentingPanel,
      alt: "A panel discussion with Presenting Host credit.",
    },
    {
      label: "Speaker entry",
      src: presentingSpeakerEntry,
      alt: "Free entry for speakers on the day of their session.",
    },
    {
      label: "Attendee badge",
      src: presentingAttendeeBadge,
      alt: "Presenting Host logo placement on an attendee badge.",
    },
    {
      label: "Opening celebration",
      src: presentingOpeningCelebration,
      alt: "Recognition for the Presenting Host at the opening celebration.",
    },
  ],
  Silver: [
    {
      label: "Website",
      src: silverWebsite,
      alt: "A linked logo in the Silver row on the sponsor page.",
    },
    {
      label: "Event signage",
      src: silverSignage,
      alt: "A Silver sponsor logo on an event sign.",
    },
    {
      label: "Social post",
      src: silverSocialPost,
      alt: "A logo alongside other sponsors in a group thank-you post.",
    },
  ],
  Gold: [
    {
      label: "Priority placement",
      src: goldPriorityPlacement,
      alt: "Gold logos appear above Silver logos on the website and event signs.",
    },
    {
      label: "Attendee badge",
      src: goldAttendeeBadge,
      alt: "Gold logo placement on an attendee badge.",
    },
    {
      label: "Social post",
      src: goldSocialPost,
      alt: "A social post introducing a Gold sponsor and its company.",
    },
    {
      label: "Email feature",
      src: goldEmailFeature,
      alt: "A Gold sponsor’s logo and company description in a Tech Week email.",
    },
    {
      label: "Opening celebration",
      src: goldOpeningCelebration,
      alt: "Recognition for a Gold sponsor at the opening celebration.",
    },
  ],
};

type Tier = keyof typeof examples;

function Example({ tier, label, src, alt }: { tier: Tier } & (typeof examples)[Tier][number]) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Image src={src} unoptimized alt="" />
        {label}
      </button>
      <dialog ref={dialog} aria-label={`${tier} example: ${label}`}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <form method="dialog">
          <button aria-label="Close preview"><X aria-hidden="true" /></button>
          <Image src={src} unoptimized alt={alt} />
        </form>
      </dialog>
    </div>
  );
}

export function PackageExamples({ tier }: { tier: Tier }) {
  const isHost = tier !== "Gold" && tier !== "Silver";

  return (
    <div className={styles.examples}>
      <strong>{isHost ? "See hosting examples" : "See where your logo could appear"}</strong>
      <div className={isHost ? `${styles.previews} ${styles.host}` : styles.previews}>
        {examples[tier].map(example => <Example key={example.label} tier={tier} {...example} />)}
      </div>
    </div>
  );
}
