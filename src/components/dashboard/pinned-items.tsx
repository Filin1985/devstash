import { Pin } from "lucide-react";

import { ItemCard } from "@/components/dashboard/item-card";
import { mockItems } from "@/lib/mock-data";

export function PinnedItems() {
  const items = mockItems.filter((item) => item.isPinned)
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  return (
    <section aria-labelledby="pinned-items-heading" className="space-y-5">
      <h2 id="pinned-items-heading" className="flex items-center gap-2 text-xl font-semibold">
        <Pin className="size-5 text-muted-foreground" aria-hidden="true" />
        Pinned
      </h2>
      <ul className="space-y-3">
        {items.map((item) => <li key={item.id}><ItemCard item={item} /></li>)}
      </ul>
    </section>
  );
}
