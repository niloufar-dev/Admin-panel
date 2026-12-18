import { Card, CardContent } from "@/components/ui/card";


export default function StatCard({ title, value, note, icon: Icon, iconClass, noteClass }) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {title}
          </p>
          <p className="mt-2 text-2xl font-semibold">{value}</p>
          <p className={`mt-2 text-sm ${noteClass ?? "text-muted-foreground"}`}>{note}</p>
        </div>

        <div className={`flex size-11 items-center justify-center rounded-xl ${iconClass}`}>
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}