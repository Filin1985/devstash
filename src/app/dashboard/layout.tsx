import { FolderPlus, Plus, Search } from "lucide-react";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SidebarContent } from "@/components/dashboard/sidebar-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <DashboardShell sidebar={<SidebarContent />} header={
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-3 px-4 py-3 sm:h-18 sm:flex-nowrap sm:px-6 sm:py-0">
        <div className="relative w-full max-w-lg">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Search items..."
            aria-label="Search items"
            readOnly
            className="h-11 border-transparent bg-muted/40 pl-10 dark:bg-muted/40"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:shrink-0 sm:flex-nowrap">
          <Button type="button" variant="outline" className="h-11 px-4">
            <FolderPlus className="size-5" aria-hidden="true" />
            New Collection
          </Button>
          <Button type="button" className="h-11 px-4">
            <Plus className="size-5" aria-hidden="true" />
            New Item
          </Button>
        </div>
      </div>
    }>
      {children}
    </DashboardShell>
  );
}
