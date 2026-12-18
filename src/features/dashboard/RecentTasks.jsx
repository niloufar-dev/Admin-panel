import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { memberColors, projectColors } from "@/lib/color";

const priorityStyles = {
  high: { name: "High", pill: "bg-red-100 text-red-600", dot: "bg-red-500" },
  medium: { name: "Medium", pill: "bg-amber-100 text-amber-600", dot: "bg-amber-500" },
  low: { name: "Low", pill: "bg-sky-100 text-sky-600", dot: "bg-sky-500" },
};

const statusStyles = {
  todo: { name: "Todo", pill: "bg-slate-100 text-slate-600" },
  "in-progress": { name: "In Progress", pill: "bg-amber-100 text-amber-600" },
  done: { name: "Done", pill: "bg-emerald-100 text-emerald-600" },
};


export default function RecentTasks({ items, className = "" }) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Recent Tasks</CardTitle>
        <Link
          href="/tasks"
          className="flex items-center gap-1 text-sm text-indigo-500 hover:underline"
        >
          View all <ArrowRight className="size-4" />
        </Link>
      </CardHeader>

      <CardContent className="p-0">
        {items.map((item)=>{
          const priority = priorityStyles[item.priority];
          const status = statusStyles[item.status];
          const projectDot = projectColors[item.project.color]?.dot ?? "bg-slate-500";

          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 border-t px-6 py-4 first:border-t-0 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <Avatar className="size-10">
                  <AvatarFallback
                    className={`${memberColors[item.assignee?.id] ?? "bg-slate-500"} text-xs font-semibold text-white`}
                  >
                    {item.assignee?.avatar}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="truncate font-medium">{item.title}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className={`size-2 shrink-0 rounded-full ${projectDot}`} />
                    <span className="truncate">{item.project.name}</span>
                    <span>·</span>
                    <span className="shrink-0">{item.timeLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${priority.pill}`}
                >
                  <span className={`size-1.5 rounded-full ${priority.dot}`} />
                  {priority.name}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.pill}`}>
                  {status.name}
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}