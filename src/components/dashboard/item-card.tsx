import { Code, File, Image, Link, Pin, Sparkles, StickyNote, Terminal, type LucideIcon } from "lucide-react";

import { FavoriteMark } from "@/components/dashboard/favorite-mark";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { mockItems, mockItemTypes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const TYPE_ICONS: Record<string, LucideIcon> = {
  Code, File, Image, Link, Sparkles, StickyNote, Terminal,
};
const TYPE_STYLES: Record<string, string> = {
  snippet: "border-l-[#3b82f6] [&_[data-type-icon]]:text-[#3b82f6]",
  prompt: "border-l-[#8b5cf6] [&_[data-type-icon]]:text-[#8b5cf6]",
  command: "border-l-[#f97316] [&_[data-type-icon]]:text-[#f97316]",
  note: "border-l-[#fde047] [&_[data-type-icon]]:text-[#fde047]",
  file: "border-l-[#6b7280] [&_[data-type-icon]]:text-[#6b7280]",
  image: "border-l-[#ec4899] [&_[data-type-icon]]:text-[#ec4899]",
  link: "border-l-[#10b981] [&_[data-type-icon]]:text-[#10b981]",
};
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", timeZone: "UTC",
});

interface ItemCardProps {
  item: (typeof mockItems)[number];
}

export function ItemCard({ item }: ItemCardProps) {
  const type = mockItemTypes.find((type) => type.id === item.itemTypeId);
  const Icon = TYPE_ICONS[type?.icon ?? ""] ?? File;

  return (
    <Card className={cn("border-l-2 bg-muted/40 py-5", TYPE_STYLES[type?.name ?? ""])}>
      <CardContent className="flex items-start gap-3 sm:gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted/40 sm:size-12">
          <Icon data-type-icon className="size-5" aria-hidden="true" />
          <span className="sr-only">{type?.name ?? "Item"}</span>
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="min-w-0 font-medium wrap-anywhere">{item.title}</h3>
            {item.isPinned && <span><Pin className="size-4 text-muted-foreground" aria-hidden="true" /><span className="sr-only">Pinned</span></span>}
            {item.isFavorite && <FavoriteMark />}
          </div>
          <p className="text-sm text-muted-foreground wrap-anywhere">{item.description}</p>
          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {item.tags.map((tag) => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}
          </ul>
          <time dateTime={item.updatedAt.toISOString()} className="block text-xs text-muted-foreground sm:hidden">{DATE_FORMAT.format(item.updatedAt)}</time>
        </div>
        <time dateTime={item.updatedAt.toISOString()} className="hidden shrink-0 text-xs text-muted-foreground sm:block">{DATE_FORMAT.format(item.updatedAt)}</time>
      </CardContent>
    </Card>
  );
}
