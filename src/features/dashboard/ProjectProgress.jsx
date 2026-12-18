import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { memberColors, projectColors } from "@/lib/color";


export default function ProjectProgress({ projects, className = "" }) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Project Progress</CardTitle>
        <Link
          href="/projects"
          className="flex items-center gap-1 text-sm text-indigo-500 hover:underline"
        >
          View all <ChevronRight className="size-4" />
        </Link>
      </CardHeader>

      <CardContent className="space-y-3">
        {projects.map( (project)=> {
          const color = projectColors[project.color];

          return (
            <div key={project.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <span className={`size-3 shrink-0 rounded-full ${color.dot}`} />
                <p className="min-w-0 flex-1 truncate text-[13px]">{project.name}</p>

                <div className="flex -space-x-1.5">
                  {project.team.map( (member)=>{
                    return (
                      <Avatar key={member.id} className="size-10 ring-2 ring-card">
                        <AvatarFallback
                          className={`text-xs font-semibold text-white ${memberColors[member.id] ?? "bg-slate-500"}`}
                        >
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                    );
                  })}

                  {project.extra > 0 && (
                    <span className="z-10 flex size-10 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground ring-2 ring-card">
                      +{project.extra}
                    </span>
                  )}
                </div>

                <span className="w-12 text-right text-sm font-semibold">
                  {project.progress}%
                </span>
              </div>

              <Progress
                value={project.progress}
                aria-label={`${project.name} progress`}
                className={`h-2.5 **:data-[slot=progress-track]:h-2.5 ${color.bar}`}
              />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}