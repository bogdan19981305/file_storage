import Link from "next/link";
import { PublicMarketingShell } from "@/components/landing/public-marketing-shell";

export const metadata = {
  title: "Product — KeepTrol",
  description: "Features and how KeepTrol file storage works.",
};

const features = [
  {
    title: "Drag and drop uploads",
    body: "Add files from your computer in one gesture. Progress and errors stay visible so you are never guessing.",
  },
  {
    title: "Per-account storage",
    body: "Each user has a dedicated quota. The dashboard shows used versus available space at a glance.",
  },
  {
    title: "Secure object storage",
    body: "Files are stored in a private bucket; paths are scoped to your user id so others cannot reach your objects.",
  },
  {
    title: "Simple file list",
    body: "Name, size, and date — everything you need to find what you uploaded without extra clutter.",
  },
] as const;

export default function ProductPage() {
  return (
    <PublicMarketingShell>
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-blue-500">Product</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to keep files online
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            KeepTrol connects sign-in, a database of your files, and cloud
            storage so uploads feel like a single product — not three tools
            glued together.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {features.map((f) => (
            <article
              key={f.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/40"
            >
              <h2 className="text-lg font-bold text-slate-900">{f.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {f.body}
              </p>
            </article>
          ))}
        </div>

        <section className="mt-20 rounded-3xl bg-linear-to-br from-blue-500 to-indigo-600 px-8 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to try it?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
            Sign in to open your dashboard, or register if you are new.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-blue-600 shadow-lg transition hover:bg-slate-50"
            >
              Get started
            </Link>
            <Link
              href="/login"
              className="inline-flex rounded-full border-2 border-white/80 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Sign in
            </Link>
          </div>
        </section>
      </div>
    </PublicMarketingShell>
  );
}
