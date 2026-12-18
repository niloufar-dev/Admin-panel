import Link from "next/link";
import { CalendarDays, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { memberColors, projectColors } from "@/lib/color.js";

const statuses = {
  active: { label: "Active", style: "bg-emerald-500/10 text-emerald-500" },
  completed: { label: "Completed", style: "bg-indigo-500/15 text-indigo-400" },
  planning: { label: "Planning", style: "bg-muted text-muted-foreground" },
  "on-hold": { label: "On Hold", style: "bg-amber-500/10 text-amber-500" },
};


const getDueInfo = (project) => {
  if (project.status === "completed") return { text: "Completed" };
  if (!project.due_date) return { text: "No due date" };

  const today = new Date().toISOString().slice(0, 10);
  const days = (new Date(project.due_date) - new Date(today)) / 86_400_000;

  if (days < 0) return { text: `${-days}d overdue`, style: "text-red-500" };
  if (days === 0) return { text: "Due today", style: "text-amber-500" };
  return { text: `${days}d left` };
};

export default function ProjectCard({ project }) {
  const color = projectColors[project.color] ?? projectColors.violet;
  const status = statuses[project.status];
  const due = getDueInfo(project);

  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <Card className="relative h-full overflow-hidden transition hover:-translate-y-0.5 hover:ring-foreground/25">
        
        <span className={`absolute inset-x-0 top-0 h-1 ${color.dot}`} />

        <CardContent className="flex h-full flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-bold text-white ${color.dot}`}>
              {project.name.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0 space-y-1">
              <h3 className="truncate font-semibold">{project.name}</h3>
              <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs ${status.style}`}>
                {status.label}
              </span>
            </div>
          </div>

          <p className="line-clamp-2 text-sm text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-auto space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">{project.progress}%</span>
            </div>
            <Progress
              value={project.progress}
              aria-label={`${project.name} progress`}
              className={`h-2 **:data-[slot=progress-track]:h-2 ${color.bar}`}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex -space-x-2">
              {project.members.slice(0, 4).map((member) => (
                <Avatar key={member.id} className="size-9 ring-2 ring-card">
                  <AvatarFallback
                    className={`text-xs font-semibold text-white ${memberColors[member.id] ?? "bg-slate-500"}`}
                  >
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="size-4" /> {project.members.length}
              </span>
              <span className={`flex items-center gap-1 ${due.style ?? ""}`}>
                <CalendarDays className="size-4" /> {due.text}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}