"use client";

import Link from "next/link";
import { ScrollReveal } from "./scroll-reveal";

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-slate-600">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs text-white">
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

function LearnMore() {
  return (
    <Link
      href="/product"
      className="mt-8 inline-flex rounded-full border-2 border-blue-500 px-7 py-2.5 text-sm font-semibold text-blue-500 transition hover:bg-blue-50"
    >
      Learn More
    </Link>
  );
}

function CapacityVisual() {
  const c = 2 * Math.PI * 52;
  const pct = 0.3;
  const dash = `${c * pct} ${c}`;

  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-slate-100" />
      <div className="rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60">
        <p className="text-center text-sm font-semibold text-slate-800">
          Capacity
        </p>
        <div className="relative mx-auto mt-6 flex h-48 w-48 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              className="stroke-slate-100"
              strokeWidth="12"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              className="stroke-blue-500"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={dash}
            />
          </svg>
          <div className="absolute text-center">
            <p className="text-3xl font-bold text-slate-900">30%</p>
            <p className="text-xs text-slate-500">30/100 GB Used</p>
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-6 text-xs text-slate-500">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Using Now
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-slate-200" />
            Free Now
          </span>
        </div>
      </div>
    </div>
  );
}

function ActivityVisual() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute inset-0 -z-10 -translate-x-3 translate-y-6 rounded-[2rem] bg-slate-100" />
      <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">The Activity</p>
          <button type="button" className="text-xs font-medium text-blue-500">
            See All
          </button>
        </div>
        <div className="mt-6 space-y-6">
          <div>
            <p className="text-xs font-semibold text-slate-400">Today</p>
            <div className="mt-3 space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" />
                  <div className="flex-1 space-y-2">
                    <div className="h-2 rounded bg-slate-100" />
                    <div className="h-2 w-2/3 rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400">Yesterday</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" />
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareFolderVisual() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute inset-0 -z-10 translate-x-5 translate-y-5 rounded-[2rem] bg-slate-100" />
      <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/60">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-white">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-slate-800">File Shot Dribbble</p>
              <p className="text-xs text-slate-400">2.354 Files</p>
            </div>
          </div>
          <button type="button" className="text-slate-400" aria-label="Menu">
            ···
          </button>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs text-slate-500">
            <span>Storage</span>
            <span>24/30GB</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-4/5 rounded-full bg-blue-500" />
          </div>
        </div>
        <div className="mt-5">
          <p className="text-xs font-medium text-slate-500">47 Joined Folder</p>
          <div className="mt-2 flex -space-x-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-slate-200 to-slate-300 text-[10px] font-medium text-slate-600"
              >
                {i + 1}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeatureBlocks() {
  return (
    <div className="pb-8">
      <ScrollReveal className="container mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 lg:gap-16">
        <CapacityVisual />
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Easily Find Out The Overall Storage Statistics
          </h3>
          <p className="mt-4 leading-relaxed text-slate-500">
            Monitor usage at a glance with clear capacity visuals and
            breakdowns so you always know how much space you are using.
          </p>
          <ul className="mt-6 space-y-3">
            <CheckItem>Determines important scale of the file</CheckItem>
            <CheckItem>Find out the current storage usage</CheckItem>
          </ul>
          <LearnMore />
        </div>
      </ScrollReveal>

      <ScrollReveal className="container mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Activity On The Every File And Folder You Have
          </h3>
          <p className="mt-4 leading-relaxed text-slate-500">
            Easily find out every activity every added, minus even edit on files
            and folders
          </p>
          <ul className="mt-6 space-y-3">
            <CheckItem>Find out who is abusing your the assets</CheckItem>
            <CheckItem>Remind when each of your activities</CheckItem>
          </ul>
          <LearnMore />
        </div>
        <div className="order-1 lg:order-2">
          <ActivityVisual />
        </div>
      </ScrollReveal>

      <ScrollReveal className="container mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <ShareFolderVisual />
        </div>
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Give Another Account Access To Files And Folders
          </h3>
          <p className="mt-4 leading-relaxed text-slate-500">
            You can share your folders or files by the adding them or in the
            form of a link
          </p>
          <ul className="mt-6 space-y-3">
            <CheckItem>Share files or folders without downloading</CheckItem>
            <CheckItem>Other accounts can edit files or folders</CheckItem>
          </ul>
          <LearnMore />
        </div>
      </ScrollReveal>
    </div>
  );
}
