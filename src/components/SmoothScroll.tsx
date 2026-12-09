"use client";

import type Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createContext, useContext, useEffect, useRef } from "react";

const LenisRefContext = createContext<React.RefObject<Lenis | null> | null>(null);

/**
 * Loads Lenis dynamically after first paint; never loaded when
 * `prefers-reduced-motion: reduce` is active.
 */
export function SmoothScroll({
  children,
  reveal = false,
}: {
  children: React.ReactNode;
  reveal?: boolean;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useSectionReveal(reveal);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let rafId = 0;

    async function startLenis() {
      if (cancelled || mq.matches || lenisRef.current) return;
      const { default: LenisCtor } = await import("lenis");
      if (cancelled || mq.matches) return;
      lenisRef.current = new LenisCtor({
        autoRaf: true,
        lerp: 0.09,
        anchors: { offset: 0 },
      });
    }

    function onChange() {
      if (mq.matches) {
        lenisRef.current?.destroy();
        lenisRef.current = null;
      } else {
        void startLenis();
      }
    }

    if (!mq.matches) {
      rafId = requestAnimationFrame(() => {
        void startLenis();
      });
    }

    mq.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onChange);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisRefContext.Provider value={lenisRef}>{children}</LenisRefContext.Provider>;
}

/**
 * Marks each [data-section] with `is-in` when it enters the viewport, which
 * the variant stylesheets use to play the section's entrance.
 */
export function useSectionReveal(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const els = document.querySelectorAll<HTMLElement>("[data-section]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("is-in");
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
}

/** Smooth-scroll to a selector through Lenis, falling back to native smooth scroll. */
export function useScrollTo() {
  const lenisRef = useContext(LenisRefContext);
  return (target: string) => {
    if (lenisRef?.current) lenisRef.current.scrollTo(target, { offset: 0 });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  };
}
