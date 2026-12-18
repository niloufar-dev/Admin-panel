import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventStyles } from "./CalendarDayCell";

const legend = [
  { label: "Meeting", type: "meeting" },
  
  { label: "Task", type: "task" },

  { label: "Deadline", type: "deadline" },
];


export default function CalendarToolbar({
  monthLabel,
  view,
  onToday,
  onPrev,
  onNext,
  onViewChange,
}) {
  let monthClass = "rounded-md px-4 py-1.5 text-sm font-medium text-muted-foreground";
  let weekClass = "rounded-md px-4 py-1.5 text-sm font-medium text-muted-foreground";

  if (view === "month") {
    monthClass = "rounded-md bg-background px-4 py-1.5 text-sm font-medium shadow-sm";
  }

  if (view === "week") {
    weekClass = "rounded-md bg-background px-4 py-1.5 text-sm font-medium shadow-sm";
  }

  return (
    <div className="space-y-5">
      
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Calendar</h1>
          <p className="text-muted-foreground">
            Track task deadlines, project milestones, and team meetings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={onToday}>
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={onPrev}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={onNext}>
            <ChevronRight className="size-4" />
          </Button>

          
        </div>
      </div>

      
      <div className="flex items-center gap-2 font-medium">
        <CalendarDays className="size-4 text-muted-foreground" />
        <span>{monthLabel}</span>
      </div>

      
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        {legend.map( (item)=> {
          return (
            <div key={item.type} className="flex items-center gap-1.5">
              <span className={`size-2.5 rounded-full ${eventStyles[item.type].dot}`} />
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}