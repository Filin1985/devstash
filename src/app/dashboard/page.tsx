import type { Metadata } from "next";

import { DashboardStats, RecentCollections } from "@/components/dashboard/dashboard-overview";

import { PinnedItems } from "@/components/dashboard/pinned-items";
import { RecentItems } from "@/components/dashboard/recent-items";

export const metadata: Metadata = {
  title: "Dashboard | DevStash",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Your developer knowledge hub</p>
      </div>
      <DashboardStats />
      <RecentCollections />
      <PinnedItems />
      <RecentItems />
    </div>
  );
}
