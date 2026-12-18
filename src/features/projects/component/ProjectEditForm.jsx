"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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
  owner_id: z.string().min(1, "Please select a project lead"),
});

export default function ProjectEditForm({
  project,
  members,
  onSubmit,
  onClose,
}) {
  const leadOptions = members.map((member) => ({
    value: member.id,
    label: member.name,
  }));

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
      owner_id: "",
    },
  });

  useEffect(() => {
    if (project) {
      reset({
        name: project.name ?? "",
        description: project.description ?? "",
        color: project.color ?? "violet",
        start_date: project.start_date ?? "",
        due_date: project.due_date ?? "",
        status: project.status ?? "planning",
        member_ids: (project.members ?? []).map((member) => member.id),
        owner_id: project.owner_id ?? "",
      });
    }
  }, [project, reset]);

  const selectedColor = watch("color");

  function handleFormSubmit(data) {
    onSubmit({
      name: data.name,
      description: data.description,
      color: data.color,
      start_date: data.start_date,
      due_date: data.due_date,
      status: data.status,
      member_ids: data.member_ids,
      owner_id: data.owner_id,
    });
  }

  return (
    <Dialog
      open={true}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="w-[calc(100%-1rem)] sm:w-125 sm:max-w-125 max-h-[90dvh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit project</DialogTitle>
          <DialogDescription>
            Update the project details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-name">Name</Label>
            <Input id="edit-name" {...register("name")} />

            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              {...register("description")}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Color</Label>

            <div className="flex flex-wrap gap-2">
              {colorNames.map((colorName) => {
                const isSelected = colorName === selectedColor;

                return (
                  <button
                    key={colorName}
                    type="button"
                    aria-label={colorName}
                    onClick={() =>
                      setValue("color", colorName, {
                        shouldValidate: true,
                      })
                    }
                    className={`size-8 rounded-lg ${projectColors[colorName].dot} ${
                      isSelected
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
              <Label htmlFor="edit-start">Start date</Label>
              <Input
                id="edit-start"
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
              <Label htmlFor="edit-due">Due date</Label>
              <Input
                id="edit-due"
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

                <div className="grid grid-cols-1 gap-1 rounded-lg border p-2 sm:grid-cols-2">
                  {members.map((member) => {
                    const isChecked = field.value.includes(member.id);

                    return (
                      <label
                        key={member.id}
                        className={`flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm ${
                          isChecked ? "bg-indigo-500/15 text-indigo-300" : ""
                        }`}
                      >
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            field.onChange(
                              checked
                                ? field.value.concat(member.id)
                                : field.value.filter((id) => id !== member.id),
                            );
                          }}
                        />
                        {member.name}
                      </label>
                    );
                  })}
                </div>

                {errors.member_ids && (
                  <p className="text-sm text-destructive">
                    {errors.member_ids.message}
                  </p>
                )}
              </div>
            )}
          />

          <div className="space-y-2">
            <Label>Project lead</Label>

            <Controller
              name="owner_id"
              control={control}
              render={({ field }) => (
                <Select
                  items={leadOptions}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a lead" />
                  </SelectTrigger>

                  <SelectContent>
                    {leadOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />

            {errors.owner_id && (
              <p className="text-sm text-destructive">
                {errors.owner_id.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
