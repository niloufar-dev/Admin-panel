"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useProjectStore } from "@/stores/projectStore";
import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const colorNames = [
  "violet",
  "emerald",
  "rose",
  "amber",
  "sky",
  "indigo",
  "fuchsia",
  "teal",
  "orange",
  "lime",
];

const statusOptions = [
  { value: "planning", label: "Planning" },
  { value: "active", label: "Active" },
  { value: "on-hold", label: "On Hold" },
  { value: "completed", label: "Completed" },
];

const projectSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  description: z.string(),
  color: z.string(),
  start_date: z.string().min(1, "Start date is required"),
  due_date: z.string().min(1, "Due date is required"),
  status: z.enum(["planning", "active", "on-hold", "completed"]),
  member_ids: z
    .array(z.string())
    .min(1, "Please select at least one team member"),
  lead_id: z.string().min(1, "Please select a project lead"),
});

export default function NewProjectForm({ members, role }) {
  const [open, setOpen] = useState(false);
  const addProject = useProjectStore((state) => state.addProject);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      color: "violet",
      start_date: "",
      due_date: "",
      status: "planning",
      member_ids: [],
      lead_id: "",
    },
  });

  const color = watch("color");

  function onSubmit(data) {
    const newPro = {
      id: crypto.randomUUID(),
      name: data.name,
      description: data.description,
      color: data.color,
      start_date: data.start_date,
      due_date: data.due_date,
      status: data.status,
      member_ids: data.member_ids,
      members: members.filter((member) => data.member_ids.includes(member.id)),
      lead: members.find((member) => member.id === data.lead_id) ?? null,
      progress: 0,
      tasks: [],
    };

    addProject(newPro);

    toast.success("Project created", {
      description: `"${newPro.name}" has been created.`,
    });

    reset();
    setOpen(false);
  }
  return (
    <>
      {role === "admin" && (
        <Button
          variant="secondary"
          onClick={() => setOpen(true)}
          className="bg-[#594de6] text-white hover:bg-[#4a3fd0] p-3"
        >
          <Plus className="size-4" />
          New Project
        </Button>
      )}
      {open && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="w-125! max-w-[calc(100%-2rem)]! max-h-[90vh] overflow-x-hidden overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create project</DialogTitle>
              <DialogDescription>
                Fill in the details to start a new project.
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="create-name">Name</Label>
                <Input {...register("name")} />
                {errors.name && (
                  <p className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="create-description">Description</Label>
                <Textarea {...register("description")} />
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <div className="flex flex-wrap gap-2">
                  {colorNames.map((colorName, index) => {
                    return (
                      <button
                        key={colorName}
                        type="button"
                        aria-label={colorName}
                        onClick={() =>
                          setValue("color", colorName, { shouldValidate: true })
                        }
                        className={`size-8 rounded-lg ${projectColors[colorName].dot} ${
                          color == colorName
                            ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                            : ""
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <Label htmlFor="create-start">Start date</Label>
                  <Input
                    type="date"
                    className="block w-full min-w-0 max-w-full appearance-none"
                    {...register("start_date")}
                  />
                  {errors.start_date && (
                    <p className="text-sm text-destructive">
                      {errors.start_date.message}
                    </p>
                  )}
                </div>

                <div className="min-w-0 space-y-2">
                  <Label htmlFor="create-due">Due date</Label>
                  <Input
                    id="create-due"
                    type="date"
                    className="block w-full min-w-0 max-w-full appearance-none"
                    {...register("due_date")}
                  />
                  {errors.due_date && (
                    <p className="text-sm text-destructive">
                      {errors.due_date.message}
                    </p>
                  )}
                </div>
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
                        {statusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <Controller
                name="member_ids"
                control={control}
                render={({ field }) => (
                  <div className="space-y-2">
                    <Label>Team members</Label>

                    <div className="grid grid-cols-1 gap-1 rounded-lg border p-3 sm:grid-cols-2">
                      {members.map((member) => (
                        <label
                          key={member.id}
                          className="flex cursor-pointer items-center gap-2 rounded-md px-1 py-1.5 text-sm"
                        >
                          <Checkbox
                            checked={field.value.includes(member.id)}
                            onCheckedChange={(checked) => {
                              field.onChange(
                                checked
                                  ? field.value.concat(member.id)
                                  : field.value.filter(
                                      (id) => id !== member.id,
                                    ),
                              );
                            }}
                          />
                          {member.name}
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              />
              {errors.member_ids && (
                <p className="text-sm text-destructive">
                  {errors.member_ids.message}
                </p>
              )}

              {/* ///////////////////// */}
              <Controller
                name="lead_id"
                control={control}
                render={({ field }) => (
                  <div className="space-y-2">
                    <Label>Project Lead</Label>

                    <Select
                      items={members.map((member) => ({
                        value: member.id,
                        label: member.name,
                      }))}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select project lead" />
                      </SelectTrigger>

                      <SelectContent>
                        {members.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              />
              {errors.lead_id && (
                <p className="text-sm text-destructive">
                  {errors.lead_id.message}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Create project</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
