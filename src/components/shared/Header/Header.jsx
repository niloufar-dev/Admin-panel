"use client";
import { Bell, Search, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import ThemeToggle from "../ThemeProvider/ThemeToggle";
import SearchResult, { SearchTrigger } from "../Search/SearchResult";
import { useEffect, useState } from "react";
import { getVisibleProjects, useProjectStore } from "@/stores/projectStore";

import { getVisibleTasks, useTaskStore } from "@/stores/taskStore";
import { usePathname, useRouter } from "next/navigation";
import { getProjects } from "@/features/projects/services/projectService";
import { getTasks } from "@/features/tasks/services/taskService";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  const projects = useProjectStore((state) => state.projects);
  const overrides = useProjectStore((state) => state.overrides);
  const deletedIds = useProjectStore((state) => state.deletedIds);
  const setProjects = useProjectStore((state) => state.setProjects);

  const taskOverrides = useTaskStore((state) => state.overrides);
  const deletedTaskIds = useTaskStore((state) => state.deletedIds);
  const baseTasks = useTaskStore((state) => state.tasks);
  const setTasks = useTaskStore((state) => state.setTasks);

  const role = useDemoRoleStore(function (state) {
    return state.role;
  });

  const userName = role === "member" ? "Sarah Chen" : "Alex Morgan";

  const initials = role === "member" ? "SC" : "AM";

  const roleLabel = role === "member" ? "Member" : "Admin";

  const router = useRouter();

  const pathname = usePathname();

const pageTitles = {
  "/overview": "Overview",
  "/projects": "Projects",
  "/tasks": "Tasks",
  "/team": "Team",
  "/calendar": "Calendar",
  "/analytics": "Analytics",
};

const title = pathname.startsWith("/projects/")
  ? "Project Details"
  : pageTitles[pathname] || "TaskFlow";

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        const Tasksdata = await getTasks();

        setProjects(data);
        setTasks(Tasksdata);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    }

    fetchProjects();
  }, [setProjects, setTasks]);

  return (
    <header className="sticky top-0 z-10 flex h-16.5 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur sm:gap-3 sm:px-4 lg:px-8">
      <SidebarTrigger className="shrink-0 md:hidden" />

      <div className="min-w-0 leading-tight">
        <p className="hidden text-[13px] text-muted-foreground sm:block">
          TaskFlow
        </p>
        <h1 className="truncate text-lg font-semibold sm:text-md">{title}</h1>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-4">
        <div className="relative hidden w-72 lg:block xl:w-80">
          <SearchTrigger
            onClick={() => {
              setSearchOpen(true);
            }}
          />
          {searchOpen && (
            <SearchResult
              open={searchOpen}
              onOpenChange={setSearchOpen}
              projects={getVisibleProjects(projects, overrides, deletedIds)}
              tasks={getVisibleTasks(baseTasks, taskOverrides, deletedTaskIds)}
              onSelect={(type, item) => {
                setSearchOpen(false);

                if (type === "project") {
                  router.push(`/projects/${item.id}`);
                }

                if (type === "task") {
                  router.push("/tasks");
                }
              }}
            />
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Search"
          onClick={function () {
            setSearchOpen(true);
          }}
        >
          <Search className="size-4" />
        </Button>

        <ThemeToggle />

        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-500 text-[13px] text-white">
            {initials}
          </div>

          <div className="hidden leading-tight xl:block">
            <p className="text-xs font-semibold">{userName}</p>
            <p className="text-[12px] text-muted-foreground">{roleLabel}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
