import {
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ListChecks,
  Loader,
  CircleCheck,
  Briefcase,
  Trash2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { memberColors, projectColors } from "@/lib/color";
import { useState } from "react";

export default function MemberProfile({
  open,
  onOpenChange,
  member,
  isAdmin,
  onDelete,
}) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  if (!member) {
    return null;
  }

  const stats = [
    {
      label: "Assigned",
      value: member.stats.tasks,
      icon: ListChecks,
      color: "text-slate-500",
    },
    {
      label: "Active",
      value: member.stats.active,
      icon: Loader,
      color: "text-amber-500",
    },
    {
      label: "Done",
      value: member.stats.done,
      icon: CircleCheck,
      color: "text-emerald-500",
    },
    {
      label: "Projects",
      value: member.stats.projects,
      icon: Briefcase,
      color: "text-violet-500",
    },
  ];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Member profile</DialogTitle>
            <DialogDescription>
              Detailed view of {member.name}&apos;s activity and assignments.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-4">
            <Avatar className="size-14">
              <AvatarFallback
                className={`${memberColors[member.id] ?? "bg-slate-500"} text-lg font-semibold text-white`}
              >
                {member.avatar}
              </AvatarFallback>
            </Avatar>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <Badge
                  variant="secondary"
                  className="bg-violet-100 text-violet-700"
                >
                  {member.role}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {member.job_title}
              </p>
              <p className="text-xs text-muted-foreground">
                {member.department}
              </p>
            </div>
          </div>

          {/* Bio */}
          <p className="rounded-lg bg-muted px-4 py-2 text-sm">
            {member.job_title}
          </p>

          {/* Contact info */}
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Mail className="size-4 text-muted-foreground" />
              <span>{member.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-muted-foreground" />
              <span>{member.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4 text-muted-foreground" />
              <span>Joined {member.joined_at}</span>
            </div>
          </div>

          <hr />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-1 rounded-lg border p-3"
                >
                  <Icon className={`size-4 ${item.color}`} />
                  <span className="text-xl font-semibold">{item.value}</span>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Productivity score</span>
              <span className="font-medium">{member.productivity}%</span>
            </div>
            <Progress value={member.productivity} />
          </div>

          <hr />

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Member of
            </h4>
            <div className="flex flex-wrap gap-2">
              {member.projects && member.projects.length > 0 ? (
                member.projects.map((project) => {
                  const dot =
                    projectColors[project.color]?.dot ?? "bg-slate-500";

                  return (
                    <Badge
                      key={project.id}
                      variant="secondary"
                      className="gap-1.5"
                    >
                      <span className={`size-2 rounded-full ${dot}`} />
                      {project.name}
                    </Badge>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground">
                  No projects found.
                </p>
              )}
            </div>
          </div>

          {isAdmin && (
            <div className="flex justify-end border-t pt-4">
              <Button
                variant="destructive"
                onClick={() => setIsDeleteOpen(true)}
              >
                <Trash2 className="size-4" />
                Delete member
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

    {isDeleteOpen &&  <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete member?</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {member.name}? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>

            <Button
              variant="destructive"
              onClick={() => {
                setIsDeleteOpen(false);
                onDelete(member);
              }}
            >
              Delete member
            </Button>
          </div>
        </DialogContent>
      </Dialog>}
    </>
  );
}
