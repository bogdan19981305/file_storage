import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/product", label: "Product" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-10">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row">
        <p className="text-sm font-semibold text-blue-500">KeepTrol</p>
        <nav
          className="flex flex-wrap justify-center gap-6 text-sm text-slate-600"
          aria-label="Footer"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition hover:text-blue-500"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} KeepTrol. All rights reserved.
      </p>
    </footer>
  );
}
