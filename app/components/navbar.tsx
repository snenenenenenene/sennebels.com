"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Cat, EnvelopeSimple } from "@phosphor-icons/react";
import { GLASS, TAP } from "./ui";
import { DirectionalLink } from "./transition";

/**
 * Top navigation on Liquid Glass, with the page scrolling underneath.
 *
 * The active pill is ONE element positioned from a measurement, not a shared
 * layoutId handed between links. With layoutId, the outgoing pill unmounts on
 * one frame and the incoming one mounts on the next, so Framer animates from a
 * stale rectangle and the pill visibly flies outside the bar. Measuring the
 * active link and moving a single pill to it cannot desynchronise that way.
 * It animates `left`, not `x`: Motion 14 runs `x` on the compositor while
 * `width` stays on the main thread, so the two could drift apart mid-slide.
 */

/**
 * Pull a route's heavy assets into cache when someone points at its link.
 * Maria is 1.3 MB, which is not worth spending on every visitor who never
 * opens /fun, but is worth spending the moment they look like they might.
 * Fires once per asset for the life of the page.
 */
const warmed = new Set<string>();
function warm(urls?: string[]) {
  if (!urls) return;
  for (const url of urls) {
    if (warmed.has(url)) continue;
    warmed.add(url);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "fetch";
    link.crossOrigin = "anonymous";
    link.href = url;
    document.head.appendChild(link);
  }
}

const LINKS = [
  { href: "/", label: "Work", tint: "red" as const },
  { href: "/projects", label: "Projects", tint: "green" as const },
  { href: "/about", label: "About", tint: "blue" as const },
  { href: "/fun", label: "Fun", tint: "yellow" as const, warm: ["/models/maria.glb", "/draco/draco_decoder.wasm"] },
];

/** Pill ground and the type colour that sits on it, per destination. */
const PILL: Record<string, { bg: string; text: string }> = {
  red: {
    bg: "bg-[color-mix(in_srgb,var(--sys-red)_15%,var(--raised))]",
    text: "text-tone-red",
  },
  blue: {
    bg: "bg-[color-mix(in_srgb,var(--sys-blue)_15%,var(--raised))]",
    text: "text-tone-blue",
  },
  green: {
    bg: "bg-[color-mix(in_srgb,var(--sys-green)_15%,var(--raised))]",
    text: "text-tone-green",
  },
  yellow: {
    bg: "bg-[color-mix(in_srgb,var(--sys-yellow)_28%,var(--raised))]",
    text: "text-tone-yellow",
  },
};

export function Navbar({ email }: { email: string }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  const activeIndex = LINKS.findIndex((l) =>
    l.href === "/" ? pathname === "/" : pathname.startsWith(l.href),
  );

  useEffect(() => {
    const measure = () => {
      const el = refs.current[activeIndex];
      if (!el) return setPill(null);
      setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    // Fonts land after first paint and change the widths under us.
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeIndex, pathname]);

  return (
    <div
      style={{ viewTransitionName: "persistent-nav" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3.5 sm:px-4"
    >
      <nav
        aria-label="Primary"
        className={`pointer-events-auto relative flex items-center min-[380px]:gap-1 rounded-full py-1.5 pl-2 pr-1.5 ${GLASS}`}
      >
        <Link
          href="/"
          aria-label="Senne Bels, home"
          className="grid size-tap shrink-0 place-items-center rounded-full text-tone-red"
        >
          <Cat size={20} weight="fill" aria-hidden />
        </Link>

        {pill && (
          <motion.span
            aria-hidden
            className={`absolute inset-y-1.5 rounded-full ${
              PILL[LINKS[activeIndex]?.tint ?? "blue"].bg
            }`}
            initial={false}
            animate={{ left: pill.x, width: pill.w }}
            transition={
              reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.4 }
            }
          />
        )}

        {LINKS.map((l, i) => {
          const active = i === activeIndex;
          return (
            <DirectionalLink
              key={l.href}
              href={l.href}
              direction="nav-lateral"
              ref={(el) => {
                refs.current[i] = el;
              }}
              aria-current={active ? "page" : undefined}
              onMouseEnter={() => warm(l.warm)}
              onFocus={() => warm(l.warm)}
              className={`relative z-10 flex min-h-tap min-w-[44px] px-0.5 min-[380px]:w-[62px] items-center justify-center sm:w-[74px] text-callout font-medium transition-colors duration-200 ${
                active ? PILL[l.tint].text : "text-ink-2 hover:text-ink"
              }`}
            >
              {l.label}
            </DirectionalLink>
          );
        })}

        {/* The label does not fit next to three tabs at 375px, so below sm the
            button keeps its tap target and drops to the envelope alone. */}
        <a
          href={`mailto:${email}`}
          aria-label="Get in touch"
          className={`relative z-10 ml-1 grid size-tap shrink-0 place-items-center rounded-full bg-mark-yellow text-callout font-semibold text-[#1E1515] sm:flex sm:min-h-tap sm:w-auto sm:px-4 ${TAP}`}
        >
          <EnvelopeSimple size={18} weight="fill" aria-hidden className="sm:hidden" />
          <span className="hidden sm:inline">Get in touch</span>
        </a>
      </nav>
    </div>
  );
}
