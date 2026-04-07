const brands = ["DANA", "Jago", "Paytren", "Kredivo", "BANK BRI"];

export function TrustedBy() {
  return (
    <section className="bg-slate-50 py-14 sm:py-20">
      <div className="container mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          We are trusted by many{" "}
          <span className="text-blue-500">+35K</span> Industries
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60 grayscale sm:gap-x-14">
          {brands.map((name) => (
            <span
              key={name}
              className="text-lg font-bold tracking-tight text-slate-600 sm:text-xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
