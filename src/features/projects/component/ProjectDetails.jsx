
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useProjectStore } from "@/stores/projectStore";
import {
  getProjectById,
  getMembers,
} from "@/features/projects/services/projectService";
import { useRouter } from "next/navigation";
import { getTasks } from "@/features/tasks/services/taskService";
import {
  ArrowLeft,
  CalendarDays,
  CircleCheck,
  Users,
  Plus,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { memberColors, projectColors } from "@/lib/color.js";
import ProjectButton from "./ProjectButton";
import { Button } from "@/components/ui/button";
import { getVisibleTasks, useTaskStore } from "@/stores/taskStore";
import { getVisibleMembers, useMemberStore } from "@/stores/memberStore";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : "—";

const statusLabels = {
  active: "Active",
  completed: "Completed",
  planning: "Planning",
  "on-hold": "On Hold",
};

export default function ProjectDetails({ slug }) {
  const [baseProject, setBaseProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const overrides = useProjectStore((state) => state.overrides);
  const deletedIds = useProjectStore((state) => state.deletedIds);

  const baseTasks = useTaskStore((state) => state.tasks);
  const taskOverrides = useTaskStore((state) => state.overrides);
  const deletedTaskIds = useTaskStore((state) => state.deletedIds);
  const updateTask = useTaskStore((state) => state.updateTask);
  const setTasks = useTaskStore((state) => state.setTasks);

  const setMembers = useMemberStore((state) => state.setMembers);
  const Members = useMemberStore((state) => state.members);
  const MemberOverrides = useMemberStore((state) => state.overrides);
  const deletedMember = useMemberStore((state) => state.deletedIds);

  const router = useRouter();

  const role = useDemoRoleStore((state) => state.role);

  const visibleMembers = getVisibleMembers(
    Members,
    MemberOverrides,
    deletedMember,
  );

  const currentMember = visibleMembers.find((member) => {
    return member.name === "Sarah Chen";
  });

  useEffect(() => {
    const localProject = useProjectStore
      .getState()
      .overrides.find((item) => item.id === slug);

    async function fetchData() {
      try {
        const tasksData = await getTasks();
        setTasks(tasksData);

        if (localProject) {
          const membersData = await getMembers();

          setMembers(membersData);
          setBaseProject(localProject);

          setLoading(false);
          return;
        }

        const [projectData, membersData] = await Promise.all([
          getProjectById(slug),
          getMembers(),
        ]);

        if (!projectData) {
          setError("Project not found.");
          return;
        }

        setBaseProject(projectData);
        setMembers(membersData);
      } catch (error) {
        console.error(error);
        setError("Could not load project.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [slug, setMembers, setTasks]);

  const project = baseProject
    ? overrides.find((item) => item.id === baseProject.id) || baseProject
    : null;

  if (loading) {
    return <p className="p-6 text-muted-foreground">Loading project...</p>;
  }

  if (error || !project || deletedIds.includes(project.id)) {
    return (
      <div className="space-y-4 p-6">
        <p>{error || "Project not found."}</p>
        <button
          onClick={() => router.push("/projects")}
          className="text-sm text-primary underline"
        >
          Back to projects
        </button>
      </div>
    );
  }

  const color = projectColors[project.color] ?? projectColors.violet;

  const allTasks = getVisibleTasks(
    baseTasks,
    taskOverrides,
    deletedTaskIds,
  );

  const tasks = allTasks.filter((task) => task.project_id === project.id);
  const projectMembers = project.members ?? [];

  const total = tasks.length;

  const countBy = (status) =>
    tasks.filter((task) => task.status === status).length;

  const percent = (count) =>
    total ? Math.round((count / total) * 100) : 0;

  const stats = [
    { label: "Todo", count: countBy("todo"), dot: "bg-slate-400" },
    {
      label: "In Progress",
      count: countBy("in-progress"),
      dot: "bg-amber-500",
    },
    { label: "Done", count: countBy("done"), dot: "bg-emerald-500" },
  ];

  const completion = percent(countBy("done"));

  function handleTaskStatus(taskId) {
    const nextStatus = {
      todo: "in-progress",
      "in-progress": "done",
      done: "todo",
    };

    const task = tasks.find((item) => item.id === taskId);

    if (!task) return;

    if (role === "member" && task.assignee_id !== currentMember?.id) {
      return;
    }

    updateTask({
      ...task,
      status: nextStatus[task.status],
    });
  }

  return (
    <div className="space-y-5">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to projects
      </Link>

      <Card className="relative overflow-hidden">
        <span className={`absolute inset-x-0 top-0 h-1.5 ${color.dot}`} />

        <CardContent className="space-y-6 pt-2">
          <div className="md:gap-0 md:flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span
                className={`flex size-14 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ${color.dot}`}
              >
                {project.name.slice(0, 2).toUpperCase()}
              </span>

              <div className="space-y-1">
                <h1 className="text-xl font-bold">{project.name}</h1>

                <p className="text-xs text-muted-foreground">
                  {statusLabels[project.status]} · Led by{" "}
                  {project.lead?.name ?? "—"}
                </p>
              </div>
            </div>

            <ProjectButton
              projectId={project.id}
              project={project}
              members={visibleMembers}
              role={role}
            />
          </div>

          <p className="text-[14px] text-muted-foreground">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" />
              {formatDate(project.start_date)} → {formatDate(project.due_date)}
            </span>

            <span className="flex items-center gap-2">
              <Users className="size-4" />
              {projectMembers.length} members
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <div className="col-span-2 space-y-2 rounded-xl border p-4 lg:col-span-1">
              <p className="text-xs tracking-wide text-muted-foreground uppercase">
                Completion
              </p>

              <p className="text-2xl font-bold">{completion}%</p>

              <Progress
                value={completion}
                aria-label="Completion"
                className={`**:data-[slot=progress-track]:h-2 ${color.bar}`}
              />
            </div>

            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2 rounded-xl border p-4">
                <p className="flex items-center gap-2 text-xs tracking-wide text-muted-foreground uppercase">
                  <span className={`size-2 rounded-full ${stat.dot}`} />
                  {stat.label}
                </p>

                <p className="text-2xl font-bold">{stat.count}</p>

                <p className="text-xs text-muted-foreground">
                  {percent(stat.count)}% of tasks
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="text-xs tracking-wide text-muted-foreground uppercase">
              Team members
            </h2>

            <div className="flex flex-wrap gap-3">
              {projectMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5"
                >
                  <Avatar className="size-8">
                    <AvatarFallback
                      className={`text-[11px] font-semibold text-white ${
                        memberColors[member.id] ?? "bg-slate-500"
                      }`}
                    >
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="text-xs leading-tight">
                    <p className="font-medium">
                      {member.name}

                      {member.id === project.owner_id && (
                        <span className="ml-2 rounded bg-indigo-500/15 px-1.5 py-0.5 text-[10px] text-indigo-400">
                          LEAD
                        </span>
                      )}
                    </p>

                    <p className="text-muted-foreground">{member.job_title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-2">
          <div className="flex justify-between items-center">
            <h2 className="mb-3 text-lg font-semibold">Tasks ({total})</h2>

            {role === "admin" && (
              <Link href="/tasks">
                <Button
                  variant="secondary"
                  className="bg-[#594de6] text-white hover:bg-[#4a3fd0] text-[12px]"
                >
                  <Plus className="size-4" />
                  Add Tasks
                </Button>
              </Link>
            )}
          </div>

          {total === 0 && (
            <p className="text-sm text-muted-foreground">No tasks yet.</p>
          )}

          {tasks.map((task) => {
            const canChangeStatus =
              role === "admin" ||
              task.assignee_id === currentMember?.id;

            return (
              <div
                key={task.id}
                className="flex items-start gap-3 border-t py-3 first:border-t-0 sm:items-center"
              >
                <button
                  type="button"
                  disabled={!canChangeStatus}
                  onClick={() => handleTaskStatus(task.id)}
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all ${
                    task.status === "done"
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : task.status === "in-progress"
                        ? "border-amber-400 shadow-[0_0_8px_2px_rgba(251,191,36,0.5)] bg-amber-200"
                        : "border-muted-foreground/40"
                  } ${
                    !canChangeStatus
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer"
                  }`}
                >
                  {task.status === "done" && (
                    <CircleCheck className="size-4" />
                  )}
                </button>

                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p
                      className={`wrap-break-word ${
                        task.status === "done"
                          ? "text-muted-foreground line-through"
                          : ""
                      }`}
                    >
                      {task.title}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {task.assignee?.name ?? "Unassigned"} · due{" "}
                      {formatDate(task.due_date)}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs capitalize">
                      {task.priority}
                    </span>

                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[12px] whitespace-nowrap">
                      {task.status.replace("-", " ")}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
