"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef } from "react";
import styles from "./sponsors.module.css";

const examples = {
  Silver: [
    {
      label: "Website",
      src: "/silver-website.png",
      alt: "A linked logo in the Silver row below the larger Gold logos on the sponsor page.",
    },
    {
      label: "Event signage",
      src: "/silver-signage.png",
      alt: "A Silver logo on a sponsor banner beside the check-in desk.",
    },
    {
      label: "Social post",
      src: "/silver-social.png",
      alt: "A logo alongside five other sponsors in a group thank-you post.",
    },
  ],
  Gold: [
    {
      label: "Priority placement",
      src: "/gold-placement.png",
      alt: "Larger Gold logos appear above Silver logos on the website and event signage.",
    },
    {
      label: "Attendee badges",
      src: "/gold-badges.png",
      alt: "Gold sponsor logos appear below the attendee’s name and organization on a badge.",
    },
    {
      label: "Dedicated social post",
      src: "/gold-social.png",
      alt: "A dedicated post introduces a Gold sponsor with its logo, social handle and website.",
    },
    {
      label: "Email feature",
      src: "/gold-email.png",
      alt: "A Tech Week email features a Gold sponsor’s logo, company description and website link.",
    },
  ],
};

type Tier = keyof typeof examples;

function Example({ tier, label, src, alt }: { tier: Tier } & (typeof examples)[Tier][number]) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Image src={src} width={1200} height={900} unoptimized alt="" />
        {label}
      </button>
      <dialog ref={dialog} aria-label={`${tier} sponsor example: ${label}`}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <form method="dialog">
          <button aria-label="Close preview"><X aria-hidden="true" /></button>
          <Image src={src} width={1200} height={900} unoptimized alt={alt} />
        </form>
      </dialog>
    </div>
  );
}

export function SponsorExamples({ tier }: { tier: Tier }) {
  return (
    <div className={styles.examples}>
      <strong>See where your logo could appear</strong>
      <div className={styles.previews}>
        {examples[tier].map(example => <Example key={example.src} tier={tier} {...example} />)}
      </div>
    </div>
  );
}
