import { CalendarDays, Clock, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { memberColors } from "@/lib/color";
import { eventStyles } from "./CalendarDayCell";

const typeNames = {
  meeting: "Meeting",
  milestone: "Milestone",
  task: "Task",
  project: "Project",
  deadline: "Deadline",
};

const priorityStyles = {
  high: { label: "High Priority", className: "bg-red-100 text-red-600" },
  medium: {
    label: "Medium Priority",
    className: "bg-amber-100 text-amber-600",
  },
  low: { label: "Low Priority", className: "bg-slate-100 text-slate-600" },
};

const statusStyles = {
  todo: { label: "To Do", className: "bg-slate-100 text-slate-600" },
  "in-progress": {
    label: "In Progress",
    className: "bg-amber-100 text-amber-600",
  },
  done: { label: "Done", className: "bg-emerald-100 text-emerald-600" },
};


export default function CalendarEventDialog({ open, onOpenChange, event }) {
  if (!event) {
    return null;
  }

  const style = eventStyles[event.type] ?? eventStyles.task;
  const priority = priorityStyles[event.priority];
  const status = statusStyles[event.status];

  const members =
    event.type === "meeting"
      ? event.attendees
      : event.assignee
        ? [event.assignee]
        : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          
          <div className="flex items-center gap-2">
            <span className={`size-3 rounded-full ${style.dot}`} />
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${style.chip}`}
            >
              {typeNames[event.type]}
            </span>
          </div>

          <DialogTitle className="text-lg">{event.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Details of {event.title}
          </DialogDescription>
        </DialogHeader>

        
        <div className="flex items-center gap-2 text-sm">
          <CalendarDays className="size-4 text-muted-foreground" />
          <span>{event.date}</span>

          {event.time && (
            <>
              <span className="text-muted-foreground">·</span>
              <Clock className="size-4 text-muted-foreground" />
              <span>{event.time}</span>
            </>
          )}
        </div>

        {event.description && (
          <p className="rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
            {event.description}
          </p>
        )}

        
        {(priority || status || event.remaining) && (
          <div className="flex flex-wrap gap-2">
            {priority && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${priority.className}`}
              >
                {priority.label}
              </span>
            )}
            {status && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
              >
                {status.label}
              </span>
            )}
            {event.remaining && (
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                {event.remaining}
              </span>
            )}
          </div>
        )}

        
        {members.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <Users className="size-4" />
              {event.type === "meeting" ? "Attendees" : "Assigned to"}
            </div>

            <div className="flex flex-wrap gap-2">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-4"
                >
                  <Avatar className="size-8">
                    <AvatarFallback
                      className={`${memberColors[member.id] ?? "bg-slate-500"} text-xs font-semibold text-white`}
                    >
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <p className="text-sm font-medium">{member.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
