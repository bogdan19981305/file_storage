import type { Metadata } from "next";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SettingsContent } from "@/components/dashboard/settings-content";

export const metadata: Metadata = {
  title: "Settings — KeepTrol",
  description: "Manage your KeepTrol account, notifications, and security.",
};

export default function DashboardSettingsPage() {
  return (
    <>
      <DashboardHeader
        title="Settings"
        description="Profile, notifications, storage defaults, and security — UI only until you connect your API."
      />
      <SettingsContent />
    </>
  );
}
