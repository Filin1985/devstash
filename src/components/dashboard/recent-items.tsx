import { ItemCard } from "@/components/dashboard/item-card";
import { mockItems } from "@/lib/mock-data";

export function RecentItems() {
  const items = [...mockItems]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 10);

  return (
    <section aria-labelledby="recent-items-heading" className="space-y-5">
      <h2 id="recent-items-heading" className="flex items-center gap-2 text-xl font-semibold">Recent items</h2>
      <ul className="space-y-3">
        {items.map((item) => <li key={item.id}><ItemCard item={item} /></li>)}
      </ul>
    </section>
  );
}
