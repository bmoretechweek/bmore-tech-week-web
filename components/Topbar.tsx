"use client";

import { ArrowRight, ChevronDown, HandHeart, Mic, UsersRound } from "lucide-react";
import styles from "./Topbar.module.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { currentNavTone } from "@/lib/nav-tone";
import { useTicketLink } from "./PassAction";
import { nav } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const path = href.split("#")[0];
  return pathname === path || pathname.startsWith(`${path}/`);
}

const icons = { "/partners": Mic, "/sponsors": HandHeart, "/volunteer": UsersRound };

function GetInvolved({ closeDrawer }: { closeDrawer?: () => void }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (closeDrawer) return;
    const element = menu.current!;
    const close = () => { element.open = false; };
    const outside = (event: Event) => {
      if (!element.contains(event.target as Node)) close();
    };
    const mobile = window.matchMedia("(max-width: 1040px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    mobile.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      mobile.removeEventListener("change", close);
    };
  }, [closeDrawer]);

  return (
    <details
      ref={menu}
      className={styles.group}
      onKeyDown={event => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.stopPropagation();
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary className={closeDrawer ? "topbar-drawer-link" : "harbor-link"}>
        Get Involved <ChevronDown size={18} aria-hidden="true" />
      </summary>
      <div className={styles.options}>
        {nav.involved.map(({ href, label, description, compactDescription }) => {
          const Icon = icons[href as keyof typeof icons];
          return (
            <Link key={href} href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined}
              onClick={() => {
                if (menu.current) menu.current.open = false;
                closeDrawer?.();
              }}>
              <Icon className={styles.icon} size={21} aria-hidden="true" />
              <span>{label}<small>{closeDrawer ? description : compactDescription}</small></span>
              {!closeDrawer && <ArrowRight className={styles.arrow} size={16} aria-hidden="true" />}
            </Link>
          );
        })}
      </div>
    </details>
  );
}

export function Topbar({
  scene = false,
  inertBar = false,
}: {
  scene?: boolean;
  inertBar?: boolean;
}) {
  const pathname = usePathname();
  const ticket = useTicketLink();
  const primaryLinks = nav.primary.filter(item => item.href !== "/" || pathname !== "/");
  const showTicket = pathname !== "/tickets" || ticket.open;
  const bar = useRef<HTMLElement>(null);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [tone, setTone] = useState(scene ? "night" : "dark");

  useEffect(() => {
    if (scene) return;
    const paint = () => setTone(currentNavTone());
    const frame = requestAnimationFrame(paint);
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, [scene, pathname]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("is-nav-open");
    const toggle = bar.current?.querySelector<HTMLButtonElement>(".topbar-burger");
    const links = bar.current?.querySelectorAll<HTMLAnchorElement>(".topbar-drawer a");
    const first = links?.[0];

    first?.focus();
    const desktop = window.matchMedia("(min-width: 1041px)");
    const close = () => setOpenPath(null);
    window.addEventListener("popstate", close);
    desktop.addEventListener("change", close);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggle?.focus();
      }
      if (event.key !== "Tab") return;
      const controls = bar.current?.querySelectorAll<HTMLElement>(".topbar-drawer a, .topbar-drawer summary");
      const last = Array.from(controls ?? []).filter(el => el.getClientRects().length).at(-1);
      if ((event.shiftKey && document.activeElement === toggle) ||
          (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : toggle)?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("is-nav-open");
      window.removeEventListener("popstate", close);
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={bar}
      className={`${scene ? "topbar" : "topbar site-topbar"}${open ? " is-menu-open" : ""}`}
      data-nav-tone={tone}
      inert={inertBar || undefined}
    >
      {!open && showTicket && <Link className="ticket-nav mobile-pass" href={ticket.href}>{ticket.label}</Link>}
      <button
        type="button"
        className="topbar-burger"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenPath(open ? null : pathname)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <nav className="topbar-links topbar-desktop" aria-label="Primary">
        {primaryLinks.map((item) => (
          <span key={item.href} className="topbar-corner-item">
            <Link className="harbor-link" href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          </span>
        ))}
        <GetInvolved />
        {showTicket && <Link className="ticket-nav" href={ticket.href}>{ticket.label}</Link>}
      </nav>
      {open ? (
        <div className="topbar-drawer-layer">
          <button type="button" className="topbar-drawer-backdrop" tabIndex={-1} aria-label="Close menu" onClick={() => setOpenPath(null)} />
          <div className="topbar-drawer" id="site-menu" role="dialog" aria-label="Menu">
            <Link href="/" className="topbar-drawer-brand" onClick={() => setOpenPath(null)}>
              Baltimore
              <br />
              <span>Tech</span> Week
            </Link>
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="topbar-drawer-link"
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                onClick={() => setOpenPath(null)}
              >
                {item.label}
              </Link>
            ))}
            <GetInvolved closeDrawer={() => setOpenPath(null)} />
            {showTicket && <Link className="topbar-drawer-link ticket-nav" href={ticket.href} onClick={() => setOpenPath(null)}>{ticket.label}</Link>}
          </div>
        </div>
      ) : null}
    </header>
  );
}
