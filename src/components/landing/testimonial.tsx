"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const slides = [
  {
    quote:
      "This platform has become my favorite, because the existing features make it easier for me to store all files easily and have very good service",
    name: "Alexander Michael",
    role: "Freelancer",
  },
  {
    quote:
      "KeepTrol made collaboration simple — shared folders and clear activity history save us hours every week.",
    name: "Sarah Chen",
    role: "Product Lead",
  },
  {
    quote:
      "Reliable uploads, transparent storage stats, and a UI that actually stays out of the way.",
    name: "Marcus Webb",
    role: "Designer",
  },
];

export function Testimonial() {
  const [index, setIndex] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [],
  );

  useLayoutEffect(() => {
    const el = quoteRef.current;
    if (!el) return;

    if (reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    }, el);
    return () => ctx.revert();
  }, [index, reducedMotion]);

  const s = slides[index];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold text-blue-500">- Testimonial -</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          We Have Various Positive Response
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-500">
          The following are various responses from those who have worked with us
          regarding the services provided
        </p>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 text-blue-500 transition hover:bg-blue-50 sm:flex"
            aria-label="Previous"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 text-blue-500 transition hover:bg-blue-50 sm:flex"
            aria-label="Next"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div ref={quoteRef} className="px-4 sm:px-14">
            <div className="flex justify-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <blockquote className="mt-6 text-lg italic leading-relaxed text-slate-700 sm:text-xl">
              “{s.quote}”
            </blockquote>
            <div className="mt-8">
              <p className="font-bold text-slate-900">{s.name}</p>
              <p className="text-sm text-slate-500">{s.role}</p>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 text-blue-500"
              aria-label="Previous"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 text-blue-500"
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
