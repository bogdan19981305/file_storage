"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import gsap from "gsap";

type FileVariant = {
  name: string;
  sublabel: string;
  bg: string;
  iconClass: string;
  Icon: (props: { className?: string }) => ReactElement;
};

function IconPdf({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 2v6h6M8 13h8M8 17h6M8 9h2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconImage({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 14l2.5-3 2.5 3 3-4 3 5H6l2-2z"
        fill="currentColor"
        opacity="0.35"
      />
      <circle cx="9" cy="9" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconVideo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 9.5v5l4-2.5-4-2.5z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

function IconSheet({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 8h8M8 12h8M8 16h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 15v4M14 17h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconDoc({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 2v6h6M8 13h8M8 17h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const FILE_VARIANTS: FileVariant[] = [
  {
    name: "Curriculum-Vitae.pdf",
    sublabel: "Preview",
    bg: "bg-rose-50",
    iconClass: "text-rose-500",
    Icon: IconPdf,
  },
  {
    name: "Summer-Photo.jpg",
    sublabel: "Image",
    bg: "bg-sky-50",
    iconClass: "text-sky-600",
    Icon: IconImage,
  },
  {
    name: "Promo-Clip.mp4",
    sublabel: "Video",
    bg: "bg-violet-50",
    iconClass: "text-violet-600",
    Icon: IconVideo,
  },
  {
    name: "Budget-2024.xlsx",
    sublabel: "Spreadsheet",
    bg: "bg-emerald-50",
    iconClass: "text-emerald-600",
    Icon: IconSheet,
  },
  {
    name: "Meeting-Notes.docx",
    sublabel: "Document",
    bg: "bg-amber-50",
    iconClass: "text-amber-600",
    Icon: IconDoc,
  },
];

type HeroFileMorphProps = {
  reducedMotion: boolean;
  /** Когда панель с мокапом скрыта — останавливает смену файлов */
  paused?: boolean;
};

export function HeroFileMorph({
  reducedMotion,
  paused = false,
}: HeroFileMorphProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const skipEnterRef = useRef(true);
  const [index, setIndex] = useState(0);

  const file = FILE_VARIANTS[index];
  const Icon = file.Icon;

  useEffect(() => {
    if (reducedMotion || paused) return;

    const tick = () => {
      const el = innerRef.current;
      if (!el) {
        setIndex((i) => (i + 1) % FILE_VARIANTS.length);
        return;
      }
      gsap.to(el, {
        autoAlpha: 0,
        y: -8,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () =>
          setIndex((i) => (i + 1) % FILE_VARIANTS.length),
      });
    };

    const intervalId = window.setInterval(tick, 2600);

    return () => window.clearInterval(intervalId);
  }, [reducedMotion, paused]);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const el = innerRef.current;
    if (!el) return;

    if (skipEnterRef.current) {
      skipEnterRef.current = false;
      return;
    }

    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 12, scale: 0.96 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.38,
        ease: "power2.out",
        overwrite: "auto",
      },
    );
  }, [index, reducedMotion, paused]);

  return (
    <div
      ref={innerRef}
      className="flex items-center gap-3"
      aria-live="polite"
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${file.bg}`}
      >
        <Icon className={`h-7 w-7 ${file.iconClass}`} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800">
          {file.name}
        </p>
        <p className="text-xs text-slate-400">{file.sublabel}</p>
      </div>
    </div>
  );
}
