"use client";

import { site } from "@/lib/site";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Topbar } from "@/components/Topbar";
import { currentNavTone } from "@/lib/nav-tone";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(sync: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", sync);
  return () => media.removeEventListener("change", sync);
}

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function sceneTravel(el: HTMLElement) {
  return Math.max(0, el.offsetHeight - (el.querySelector(".harbor-fixed")?.clientHeight ?? window.innerHeight));
}

export function HarborScene() {
  const pin = useRef<HTMLElement>(null);
  const announced = useRef(false);
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => null,
  );
  const [mode, setMode] = useState<"sunset" | "night">("night");
  const [hintOn, setHintOn] = useState(true);
  const [isNight, setIsNight] = useState(false);
  const [isPast, setIsPast] = useState(false);
  const [navTone, setNavTone] = useState("night");
  const [status, setStatus] = useState("");
  useEffect(() => {
    const el = pin.current;
    if (!el) return;
    const theme = document.querySelector('meta[name="theme-color"]');

    const paint = (progress: number) => {
      const travel = clamp(progress);
      const sunsetEnd = 0.16;
      const night = clamp((travel - sunsetEnd) / 0.52);
      const intro = clamp(1 - travel / sunsetEnd);
      const hint = clamp(1 - travel / 0.22);
      const copy = night > 0.45 ? "#f3ead7" : "#16120c";
      const past = el.getBoundingClientRect().bottom <= 48;
      const nextNight = night > 0.5;
      const nextTone = past ? currentNavTone() : "night";
      const nextHint = hint > 0.2 && !past;

      el.style.setProperty("--day", String(1 - night));
      el.style.setProperty("--night", String(night));
      el.style.setProperty("--intro", String(intro));
      el.style.setProperty("--hint", String(hint));
      el.style.setProperty("--progress", String(travel));
      el.style.setProperty("--copy", copy);
      document.documentElement.style.setProperty("--copy", copy);
      document.documentElement.style.background = nextNight ? "#070b16" : "#1a4d6a";
      theme?.setAttribute("content", nextNight ? "#070b16" : "#07141f");

      setIsNight((value) => (value === nextNight ? value : nextNight));
      setIsPast((value) => (value === past ? value : past));
      setNavTone((value) => (value === nextTone ? value : nextTone));
      setHintOn((value) => (value === nextHint ? value : nextHint));

      if (night > 0.8 && !announced.current) {
        announced.current = true;
        setStatus(`Baltimore Tech Week. ${site.dates}.`);
      }
      if (night < 0.2 && announced.current) {
        announced.current = false;
        setStatus("");
      }
    };

    const onScroll = () => {
      if (reduced) {
        paint(mode === "night" ? 1 : 0);
        return;
      }
      const distance = sceneTravel(el);
      const progress = distance <= 0 ? 0 : clamp(-el.getBoundingClientRect().top / distance);
      paint(progress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, mode]);

  function scrollIn() {
    const el = pin.current;
    if (!el) return;
    window.scrollTo({ top: el.offsetTop + sceneTravel(el), behavior: "smooth" });
  }

  const pinClass = [
    "harbor-pin",
    isNight ? "is-night" : "",
    isPast ? "is-past" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      ref={pin}
      className={pinClass}
      id="main"
      data-nav-tone={navTone}
      aria-label={`Baltimore Tech Week, ${site.dates}, from sunset into night.`}
    >
      <Topbar scene />
      <div className="cycle-progress" aria-hidden="true" />
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {reduced && !isPast ? (
        <div className="mode-toggle">
          <button type="button" aria-pressed={mode === "sunset"} onClick={() => setMode("sunset")}>
            Sunset
          </button>
          <button type="button" aria-pressed={mode === "night"} onClick={() => setMode("night")}>
            Night
          </button>
        </div>
      ) : null}
      <div className="harbor-fixed">
        <Image
          className="plate plate-day"
          src="/images/harbor-sunset.jpg"
          alt="Painted Baltimore harbor at sunset, with the World Trade Center, National Aquarium, and Domino Sugars."
          fill
          priority
          sizes="100vw"
        />
        <div className="night-harbor" aria-hidden="true">
          <div className="night-art">
            <Image className="plate" src="/images/harbor-night.jpg" alt="" fill unoptimized />
            <svg width="0" height="0" className="absolute">
              <defs>
                <filter id="domino-tubes" colorInterpolationFilters="sRGB">
                  {/* Isolate the bright painted lettering from the dark sign backing. */}
                  <feColorMatrix values="0 0 0 0 1
                                         0 .45 0 0 .22
                                         0 .18 0 0 .025
                                         2 1 0 0 -.85" />
                </filter>
              </defs>
            </svg>
            <div className="domino-light" />
            <div className="domino-reflection" />
          </div>
        </div>
        <div className="plate-veil" />
        <div className="hero-intro">
          <p className="hero-intro-message">
            <span className="sunset-invite">Three days of tech, new connections and nights out in Baltimore.</span>
            <small>{site.dates} · Baltimore, MD</small>
          </p>
        </div>
        <button
          className={hintOn && !reduced ? "day-scroll day-scroll-cue is-on" : "day-scroll day-scroll-cue"}
          type="button"
          aria-label="Scroll into Baltimore Tech Week"
          tabIndex={hintOn && !reduced ? 0 : -1}
          onClick={scrollIn}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M6 8.5 16 17.5 26 8.5" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 17 16 26 26 17" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="night-title" tabIndex={-1}>
          <div className="night-title-inner">
            <h1 id="landing-title">
              <span>Baltimore</span>{" "}
              <span>Tech Week</span>
            </h1>
            <p className="night-eyebrow night-title-date">
              <span className="night-title-accent">Connect. Learn. Grow.</span>
              {reduced && <small className="night-dates">{site.dates}</small>}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
