import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function PublicMarketingShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-12rem)] bg-white">{children}</main>
      <Footer />
    </>
  );
}
