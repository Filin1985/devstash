import Link from "next/link";
import {
  ChevronDown, Code, File, FolderOpen, Image, Link as LinkIcon, Sparkles,
  Star, StickyNote, Terminal, type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { mockCollections, mockItemTypeCounts, mockItemTypes, mockUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeIcons: Record<string, LucideIcon> = {
  Code, Sparkles, Terminal, StickyNote, File, Image, Link: LinkIcon,
};

const typeColors: Record<string, string> = {
  snippet: "text-[#3b82f6]", prompt: "text-[#8b5cf6]",
  command: "text-[#f97316]", note: "text-[#fde047]",
  file: "text-[#6b7280]", image: "text-[#ec4899]", link: "text-[#10b981]",
};

const linkClassName = "flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:px-0 hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-sidebar-ring";
const favoriteCollections = mockCollections.filter((collection) => collection.isFavorite);
const recentCollections = [...mockCollections]
  .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  .slice(0, 5);

interface CollectionLinksProps {
  collections: typeof mockCollections;
  favorites?: boolean;
}

function CollectionLinks({ collections, favorites = false }: CollectionLinksProps) {
  return (
    <ul className="space-y-1">
      {collections.map((collection) => (
        <li key={collection.id}>
          <Link href={`/collections/${collection.id}`} title={collection.name} className={linkClassName}>
            <FolderOpen className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="truncate group-data-[collapsed=true]/sidebar:sr-only">{collection.name}</span>
            {favorites ? (
              <Star className="ml-auto size-4 shrink-0 fill-yellow-400 text-yellow-400 group-data-[collapsed=true]/sidebar:hidden" aria-hidden="true" />
            ) : (
              <span className="ml-auto text-xs text-muted-foreground group-data-[collapsed=true]/sidebar:hidden">{collection.itemCount}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SidebarContent() {
  return (
    <>
      <nav aria-label="Dashboard navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
        <section aria-label="Item types">
          <h2 className="mb-3 px-3 text-sm font-medium text-muted-foreground group-data-[collapsed=true]/sidebar:sr-only">Types</h2>
          <ul className="space-y-1">
            {mockItemTypes.map((type) => {
              const Icon = typeIcons[type.icon] ?? File;
              const count = mockItemTypeCounts[type.name as keyof typeof mockItemTypeCounts];
              return (
                <li key={type.id}>
                  <Link href={`/items/${type.name}s`} title={`${type.name[0].toUpperCase()}${type.name.slice(1)}s`} className={linkClassName}>
                    <Icon className={cn("size-4 shrink-0", typeColors[type.name] ?? "text-muted-foreground")} aria-hidden="true" />
                    <span className="capitalize group-data-[collapsed=true]/sidebar:sr-only">{type.name}s</span>
                    <span className="ml-auto text-xs text-muted-foreground group-data-[collapsed=true]/sidebar:hidden">{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-label="Collections" className="mt-5 border-t pt-5">
          <Collapsible defaultOpen>
            <h2>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" title="Toggle collections" className="group w-full justify-between px-3 text-muted-foreground group-data-[collapsed=true]/sidebar:justify-center group-data-[collapsed=true]/sidebar:px-0">
                  <span className="group-data-[collapsed=true]/sidebar:sr-only">Collections</span>
                  <ChevronDown className="size-4 transition-transform group-data-[state=closed]:-rotate-90 motion-reduce:transition-none" aria-hidden="true" />
                </Button>
              </CollapsibleTrigger>
            </h2>
            <CollapsibleContent className="pt-4">
              <h3 className="mb-2 px-3 text-xs font-medium tracking-wide text-muted-foreground uppercase group-data-[collapsed=true]/sidebar:sr-only">Favorites</h3>
              <CollectionLinks collections={favoriteCollections} favorites />
              <h3 className="mt-5 mb-2 px-3 text-xs font-medium tracking-wide text-muted-foreground uppercase group-data-[collapsed=true]/sidebar:sr-only">Most recent</h3>
              <CollectionLinks collections={recentCollections} />
            </CollapsibleContent>
          </Collapsible>
        </section>
      </nav>
      <div title={mockUser.name} className="flex shrink-0 items-center gap-3 border-t p-4">
        <Avatar size="lg" aria-hidden="true">
          <AvatarFallback className="font-semibold text-foreground">
            {mockUser.name.split(" ").map((part) => part[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 group-data-[collapsed=true]/sidebar:sr-only">
          <p className="truncate text-sm font-medium">{mockUser.name}</p>
          <p className="truncate text-xs text-muted-foreground">{mockUser.email}</p>
        </div>
      </div>
    </>
  );
}
