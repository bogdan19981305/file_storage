import Link from "next/link";
import { ContactForm } from "@/components/landing/contact-form";
import { PublicMarketingShell } from "@/components/landing/public-marketing-shell";

export const metadata = {
  title: "Contact — KeepTrol",
  description: "Get in touch with the KeepTrol team.",
};

export default function ContactPage() {
  return (
    <PublicMarketingShell>
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-blue-500">Contact</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let&apos;s talk
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Questions about the product, security, or your account? Send us a
              message — we read everything and reply when we can.
            </p>

            <div className="mt-10 space-y-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </p>
                <a
                  href="mailto:hello@keeptrol.com"
                  className="mt-1 inline-block text-base font-medium text-blue-600 hover:text-blue-700"
                >
                  hello@keeptrol.com
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Typical response
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Within a few business days, depending on volume.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Before you write
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  For login or password issues, try resetting your password from
                  the sign-in page first.
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="mt-8 inline-flex text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              ← Back to home
            </Link>
          </div>

          <ContactForm />
        </div>
      </div>
    </PublicMarketingShell>
  );
}
