"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HeroFileMorph } from "@/components/landing/hero-file-morph";

const BAR_HEIGHTS = [40, 65, 45, 80, 55, 90, 70] as const;
const STORAGE_USED = 18;
const STORAGE_TOTAL = 30;
const STORAGE_PCT = (STORAGE_USED / STORAGE_TOTAL) * 100;

const SLIDE_LABELS = ["Dashboard", "Team", "Secure"] as const;

type SlideIndex = 0 | 1 | 2;

function exitPreset(i: SlideIndex) {
  const base = { duration: 0.42, ease: "power2.in" as const };
  if (i === 0) return { ...base, x: -40, autoAlpha: 0 };
  if (i === 1) return { ...base, scale: 0.92, autoAlpha: 0, y: 8 };
  return { ...base, y: -36, rotationZ: -4, autoAlpha: 0 };
}

function enterPreset(i: SlideIndex) {
  if (i === 0) {
    return {
      from: { x: 44, autoAlpha: 0 },
      to: {
        x: 0,
        autoAlpha: 1,
        duration: 0.52,
        ease: "power3.out" as const,
      },
    };
  }
  if (i === 1) {
    return {
      from: { scale: 0.9, autoAlpha: 0, y: 20 },
      to: {
        scale: 1,
        autoAlpha: 1,
        y: 0,
        duration: 0.52,
        ease: "back.out(1.15)" as const,
      },
    };
  }
  return {
    from: { y: 40, autoAlpha: 0, rotationZ: 3 },
    to: {
      y: 0,
      autoAlpha: 1,
      rotationZ: 0,
      duration: 0.52,
      ease: "power3.out" as const,
    },
  };
}

function resetPanel(el: HTMLElement) {
  gsap.killTweensOf(el);
  gsap.set(el, {
    x: 0,
    y: 0,
    scale: 1,
    rotationZ: 0,
    autoAlpha: 0,
    pointerEvents: "none",
    zIndex: 0,
    visibility: "hidden",
  });
}

type HeroRightSlidesProps = {
  reducedMotion: boolean;
};

export function HeroRightSlides({ reducedMotion }: HeroRightSlidesProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const p0 = useRef<HTMLDivElement>(null);
  const p1 = useRef<HTMLDivElement>(null);
  const p2 = useRef<HTMLDivElement>(null);
  const storageUsedRef = useRef<HTMLSpanElement>(null);
  const slideRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const transitioning = useRef(false);

  const panels = [p0, p1, p2] as const;

  useLayoutEffect(() => {
    const mockRoot = p0.current;
    const bars = mockRoot?.querySelectorAll<HTMLElement>("[data-hero-bar]");
    const storageCard = mockRoot?.querySelector<HTMLElement>(
      "[data-hero-storage]",
    );
    const storageFill = mockRoot?.querySelector<HTMLElement>(
      "[data-hero-storage-fill]",
    );
    const notifyCard = mockRoot?.querySelector<HTMLElement>(
      "[data-hero-notify]",
    );
    const fileCard = mockRoot?.querySelector<HTMLElement>("[data-hero-file]");

    if (reducedMotion) {
      if (bars?.length) gsap.set(bars, { scaleY: 1 });
      if (storageCard) gsap.set(storageCard, { autoAlpha: 1 });
      if (notifyCard) gsap.set(notifyCard, { autoAlpha: 1, y: 0 });
      if (fileCard) gsap.set(fileCard, { autoAlpha: 1, y: 0 });
      if (storageUsedRef.current) {
        storageUsedRef.current.textContent = String(STORAGE_USED);
      }
      if (storageFill) gsap.set(storageFill, { width: `${STORAGE_PCT}%` });
      return;
    }

    if (bars?.length) gsap.set(bars, { scaleY: 0, transformOrigin: "50% 100%" });
    if (storageCard) gsap.set(storageCard, { autoAlpha: 0 });
    if (notifyCard) gsap.set(notifyCard, { autoAlpha: 0, y: 16 });
    if (fileCard) gsap.set(fileCard, { autoAlpha: 0, y: 16 });
    if (storageFill) gsap.set(storageFill, { width: "0%" });
    if (storageUsedRef.current) storageUsedRef.current.textContent = "0";

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (bars?.length) {
      tl.to(bars, {
        scaleY: 1,
        duration: 0.4,
        stagger: 0.11,
        ease: "power2.out",
      });
    }

    if (storageCard && storageFill && storageUsedRef.current) {
      const usedEl = storageUsedRef.current;
      const used = { n: 0 };
      tl.to(storageCard, { autoAlpha: 1, duration: 0.35 }, ">");
      tl.to(
        used,
        {
          n: STORAGE_USED,
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () => {
            usedEl.textContent = String(Math.round(used.n));
          },
        },
        "<0.05",
      );
      tl.to(
        storageFill,
        {
          width: `${STORAGE_PCT}%`,
          duration: 0.85,
          ease: "power2.out",
        },
        "<",
      );
    }

    if (notifyCard) {
      tl.to(notifyCard, {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      });
    }
    if (fileCard) {
      tl.to(fileCard, {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      });
    }

    return () => {
      tl.kill();
    };
  }, [reducedMotion]);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const el = wrapRef.current;
    if (!el) return;
    const t = gsap.to(el, {
      y: -6,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    return () => {
      t.kill();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const el1 = p1.current;
    const el2 = p2.current;
    const el0 = p0.current;
    if (!el1 || !el2 || !el0) return;

    gsap.set(el1, {
      autoAlpha: 0,
      pointerEvents: "none",
      zIndex: 0,
      visibility: "hidden",
    });
    gsap.set(el2, {
      autoAlpha: 0,
      pointerEvents: "none",
      zIndex: 0,
      visibility: "hidden",
    });
    gsap.set(el0, {
      autoAlpha: 1,
      pointerEvents: "auto",
      zIndex: 2,
      visibility: "visible",
    });

    const run = () => {
      if (transitioning.current) return;
      const from = slideRef.current as SlideIndex;
      const to = ((from + 1) % 3) as SlideIndex;
      const prevEl = panels[from].current;
      const nextEl = panels[to].current;
      if (!prevEl || !nextEl) return;

      transitioning.current = true;
      const ex = exitPreset(from);
      const en = enterPreset(to);

      gsap
        .timeline({
          onComplete: () => {
            gsap.set(nextEl, { zIndex: 2 });
            slideRef.current = to;
            setActiveSlide(to);
            transitioning.current = false;
          },
        })
        .to(prevEl, ex)
        .add(() => {
          resetPanel(prevEl);
          gsap.set(nextEl, {
            zIndex: 4,
            pointerEvents: "auto",
            visibility: "visible",
            ...en.from,
          });
        })
        .to(nextEl, en.to);
    };

    const id = window.setInterval(run, 5000);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div className="relative z-[1] mx-auto w-full max-w-lg lg:max-w-none">
      <div
        ref={wrapRef}
        data-hero-mock
        className="relative min-h-[520px] will-change-transform rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50/90 to-white p-4 shadow-xl shadow-blue-500/15 ring-1 ring-white/60 backdrop-blur-[2px] sm:min-h-[540px] sm:p-6"
      >
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-100/80 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-blue-100/60 blur-3xl" />

        {!reducedMotion ? (
          <div
            className="mb-4 flex justify-center gap-2"
            role="tablist"
            aria-label="Hero preview"
          >
            {SLIDE_LABELS.map((label, i) => (
              <span
                key={label}
                role="presentation"
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === i
                    ? "w-8 bg-blue-500"
                    : "w-1.5 bg-slate-200"
                }`}
                title={label}
              />
            ))}
          </div>
        ) : null}

        <div className="relative isolate min-h-[500px] overflow-hidden rounded-2xl sm:min-h-[520px]">
          <div
            ref={p0}
            className={
              reducedMotion
                ? "relative overflow-visible"
                : "absolute inset-0 overflow-visible"
            }
            aria-hidden={activeSlide !== 0}
          >
            <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-wider text-blue-500/90">
              Live dashboard
            </p>
            <div className="relative rounded-2xl bg-white p-4 shadow-lg">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  Activity
                </span>
                <span className="text-xs text-slate-400">This week</span>
              </div>
              <div className="flex h-28 items-end gap-2">
                {BAR_HEIGHTS.map((h, i) => (
                  <div
                    key={i}
                    data-hero-bar
                    className="flex-1 origin-bottom rounded-t bg-blue-500/90"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div
              data-hero-storage
              className="relative -mt-4 ml-4 mr-0 rounded-2xl bg-white p-4 shadow-lg sm:ml-8"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    File Shot Dribbble
                  </p>
                  <p className="text-xs text-slate-400">Shared folder</p>
                </div>
                <button
                  type="button"
                  className="text-slate-400"
                  aria-label="More"
                >
                  ···
                </button>
              </div>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-xs text-slate-500">
                  <span>Storage</span>
                  <span className="tabular-nums">
                    <span ref={storageUsedRef}>0</span>/{STORAGE_TOTAL} GB
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    data-hero-storage-fill
                    className="absolute left-0 top-0 h-full rounded-full bg-blue-500"
                    style={{ width: 0 }}
                  />
                </div>
              </div>
              <div className="mt-4 flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <span
                    key={i}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-slate-200 to-slate-300 text-[10px] font-medium text-slate-600"
                  >
                    {String.fromCharCode(64 + i)}
                  </span>
                ))}
              </div>
            </div>

            <div
              data-hero-notify
              className="relative -mt-6 ml-0 max-w-[220px] rounded-xl border border-blue-100 bg-white p-3 shadow-md"
            >
              <p className="text-xs font-semibold text-blue-500">New Member</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                Vincentius Raditya
              </p>
              <p className="text-xs text-slate-500">Joined your folder</p>
            </div>

            <div
              data-hero-file
              className="relative mt-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg"
            >
              <HeroFileMorph
                reducedMotion={reducedMotion}
                paused={activeSlide !== 0}
              />
            </div>
          </div>

          <div
            ref={p1}
            className={
              reducedMotion
                ? "hidden"
                : "absolute inset-0 flex flex-col gap-3 overflow-y-auto px-1 pb-1"
            }
            aria-hidden={activeSlide !== 1}
          >
            <p className="shrink-0 text-center text-[11px] font-semibold uppercase tracking-wider text-indigo-500/90">
              Collaboration
            </p>
            <div className="rounded-2xl bg-white p-4 shadow-lg">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-blue-500">Live</p>
                  <p className="mt-0.5 text-base font-bold text-slate-800">
                    Team workspace
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Design · 2 folders
                  </p>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-full bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
                >
                  Invite
                </button>
              </div>
              <div className="mt-4 flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-slate-200 to-slate-300 text-[10px] font-semibold text-slate-600"
                  >
                    {i}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                  Editing
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  3 online
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                  2 comments
                </span>
              </div>
            </div>
            <div className="space-y-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-md">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Thread
              </p>
              <div className="flex gap-2 rounded-xl bg-slate-50 p-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-200 text-xs font-bold text-indigo-800">
                  M
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-800">
                    Maria — can you review the deck?
                  </p>
                  <p className="text-[10px] text-slate-400">2 min ago</p>
                </div>
              </div>
              <div className="flex gap-2 rounded-xl bg-white p-2 ring-1 ring-slate-100">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-200 text-xs font-bold text-emerald-800">
                  K
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-800">
                    On it — uploading v3 now.
                  </p>
                  <p className="text-[10px] text-slate-400">just now</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[10px] font-semibold text-slate-400">
                  Today
                </p>
                <p className="mt-1 text-lg font-bold text-slate-800">14</p>
                <p className="text-[10px] text-slate-500">files shared</p>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[10px] font-semibold text-slate-400">
                  Sync
                </p>
                <p className="mt-1 text-lg font-bold text-emerald-600">OK</p>
                <p className="text-[10px] text-slate-500">12 files</p>
              </div>
            </div>
          </div>

          <div
            ref={p2}
            className={
              reducedMotion
                ? "hidden"
                : "absolute inset-0 flex flex-col gap-3 overflow-y-auto px-1 pb-1"
            }
            aria-hidden={activeSlide !== 2}
          >
            <p className="shrink-0 text-center text-[11px] font-semibold uppercase tracking-wider text-emerald-600/90">
              Protection
            </p>
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-lg">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30">
                <svg
                  className="h-12 w-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <path d="M12 3l8 4v5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z" />
                  <path
                    d="M9 12l2 2 4-4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-emerald-600">
                  SOC 2 ready
                </p>
                <p className="mt-1 text-sm font-bold text-slate-800">
                  Zero-trust layer
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-500">
                  Keys never leave your region. End-to-end for shared links.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Lock", sub: "files" },
                { label: "Vault", sub: "2FA" },
                { label: "Scan", sub: "clean" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl bg-white p-2 text-center shadow-sm ring-1 ring-slate-100"
                >
                  <p className="text-[10px] font-semibold text-slate-400">
                    {c.label}
                  </p>
                  <p className="mt-1 text-xs font-bold text-slate-800">
                    {c.sub}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-100">
              {[
                "AES-256 at rest",
                "Two-factor auth",
                "Version history 30d",
                "Auto backups",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 border-b border-slate-50 py-2.5 text-sm text-slate-700 last:border-0"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-600"
                    aria-hidden
                  >
                    ✓
                  </span>
                  {t}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white">
              <div>
                <p className="text-[10px] font-semibold text-slate-400">
                  Compliance
                </p>
                <p className="text-sm font-bold">GDPR · ISO 27001</p>
              </div>
              <span className="rounded-full bg-blue-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
                Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
