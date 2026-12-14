import Link from "next/link";
import { FolderPlus, Layers, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:grid-rows-[4.5rem_1fr]">
      <Link
        href="/dashboard"
        className="flex h-18 items-center gap-3 border-b bg-sidebar px-6 text-2xl font-semibold tracking-tight lg:border-r"
        aria-label="DevStash dashboard"
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
          <Layers className="size-6" aria-hidden="true" />
        </span>
        DevStash
      </Link>

      <header className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:h-18 sm:flex-nowrap sm:px-6 sm:py-0">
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
        <div className="flex shrink-0 items-center gap-3">
          <Button type="button" variant="outline" className="h-11 px-4">
            <FolderPlus className="size-5" aria-hidden="true" />
            New Collection
          </Button>
          <Button type="button" className="h-11 px-4">
            <Plus className="size-5" aria-hidden="true" />
            New Item
          </Button>
        </div>
      </header>

      <aside className="hidden border-r bg-sidebar p-6 lg:block" aria-label="Sidebar">
        <h2 className="text-lg font-semibold">Sidebar</h2>
      </aside>

      <main className="min-w-0 p-6 sm:p-8">{children}</main>
    </div>
  );
}
