import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardGroupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (process.env.NODE_ENV === "development") {
    console.log("[dashboard layout] auth.getUser()", {
      id: user?.id ?? null,
      email: user?.email ?? null,
      user_metadata: user?.user_metadata ?? null,
    });
  }

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 antialiased">
      <div className="lg:flex">
        <DashboardSidebar user={user} />
        <div className="min-h-dvh flex-1 lg:pl-64">{children}</div>
      </div>
    </div>
  );
}
