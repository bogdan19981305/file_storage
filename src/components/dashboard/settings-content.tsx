"use client";

import Link from "next/link";
import { useId, useState } from "react";

function SettingsToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-medium text-slate-900">
          {label}
        </label>
        {description ? (
          <p id={`${id}-desc`} className="mt-0.5 text-sm text-slate-500">
            {description}
          </p>
        ) : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-desc` : undefined}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
          checked ? "bg-blue-500" : "bg-slate-200"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-6 w-6 translate-x-0.5 translate-y-0.5 rounded-full bg-white shadow transition ${
            checked ? "translate-x-5.5" : ""
          }`}
        />
      </button>
    </div>
  );
}

function SettingsSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  const headingId = `settings-section-${id}`;
  return (
    <section
      className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
      aria-labelledby={headingId}
    >
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h2 id={headingId} className="text-base font-semibold text-slate-900">
          {title}
        </h2>
        {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
      </div>
      <div className="divide-y divide-slate-100">{children}</div>
    </section>
  );
}

export function SettingsContent() {
  const [emailWeekly, setEmailWeekly] = useState(true);
  const [shareNotify, setShareNotify] = useState(true);
  const [storageAlerts, setStorageAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [publicProfile, setPublicProfile] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl space-y-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-500 hover:text-blue-600"
        >
          ← Back to files
        </Link>

        {/* Profile */}
        <SettingsSection
          id="profile"
          title="Profile"
          description="How you appear across KeepTrol and in shared links."
        >
          <div className="space-y-4 py-4 first:pt-0">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 text-xl font-bold text-white shadow-lg shadow-blue-500/25">
                YU
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Change photo
                </button>
                <button
                  type="button"
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-500 transition hover:text-slate-700"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="settings-display-name" className="block text-sm font-medium text-slate-700">
                  Display name
                </label>
                <input
                  id="settings-display-name"
                  type="text"
                  defaultValue="You"
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label htmlFor="settings-email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="settings-email"
                  type="email"
                  defaultValue="user@example.com"
                  readOnly
                  className="mt-1.5 h-11 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 text-slate-600"
                />
              </div>
            </div>
            <SettingsToggle
              label="Public profile"
              description="Allow others to see your name on shared folders."
              checked={publicProfile}
              onChange={setPublicProfile}
            />
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection
          id="notifications"
          title="Notifications"
          description="Choose what we email you about."
        >
          <SettingsToggle
            label="Weekly digest"
            description="Summary of activity and storage usage every Monday."
            checked={emailWeekly}
            onChange={setEmailWeekly}
          />
          <SettingsToggle
            label="Share & access"
            description="When someone opens or requests access to your files."
            checked={shareNotify}
            onChange={setShareNotify}
          />
          <SettingsToggle
            label="Storage warnings"
            description="Alert when you are close to your storage limit."
            checked={storageAlerts}
            onChange={setStorageAlerts}
          />
        </SettingsSection>

        {/* Storage & uploads */}
        <SettingsSection
          id="storage"
          title="Storage & uploads"
          description="Defaults for new files in your workspace."
        >
          <div className="space-y-4 py-4 first:pt-0">
            <div>
              <label htmlFor="settings-upload-folder" className="block text-sm font-medium text-slate-700">
                Default folder for uploads
              </label>
              <select
                id="settings-upload-folder"
                defaultValue="root"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:max-w-md"
              >
                <option value="root">My files (root)</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
              </select>
            </div>
            <div>
              <label htmlFor="settings-link-expiry" className="block text-sm font-medium text-slate-700">
                Default link expiry
              </label>
              <select
                id="settings-link-expiry"
                defaultValue="7d"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:max-w-md"
              >
                <option value="never">Never</option>
                <option value="1d">1 day</option>
                <option value="7d">7 days</option>
                <option value="30d">30 days</option>
              </select>
              <p className="mt-1.5 text-xs text-slate-500">Applies to new share links you create.</p>
            </div>
          </div>
        </SettingsSection>

        {/* Security */}
        <SettingsSection
          id="security"
          title="Security"
          description="Protect your account and data."
        >
          <div className="space-y-4 py-4 first:pt-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Password</p>
                <p className="text-sm text-slate-500">Last changed 3 months ago</p>
              </div>
              <Link
                href="/login"
                className="inline-flex shrink-0 justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Change password
              </Link>
            </div>
            <SettingsToggle
              label="Two-factor authentication"
              description="Require a code from your authenticator app when signing in."
              checked={twoFactor}
              onChange={setTwoFactor}
            />
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">Sessions</p>
                <p className="text-sm text-slate-500">Sign out everywhere except this device</p>
              </div>
              <button
                type="button"
                className="inline-flex shrink-0 justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Sign out other sessions
              </button>
            </div>
          </div>
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection id="appearance" title="Appearance" description="Customize how KeepTrol looks.">
          <div className="py-4 first:pt-0">
            <fieldset>
              <legend className="text-sm font-medium text-slate-700">Theme</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    { id: "light" as const, label: "Light" },
                    { id: "dark" as const, label: "Dark" },
                    { id: "system" as const, label: "System" },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer flex-col rounded-xl border-2 px-4 py-3 text-center text-sm font-medium transition ${
                      theme === opt.id
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="theme"
                      value={opt.id}
                      checked={theme === opt.id}
                      onChange={() => setTheme(opt.id)}
                      className="sr-only"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">Dark and system themes are preview-only for now.</p>
            </fieldset>
          </div>
        </SettingsSection>

        {/* Danger */}
        <section className="rounded-2xl border border-red-200/80 bg-red-50/40 p-6 sm:p-8">
          <h2 className="text-base font-semibold text-red-900">Danger zone</h2>
          <p className="mt-1 text-sm text-red-800/80">
            Deleting your account removes all files and shared links. This cannot be undone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            >
              Export my data
            </button>
            <button
              type="button"
              className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
            >
              Delete account
            </button>
          </div>
        </section>

        <p className="pb-4 text-center text-xs text-slate-400">
          Preferences are stored locally in this demo — connect your API to persist them.
        </p>
      </div>
    </div>
  );
}
