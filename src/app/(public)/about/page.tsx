import Link from "next/link";
import { PublicMarketingShell } from "@/components/landing/public-marketing-shell";

export const metadata = {
  title: "About — KeepTrol",
  description: "Who we are and why we built simple file storage.",
};

export default function AboutPage() {
  return (
    <PublicMarketingShell>
      <div className="container mx-auto max-w-3xl px-4 py-16 sm:py-24">
        <p className="text-sm font-semibold text-blue-500">About</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Storage that stays out of your way
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          KeepTrol is built for people who need a clear place for digital files:
          upload, list, and delete without digging through complex dashboards. We
          focus on reliability, sensible defaults, and an interface you can
          actually use every day.
        </p>

        <section className="mt-14 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">What we care about</h2>
          <ul className="space-y-4 text-slate-600">
            <li className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                1
              </span>
              <span>
                <strong className="font-semibold text-slate-800">Privacy by design.</strong>{" "}
                Your files live in your workspace; access is tied to your account.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                2
              </span>
              <span>
                <strong className="font-semibold text-slate-800">Honest limits.</strong>{" "}
                You always see how much space you use so there are no surprises.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                3
              </span>
              <span>
                <strong className="font-semibold text-slate-800">Small team, big focus.</strong>{" "}
                We improve the product step by step instead of shipping noise.
              </span>
            </li>
          </ul>
        </section>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50/80 p-8">
          <p className="text-sm text-slate-600">
            Want to see the product in action?
          </p>
          <Link
            href="/register"
            className="mt-4 inline-flex rounded-full bg-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-600"
          >
            Create an account
          </Link>
        </div>
      </div>
    </PublicMarketingShell>
  );
}
