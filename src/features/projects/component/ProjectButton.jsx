"use client";
import { Button } from "@/components/ui/button";
import { useProjectStore } from "@/stores/projectStore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import ProjectEditForm from "./ProjectEditForm";
import { toast } from "sonner";

export default function ProjectButton({ projectId, project, members, role }) {
  const deleteProject = useProjectStore((state) => state.deleteProject);
  const updateProject = useProjectStore((state) => state.updateProject);
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const handleDelete = () => {
    deleteProject(projectId);
    router.push("/projects");
  };

  const handleUpdate = (formData) => {
    const selectedMembers = members.filter((member) =>
      formData.member_ids.includes(member.id),
    );

    const updatedProject = {
      ...project,
      ...formData,
      members: selectedMembers,
      lead: members.find((member) => member.id === formData.owner_id) ?? null,
    };

    updateProject(updatedProject);

    toast.success("Project updated", {
      description: `"${updatedProject.name}" has been updated.`,
    });

    setIsEditOpen(false);
  };
  return (
    <>
      {role === "admin" && (
        <div className="flex w-full gap-2 sm:w-auto mt-8 md:mt-0">
          <Button
            variant="outline"
            onClick={() => setIsEditOpen(true)}
            className="flex-1 sm:flex-none"
          >
            <Pencil className="size-4" />
            Edit
          </Button>

          <Button
            variant="outline"
            onClick={() => setIsDeleteOpen(true)}
            className="flex-1 sm:flex-none text-red-500"
          >
            <Trash2 className="size-4" />
            Delete
          </Button>
        </div>
      )}

      {isEditOpen && (
        <ProjectEditForm
          project={project}
          members={members}
          onClose={() => setIsEditOpen(false)}
          onSubmit={handleUpdate}
        />
      )}
      {isDeleteOpen && (
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent className="p-8 ">
            <DialogHeader>
              <DialogTitle>Delete "{project.name}"?</DialogTitle>

              <DialogDescription>
                This will permanently remove the project and all of its tasks.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </Button>

              <Button
                className="bg-red-500 text-white hover:bg-red-600"
                onClick={handleDelete}
              >
                Delete project
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
