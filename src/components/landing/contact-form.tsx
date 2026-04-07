"use client";

import { useId, useState } from "react";

export function ContactForm() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`KeepTrol contact from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:hello@keeptrol.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Write to us</h2>
      <p className="mt-1 text-sm text-slate-500">
        Submitting opens your mail app with a draft — you can edit before
        sending.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor={nameId}
            className="block text-sm font-medium text-slate-700"
          >
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-medium text-slate-700"
          >
            Email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label
            htmlFor={messageId}
            className="block text-sm font-medium text-slate-700"
          >
            Message
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={5}
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            placeholder="How can we help?"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-blue-500 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-600 sm:w-auto sm:px-10"
        >
          Open in email app
        </button>
        {sent ? (
          <p className="text-sm text-emerald-600" role="status">
            If your mail client did not open, use hello@keeptrol.com manually.
          </p>
        ) : null}
      </form>
    </div>
  );
}
