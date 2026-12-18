"use client";
import { MoreVertical, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { memberColors } from "@/lib/color";
import { getVisibleProjects, useProjectStore } from "@/stores/projectStore";
import { useEffect, useState } from "react";
import {
  getProjects,
  getMembers,
} from "@/features/projects/services/projectService";

import TaskCreateForm from "./TaskCreateForm";
import { getVisibleTasks, useTaskStore } from "@/stores/taskStore";
import TaskEditForm from "./TaskEditForm";
import TaskDelete from "./TaskDelete";
import { getVisibleMembers, useMemberStore } from "@/stores/memberStore";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

const priorityOptions = [
  { value: "all", label: "All priority" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const priorityStyles = {
  low: { badge: "bg-sky-500/10 text-sky-500", dot: "bg-sky-500" },
  medium: { badge: "bg-amber-500/10 text-amber-500", dot: "bg-amber-500" },
  high: { badge: "bg-rose-500/10 text-rose-500", dot: "bg-rose-500" },
};

const statusStyles = {
  todo: { badge: "bg-muted text-muted-foreground", dot: "bg-slate-400" },
  "in-progress": {
    badge: "bg-amber-500/10 text-amber-500",
    dot: "bg-amber-500",
  },
  done: { badge: "bg-emerald-500/10 text-emerald-500", dot: "bg-emerald-500" },
};

export default function TasksPage({ tasks }) {
  const [search, setSearch] = useState("");
  const [Status, setStatus] = useState("all");
  const [Priority, setPriority] = useState("all");
  const [selectedProject, setSelectedProject] = useState("all");

  const setProjects = useProjectStore((state) => state.setProjects);
  const projects = useProjectStore((state) => state.projects);
  const overrides = useProjectStore((state) => state.overrides);
  const deletedIds = useProjectStore((state) => state.deletedIds);

  const setTasks = useTaskStore((state) => state.setTasks);
  const taskOverrides = useTaskStore((state) => state.overrides);
  const deletedTaskIds = useTaskStore((state) => state.deletedIds);
  const baseTasks = useTaskStore((state) => state.tasks);

  const setMembers = useMemberStore((state) => state.setMembers);
  const Members = useMemberStore((state) => state.members);
  const MemberOverrides = useMemberStore((state) => state.overrides);
  const deletedMember = useMemberStore((state) => state.deletedIds);

  useEffect(() => {
    async function fetchProjects() {
      const projectsData = await getProjects();
      const membersData = await getMembers();

      setProjects(projectsData);
      setMembers(membersData);
    }

    fetchProjects();
  }, [setProjects, setMembers]);

  useEffect(() => {
    setTasks(tasks);
  }, [tasks, setTasks]);

  const visibleTasks = getVisibleTasks(
    baseTasks,
    taskOverrides,
    deletedTaskIds,
  );

  const visibleProjects = getVisibleProjects(projects, overrides, deletedIds);
  const visibleMembers = getVisibleMembers(
    Members,
    MemberOverrides,
    deletedMember,
  );

  const role = useDemoRoleStore(function (state) {
    return state.role;
  });

  const currentMember = visibleMembers.find((member)=> {
    return member.name === "Sarah Chen";
  });

  const roleTasks =
    role === "member"
      ? visibleTasks.filter((task)=> {
          return task.assignee_id === currentMember?.id;
        })
      : visibleTasks;
  const projectOptions = [{ value: "all", label: "All Projects" }];

  visibleProjects.forEach((project) => {
    projectOptions.push({
      value: project.id,
      label: project.name,
    });
  });
  const filteredTasks = roleTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) &&
      (Status === "all" || task.status === Status) &&
      (Priority === "all" || task.priority === Priority) &&
      (selectedProject === "all" || task.project_id === selectedProject),
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isediteOpen, setIsediteOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingTask, setDeletingTask] = useState(null);

  return (
    <main className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tasks</h1>
          <p className="text-muted-foreground">
            Track and manage work across all projects.
          </p>
        </div>

        {role === "admin" && (
          <Button
            className="bg-[#594de6] text-white hover:bg-[#4a3fd0]"
            onClick={() => {
              setIsCreateOpen(true);
            }}
          >
            <Plus className="size-4" />
            New Task
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative sm:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            className="pl-9"
          />
        </div>

        <Select items={statusOptions} value={Status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option) => {
              return (
                <SelectItem
                  className=" py-2 px-1 border-b border-border my-1 last:border-b-0"
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <Select
          items={priorityOptions}
          value={Priority}
          onValueChange={setPriority}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {priorityOptions.map((option) => {
              return (
                <SelectItem
                  className=" py-2 px-1 border-b border-border my-1 last:border-b-0"
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
        <Select
          value={selectedProject}
          onValueChange={setSelectedProject}
          items={projectOptions}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="All Projects" />
          </SelectTrigger>

          <SelectContent>
            {projectOptions.map((option) => (
              <SelectItem
                className=" py-2 px-1 border-b border-border my-1 last:border-b-0"
                key={option.value}
                value={option.value}
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filteredTasks.map((task) => {
          return (
            <div
              key={task.id}
              className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p
                  className={`font-semibold text-sm ${
                    task.status === "done"
                      ? "text-muted-foreground line-through"
                      : ""
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {task.project_name} · {task.due_date}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {task.assignee && (
                  <Avatar className="size-9">
                    <AvatarFallback
                      className={`text-xs font-semibold text-white ${
                        memberColors[task.assignee.id] ?? "bg-slate-500"
                      }`}
                    >
                      {task.assignee.avatar}
                    </AvatarFallback>
                  </Avatar>
                )}

                <span
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs capitalize ${priorityStyles[task.priority].badge}`}
                >
                  <span
                    className={`size-1.5 rounded-full ${priorityStyles[task.priority].dot}`}
                  />
                  {task.priority}
                </span>

                <span
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs capitalize ${statusStyles[task.status].badge}`}
                >
                  <span
                    className={`size-1.5 rounded-full ${statusStyles[task.status].dot}`}
                  />
                  {task.status.replace("-", " ")}
                </span>

                {role === "admin" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label="Task actions"
                      className="ml-auto flex size-8 items-center justify-center rounded-md hover:bg-muted"
                    >
                      <MoreVertical className="size-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setEditingTask(task);
                          setIsediteOpen(true);
                        }}
                      >
                        <Pencil className="size-4" />
                        Edit
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        className="text-red-500"
                        onClick={() => {
                          setDeletingTask(task);
                          setIsDeleteOpen(true);
                        }}
                      >
                        <Trash2 className="size-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {isCreateOpen && (
        <TaskCreateForm
          open={isCreateOpen}
          onOpenChange={setIsCreateOpen}
          projects={visibleProjects}
          members={visibleMembers}
        />
      )}

      {isediteOpen && (
        <TaskEditForm
          open={isediteOpen}
          onOpenChange={setIsediteOpen}
          task={editingTask}
          projects={visibleProjects}
          members={visibleMembers}
        />
      )}

      {isDeleteOpen && (
        <TaskDelete
          open={isDeleteOpen}
          onOpenChange={setIsDeleteOpen}
          task={deletingTask}
        />
      )}
    </main>
  );
}
