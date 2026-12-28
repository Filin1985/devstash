"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Layers, PanelLeft, X } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface DashboardShellProps {
  children: React.ReactNode;
  header: React.ReactNode;
  sidebar: React.ReactNode;
}

function Brand() {
  return (
    <Link href="/dashboard" className="flex h-18 shrink-0 items-center gap-3 px-5 text-2xl font-semibold tracking-tight group-data-[collapsed=true]/sidebar:px-4" aria-label="DevStash dashboard">
      <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <Layers className="size-6" aria-hidden="true" />
      </span>
      <span className="group-data-[collapsed=true]/sidebar:hidden">DevStash</span>
    </Link>
  );
}

export function DashboardShell({ children, header, sidebar }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setDrawerOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="min-h-svh lg:flex">
      <aside id="desktop-sidebar" aria-label="Sidebar" data-collapsed={!sidebarOpen} className={cn("group/sidebar sticky top-0 hidden h-svh shrink-0 flex-col border-r bg-muted/40 text-sidebar-foreground lg:flex", sidebarOpen ? "w-68" : "w-18")}>
        <div className="shrink-0 border-b"><Brand /></div>
        {sidebar}
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between border-b bg-muted/40 pr-4 lg:hidden">
          <Brand />
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" aria-label="Open sidebar">
                <PanelLeft className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" showCloseButton={false} aria-describedby={undefined} className="max-w-[calc(100vw-2rem)] gap-0 bg-muted/40 p-0 text-sidebar-foreground data-[side=left]:h-dvh data-[side=left]:w-80 motion-reduce:animate-none motion-reduce:transition-none" onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a")) setDrawerOpen(false);
            }}>
              <SheetTitle className="sr-only">DevStash navigation</SheetTitle>
              <div className="flex shrink-0 items-center justify-between border-b pr-3">
                <Brand />
                <SheetClose asChild>
                  <Button variant="ghost" size="icon-lg" aria-label="Close sidebar">
                    <X className="size-5" aria-hidden="true" />
                  </Button>
                </SheetClose>
              </div>
              {sidebar}
            </SheetContent>
          </Sheet>
        </div>
        <header className="flex min-w-0 items-center border-b">
          <div className="hidden h-18 shrink-0 items-center border-r px-4 lg:flex">
            <Button variant="ghost" size="icon-lg" aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"} aria-expanded={sidebarOpen} aria-controls="desktop-sidebar" onClick={() => setSidebarOpen((open) => !open)}>
              <PanelLeft className="size-5" aria-hidden="true" />
            </Button>
          </div>
          {header}
        </header>
        <main className="min-w-0 p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
