import { CalendarDays, Clock, TriangleAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projectColors } from "@/lib/color";


const stateStyles = {
  overdue: { box: "bg-red-100 text-red-500", label: "text-red-500" },
  today: { box: "bg-red-100 text-red-500", label: "text-amber-500" },
  soon: { box: "bg-amber-100 text-amber-500", label: "text-amber-500" },
  later: { box: "bg-slate-100 text-slate-500", label: "text-slate-500" },
};

const priorityStyles = {
  high: { name: "High", pill: "bg-red-100 text-red-600", dot: "bg-red-500" },
  medium: { name: "Medium", pill: "bg-amber-100 text-amber-600", dot: "bg-amber-500" },
  low: { name: "Low", pill: "bg-sky-100 text-sky-600", dot: "bg-sky-500" },
};


export default function UpcomingDeadlines({ items, className = "" }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalendarDays className="size-5 text-muted-foreground" />
          Upcoming Deadlines
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {items.map( (item)=> {
          const state = stateStyles[item.state];
          const priority = priorityStyles[item.priority];
          const projectDot = projectColors[item.project.color]?.dot ?? "bg-slate-500";

          let LabelIcon = Clock;

          if (item.state === "overdue") {
            LabelIcon = TriangleAlert;
          }

          return (
            <div key={item.id} className="flex items-center gap-4">
              
              <div
                className={`flex size-12 shrink-0 flex-col items-center justify-center rounded-xl ${state.box}`}
              >
                <span className="text-[10px] font-semibold leading-none">{item.month}</span>
                <span className="text-lg font-semibold leading-tight">{item.day}</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{item.title}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={`size-2 rounded-full ${projectDot}`} />
                  <span className="truncate">{item.project.name}</span>
                </div>
              </div>

              
              <div className="flex flex-col items-end gap-1.5">
                <span
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${priority.pill}`}
                >
                  <span className={`size-1.5 rounded-full ${priority.dot}`} />
                  {priority.name}
                </span>
                <span className={`flex items-center gap-1 text-xs ${state.label}`}>
                  <LabelIcon className="size-3.5" />
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}