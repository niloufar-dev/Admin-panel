"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTaskStore } from "@/stores/taskStore";
import { toast } from "sonner";

export default function TaskDelete({ open, onOpenChange, task }) {
  const deleteTask = useTaskStore((state) => state.deleteTask);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="flex gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-500">
            <TriangleAlert className="size-5" />
          </span>

          <div className="space-y-1">
            <DialogTitle>Delete &quot;{task.title}&quot;?</DialogTitle>
            <DialogDescription>
              This will permanently remove the task. This action cannot be
              undone.
            </DialogDescription>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="bg-red-500 text-white hover:bg-red-600"
            onClick={() => {
              deleteTask(task.id);
              toast.success("Task deleted", {
                description: `"${task.title}" has been removed.`,
              });
              onOpenChange(false);
            }}
          >
            Delete task
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
