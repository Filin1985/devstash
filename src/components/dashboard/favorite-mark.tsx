import { Star } from "lucide-react";

export function FavoriteMark() {
  return (
    <span className="shrink-0 text-yellow-400">
      <Star className="size-4 fill-current" aria-hidden="true" />
      <span className="sr-only">Favorite</span>
    </span>
  );
}
