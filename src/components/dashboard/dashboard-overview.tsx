import { FolderHeart, FolderOpen, Layers, Star } from "lucide-react";

import { FavoriteMark } from "@/components/dashboard/favorite-mark";
import { CollectionTypeIcons } from "@/components/dashboard/collection-type-icons";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { mockCollections, mockItems } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const COLLECTION_BORDER_COLORS: Record<string, string> = {
  coll_1: "border-l-[#3b82f6]",
  coll_2: "border-l-[#3b82f6]",
  coll_3: "border-l-[#6b7280]",
  coll_4: "border-l-[#fde047]",
  coll_5: "border-l-[#f97316]",
  coll_6: "border-l-[#8b5cf6]",
};

export function DashboardStats() {
  const stats = [
    { label: "Items", value: mockItems.length, icon: Layers },
    { label: "Collections", value: mockCollections.length, icon: FolderOpen },
    { label: "Favorite items", value: mockItems.filter((item) => item.isFavorite).length, icon: Star },
    { label: "Favorite collections", value: mockCollections.filter((collection) => collection.isFavorite).length, icon: FolderHeart },
  ];

  return (
    <section aria-label="Dashboard stats" className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => <StatsCard key={stat.label} {...stat} />)}
    </section>
  );
}

export function RecentCollections() {
  const collections = [...mockCollections]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 6);

  return (
    <section aria-labelledby="recent-collections-heading" className="space-y-5">
      <h2 id="recent-collections-heading" className="text-xl font-semibold">Collections</h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {collections.map((collection) => (
          <li key={collection.id} className="min-w-0">
            <Card className={cn("h-full border-l-2 bg-muted/40 py-6", COLLECTION_BORDER_COLORS[collection.id] ?? "border-l-muted-foreground")}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <h3 className="min-w-0 font-medium wrap-break-word">{collection.name}</h3>
                  {collection.isFavorite && <FavoriteMark />}
                </div>
                <p className="text-sm text-muted-foreground">{collection.itemCount} items</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-5">
                <p className="flex-1 text-sm text-muted-foreground">{collection.description}</p>
                <CollectionTypeIcons collectionId={collection.id} />
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
