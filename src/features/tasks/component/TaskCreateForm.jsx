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

import { useForm } from "react-hook-form";
import { Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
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

export default function TaskCreateForm({
  open,
  onOpenChange,
  projects,
  members,
}) {


  const addTask = useTaskStore((state) => state.addTask);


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


  function onSubmit(data) {
  const newTask = {
  ...data,
  id: crypto.randomUUID(),
  project_name: projects.find(
    (project) => project.id === data.project_id
  )?.name || "",
  assignee: members.find(
  (member) => member.id === data.assignee_id
),
}

  addTask(newTask)
  toast.success("Task created", {
  description: `"${newTask.title}" has been created.`,
});
  reset()
onOpenChange(false)

}
  const projectOptions = projects.map((project) => {
    return { value: project.id, label: project.name }
  });

  const memberOptions = members.map((member) => {
    return { value: member.id, label: member.name }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1rem)] sm:w-125 sm:max-w-125 max-h-[90dvh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create task</DialogTitle>
          <DialogDescription>
            Add a new task to keep your work organized.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} >
          <div className="space-y-2">
            <Label htmlFor="task-create-title">Title</Label>
            <Input
              id="task-create-title"
              placeholder="e.g. Wireframe onboarding screens"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-create-description">Description</Label>
            <Textarea
              id="task-create-description"
              rows={3}
              placeholder="Describe the task and any acceptance criteria..."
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
                      <SelectValue placeholder="Select project..." />
                    </SelectTrigger>
                    <SelectContent>
                      {projectOptions.map((option) => {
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
              {errors.project_id && (
                <p className="text-sm text-red-500">
                  {errors.project_id.message}
                </p>
              )}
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
                      {memberOptions.map((option) => {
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
              {errors.assignee_id && (
                <p className="text-sm text-red-500">
                  {errors.assignee_id.message}
                </p>
              )}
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
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      {statusOptions.map((status)=> {
                        return (
                          <SelectItem key={status.value} value={status.value}>
                            <span
                              className={`size-2 rounded-full ${status.dot}`}
                            />
                            {status.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="task-create-due">Due date</Label>
              <Input
                id="task-create-due"
                type="date"
                 className="block w-full min-w-0 max-w-full appearance-none"
                {...register("due_date")}
              />
              {errors.due_date && (
                <p className="text-sm text-red-500">
                  {errors.due_date.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={()=> {
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#594de6] text-white hover:bg-[#4a3fd0]"
            >
              Create task
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
