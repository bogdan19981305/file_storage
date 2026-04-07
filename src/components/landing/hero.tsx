"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HeroRightSlides } from "@/components/landing/hero-right-slides";

const statsConfig = [
  { target: 47.5, suffix: "K+", label: "Total Download" },
  { target: 48.2, suffix: "K+", label: "Total Review" },
  { target: 37.2, suffix: "K+", label: "Happy Customer" },
] as const;

const TITLE_PARTS: { text: string; highlight?: boolean }[] = [
  { text: "Save" },
  { text: "Digital", highlight: true },
  { text: "Assets", highlight: true },
  { text: "With" },
  { text: "Our" },
  { text: "The" },
  { text: "Storage" },
];

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const statValueRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        statsConfig.forEach((s, i) => {
          const el = statValueRefs.current[i];
          if (el) el.textContent = `${s.target.toFixed(1)}${s.suffix}`;
        });
        return;
      }

      const tlLeft = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tlLeft.from("[data-hero-overline]", {
        y: 14,
        autoAlpha: 0,
        duration: 0.45,
      });

      tlLeft.from(
        "[data-hero-word]",
        {
          yPercent: 118,
          autoAlpha: 0,
          duration: 0.68,
          stagger: 0.052,
          ease: "power4.out",
        },
        "<0.12",
      );

      tlLeft.from(
        "[data-hero-line]",
        {
          y: 22,
          autoAlpha: 0,
          duration: 0.48,
          stagger: 0.08,
        },
        "-=0.35",
      );

      statsConfig.forEach((s, i) => {
        const el = statValueRefs.current[i];
        if (!el) return;
        const obj = { v: 0 };
        tlLeft.to(
          obj,
          {
            v: s.target,
            duration: 1.25,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: () => {
              el.textContent = `${obj.v.toFixed(1)}${s.suffix}`;
            },
          },
          i === 0 ? ">0.05" : "<0.12",
        );
      });

      const mesh = rootRef.current?.querySelectorAll("[data-hero-mesh]");
      if (mesh?.length) {
        gsap.to(mesh, {
          x: (i) => (i % 2 === 0 ? 22 : -18),
          y: (i) => (i % 2 === 0 ? -14 : 20),
          duration: 6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.4,
        });
      }

    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];

    root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const pull = Math.min(1, 48 / Math.max(dist, 24));
        xTo(dx * 0.22 * pull);
        yTo(dy * 0.22 * pull);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        gsap.set(el, { x: 0, y: 0 });
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative overflow-hidden bg-white pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          data-hero-mesh
          className="absolute -left-1/4 top-0 h-[min(70vh,520px)] w-[min(90vw,640px)] rounded-full bg-gradient-to-br from-blue-400/25 via-sky-200/20 to-transparent blur-3xl"
        />
        <div
          data-hero-mesh
          className="absolute -right-1/4 bottom-0 h-[min(60vh,440px)] w-[min(85vw,560px)] rounded-full bg-gradient-to-tl from-indigo-400/20 via-blue-100/30 to-transparent blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.12),transparent_55%)]" />
      </div>

      <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-8">
        <div className="relative z-[1]">
          <p
            data-hero-overline
            className="mb-3 text-sm font-bold uppercase tracking-wide text-blue-500"
          >
            Best Storage
          </p>
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[2.75rem] lg:leading-[1.15]">
            {TITLE_PARTS.map((part, i) => (
              <span
                key={i}
                className="mb-1 mr-[0.3em] inline-block overflow-hidden pb-0.5 align-bottom last:mr-0"
              >
                <span
                  data-hero-word
                  className={
                    part.highlight
                      ? "inline-block text-blue-500"
                      : "inline-block"
                  }
                >
                  {part.text}
                </span>
              </span>
            ))}
          </h1>
          <p
            data-hero-line
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg"
          >
            We provide storage services to make it easier for you to store your
            digital assets.
          </p>
          <div
            data-hero-line
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <span className="inline-block will-change-transform">
              <Link
                data-magnetic
                href="/product"
                className="inline-flex rounded-full bg-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-blue-600"
              >
                Get Started
              </Link>
            </span>
          </div>

          <div
            data-hero-line
            className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-100 pt-8 sm:gap-8"
          >
            {statsConfig.map((s, i) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-blue-500 sm:text-2xl tabular-nums">
                  <span
                    ref={(el) => {
                      statValueRefs.current[i] = el;
                    }}
                  >
                    0.0{s.suffix}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <HeroRightSlides reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
