"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProjectCard from "./ProjectCard";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";
import { getVisibleMembers, useMemberStore } from "@/stores/memberStore";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "planning", label: "Planning" },
  { value: "on-hold", label: "On Hold" },
];

const sortOptions = [
  { value: "due", label: "Due date (soonest)" },
  { value: "progress", label: "Progress (highest)" },
  { value: "name", label: "Name (A-Z)" },
];

export default function ProjectsView({projects}) {
 
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("due");

  const Members = useMemberStore((state) => state.members);
const MemberOverrides = useMemberStore((state) => state.overrides);
const deletedMember = useMemberStore((state) => state.deletedIds);

const visibleMembers = getVisibleMembers(
  Members,
  MemberOverrides,
  deletedMember,
);

const role = useDemoRoleStore((state) => state.role);

const currentMember = visibleMembers.find((member)=> {
  return member.name === "Sarah Chen";
});

  const roleProjects =
  role === "member"
    ? projects.filter(function (project) {
        return project.members?.some(function (member) {
          return member.id === currentMember?.id;
        });
      })
    : projects;
  const visibleProjects = roleProjects.filter((project)=>{
    const matchesSearch = project.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = status === "all" || project.status === status;

    return matchesSearch && matchesStatus;
  });

  
  visibleProjects.sort((a, b)=>{
    if (sort === "progress") {
      return b.progress - a.progress;
    }

    if (sort === "name") {
      return a.name.localeCompare(b.name);
    }
    const dateA = a.due_date ?? "9999";
    const dateB = b.due_date ?? "9999";

    return dateA.localeCompare(dateB);
    
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={ (e) =>{
              setSearch(e.target.value);
            }}
            placeholder="Search projects..."
            className="pl-9"
          />
        </div>

        <Select items={statusOptions} value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((option)=>{
              return (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <Select items={sortOptions} value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option)=>{
              return (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {visibleProjects.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          No projects found.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {visibleProjects.map((project)=>{
          return <ProjectCard key={project.id} project={project} />;
        })}
      </div>
    </div>
  );
}