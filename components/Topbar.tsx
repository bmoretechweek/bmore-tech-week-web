"use client";

import { ArrowRight, Building2, ChevronDown, MapPin } from "lucide-react";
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

const hostOptions = [
  { href: "/partners", label: "At our venue", icon: Building2 },
  { href: "/community-events", label: "At your venue", icon: MapPin },
];

function HostOption({ option }: { option: (typeof hostOptions)[number] }) {
  return (
    <span className="host-choice">
      <option.icon size={20} strokeWidth={1.75} aria-hidden="true" />
      <span>{option.label}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </span>
  );
}

function HostMenu({ pathname }: { pathname: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <details ref={menu} className="host-menu"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="harbor-link">Host a Session <ChevronDown size={16} aria-hidden="true" /></summary>
      <div className="host-options">
        {hostOptions.map(option => (
          <Link key={option.href} href={option.href}
            aria-current={pathname === option.href ? "page" : undefined}
            onClick={() => { if (menu.current) menu.current.open = false; }}>
            <HostOption option={option} />
          </Link>
        ))}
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
  const primaryLinks = nav.primary.filter(item => item.href !== "/tickets" && (item.href !== "/" || pathname !== "/"));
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
    const last = links?.[links.length - 1];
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
      if (event.key === "Tab" && ((event.shiftKey && document.activeElement === toggle) ||
          (!event.shiftKey && document.activeElement === last))) {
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
        {primaryLinks.map((item) => item.href === "/partners" ? (
          <HostMenu key={item.href} pathname={pathname} />
        ) : (
          <span key={item.href} className="topbar-corner-item">
            <Link className="harbor-link" href={item.href} aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          </span>
        ))}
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
            {primaryLinks.map((item) => item.href === "/partners" ? (
              <div key={item.href} className="drawer-host-options" role="group" aria-label={item.label}>
                <strong>{item.label}</strong>
                {hostOptions.map(option => (
                  <Link className="topbar-drawer-link" key={option.href} href={option.href}
                    aria-current={pathname === option.href ? "page" : undefined}
                    onClick={() => setOpenPath(null)}>
                    <HostOption option={option} />
                  </Link>
                ))}
              </div>
            ) : (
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
            {showTicket && <Link className="topbar-drawer-link ticket-nav" href={ticket.href} onClick={() => setOpenPath(null)}>{ticket.label}</Link>}
          </div>
        </div>
      ) : null}
    </header>
  );
}
