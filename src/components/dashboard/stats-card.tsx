import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
}

export function StatsCard({ label, value, icon: Icon }: StatsCardProps) {
  return (
    <Card className="bg-muted/40">
      <CardContent>
        <dl>
          <dt className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            {label}<Icon className="size-4 shrink-0" aria-hidden="true" />
          </dt>
          <dd className="mt-3 text-3xl font-semibold tabular-nums">{value}</dd>
        </dl>
      </CardContent>
    </Card>
  );
}
