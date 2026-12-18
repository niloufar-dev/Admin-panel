"use client"
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

export default function OverviewHeader() {
  const role = useDemoRoleStore((state) => state.role);

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center sm:justify-between">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">
          Workspace Overview
        </h1>

        <p className="text-[13px] text-muted-foreground">
          Track projects, tasks, and team activity across your workspace.
        </p>
      </div>

      {role === "admin" && (
        <Link href="/tasks">
          <Button className="w-fit rounded-xl gap-2 text-[13px] font-medium">
            <Plus className="size-3.5" />
            New Task
          </Button>
        </Link>
      )}
    </div>
  );
}
