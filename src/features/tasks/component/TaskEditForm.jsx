"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { projectColors } from "@/lib/color";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTaskStore } from "@/stores/taskStore";
import { toast } from "sonner";

const priorityOptions = [
  { value: "low", label: "Low", dot: "bg-sky-500" },
  { value: "medium", label: "Medium", dot: "bg-amber-500" },
  { value: "high", label: "High", dot: "bg-rose-500" },
];

const statusOptions = [
  { value: "todo", label: "Todo", dot: "bg-slate-400" },
  { value: "in-progress", label: "In Progress", dot: "bg-amber-500" },
  { value: "done", label: "Done", dot: "bg-emerald-500" },
];

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string(),
  project_id: z.string().min(1, "Please select a project"),
  assignee_id: z.string().min(1, "Please select a member"),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["todo", "in-progress", "done"]),
  due_date: z.string().min(1, "Due date is required"),
});

function getDot(options, value) {
  const found = options.find((option) => {
    return option.value === value;
  });

  return found ? found.dot : "bg-slate-400";
}

export default function TaskEditForm({
  open,
  onOpenChange,
  task,
  projects,
  members,
}) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      project_id: "",
      assignee_id: "",
      priority: "medium",
      status: "todo",
      due_date: "",
    },
  });

  const updateTask = useTaskStore((state) => state.updateTask);

  useEffect(() => {
    if (open && task) {
      reset({
        title: task.title ?? "",
        description: task.description ?? "",
        project_id: task.project_id ?? "",
        assignee_id: task.assignee_id ?? task.assignee?.id ?? "",
        priority: task.priority,
        status: task.status,
        due_date: task.due_date ?? "",
      });
    }
  }, [open, task, reset]);

  function onSubmit(data) {
    const updatedTask = {
      ...task,
      ...data,
      project_name:
        projects.find((project) => project.id === data.project_id)?.name || "",
      assignee: members.find((member) => member.id === data.assignee_id),
    };

    updateTask(updatedTask);
    toast.success("Task updated", {
      description: `"${updatedTask.title}" has been updated.`,
    });
    onOpenChange(false);
  }
  const projectOptions = projects.map( (project)=> {
    const color = projectColors[project.color] ?? projectColors.violet;

    return { value: project.id, label: project.name, dot: color.dot };
  });

  const memberOptions = members.map((member)=> {
    return { value: member.id, label: member.name };
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1rem)] sm:w-125 sm:max-w-125 max-h-[90dvh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit task</DialogTitle>
          <DialogDescription>Update the task details below.</DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="task-edit-title">Title</Label>
            <Input id="task-edit-title" {...register("title")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-edit-description">Description</Label>
            <Textarea
              id="task-edit-description"
              rows={3}
              {...register("description")}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Project</Label>
              <Controller
                name="project_id"
                control={control}
                render={({ field }) => (
                  <Select
                    items={projectOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <span
                        className={`size-2 shrink-0 rounded-full ${getDot(
                          projectOptions,
                          field.value,
                        )}`}
                      />
                      <SelectValue placeholder="Select project..." />
                    </SelectTrigger>

                    <SelectContent>
                      {projectOptions.map((option)=> {
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            <span
                              className={`size-2 rounded-full ${option.dot}`}
                            />
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label>Assignee</Label>
              <Controller
                name="assignee_id"
                control={control}
                render={({ field }) => (
                  <Select
                    items={memberOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a member..." />
                    </SelectTrigger>

                    <SelectContent>
                      {memberOptions.map((option)=> {
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Priority</Label>
              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <Select
                    items={priorityOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <span
                        className={`size-2 shrink-0 rounded-full ${getDot(
                          priorityOptions,
                          field.value,
                        )}`}
                      />
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      {priorityOptions.map((option)=> {
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            <span
                              className={`size-2 rounded-full ${option.dot}`}
                            />
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    items={statusOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className="w-full">
                      <span
                        className={`size-2 shrink-0 rounded-full ${getDot(
                          statusOptions,
                          field.value,
                        )}`}
                      />
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      {statusOptions.map( (option)=> {
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            <span
                              className={`size-2 rounded-full ${option.dot}`}
                            />
                            {option.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="task-edit-due">Due date</Label>
              <Input
                id="task-edit-due"
                type="date"
                {...register("due_date")}
                className="block w-full min-w-0 max-w-full appearance-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={function () {
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#594de6] text-white hover:bg-[#4a3fd0]"
            >
              Save changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
