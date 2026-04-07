import Link from "next/link";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-1/4 top-0 h-[min(70vh,520px)] w-[min(90vw,640px)] rounded-full bg-gradient-to-br from-blue-400/25 via-sky-200/20 to-transparent blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-[min(60vh,440px)] w-[min(85vw,560px)] rounded-full bg-gradient-to-tl from-indigo-400/20 via-blue-100/30 to-transparent blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.12),transparent_55%)]" />
      </div>

      <div className="mb-8 text-center">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-blue-500 transition hover:text-blue-600"
        >
          KeepTrol
        </Link>
      </div>

      <div className="w-full max-w-[420px] rounded-2xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-200/50 backdrop-blur-sm sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>
        {children}
      </div>

      {footer ? (
        <div className="mt-8 text-center text-sm text-slate-600">{footer}</div>
      ) : null}
    </div>
  );
}
