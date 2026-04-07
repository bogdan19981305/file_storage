"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function CtaBanner() {
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = bgRef.current;
    if (!el) return;

    if (reducedMotion) {
      return;
    }

    const blobs = el.querySelectorAll("[data-par]");
    const ctx = gsap.context(() => {
      gsap.to(blobs, {
        y: (i) => (i + 1) * -5,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        overwrite: "auto",
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-blue-500 py-16 sm:py-20"
    >
      <div ref={bgRef} className="pointer-events-none absolute inset-0">
        <div
          data-par
          className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-600/40 blur-3xl"
        />
        <div
          data-par
          className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-blue-700/35 blur-3xl"
        />
      </div>
      <div className="container relative mx-auto max-w-4xl px-4 text-center">
        <p className="text-sm font-semibold text-white/90">
          - Let&apos;s Join -
        </p>
        <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
          Let&apos;s Use Our Services And Simplify Your Digital File Storage
        </h2>
        <Link
          href="/contact"
          className="mt-10 inline-flex rounded-full border-2 border-white px-10 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
