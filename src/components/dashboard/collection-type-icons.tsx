import { Code, File, Link, Sparkles, Terminal } from "lucide-react";

import { cn } from "@/lib/utils";

const TYPE_ICONS = {
  snippet: { icon: Code, label: "Snippets", color: "text-[#3b82f6]" },
  note: { icon: File, label: "Notes", color: "text-[#fde047]" },
  link: { icon: Link, label: "Links", color: "text-[#10b981]" },
  file: { icon: File, label: "Files", color: "text-[#6b7280]" },
  prompt: { icon: Sparkles, label: "Prompts", color: "text-[#8b5cf6]" },
  command: { icon: Terminal, label: "Commands", color: "text-[#f97316]" },
};

const COLLECTION_TYPES: Record<string, (keyof typeof TYPE_ICONS)[]> = {
  coll_1: ["snippet", "note", "link"],
  coll_2: ["snippet", "note"],
  coll_3: ["file", "note"],
  coll_4: ["note", "snippet", "link", "prompt"],
  coll_5: ["command", "note"],
  coll_6: ["prompt", "snippet", "note"],
};

interface CollectionTypeIconsProps {
  collectionId: string;
}

export function CollectionTypeIcons({ collectionId }: CollectionTypeIconsProps) {
  return (
    <ul aria-label="Collection item types" className="flex items-center gap-2">
      {(COLLECTION_TYPES[collectionId] ?? []).map((type) => {
        const { icon: Icon, label, color } = TYPE_ICONS[type];
        return (
          <li key={type} title={label}>
            <Icon className={cn("size-5", color)} aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
