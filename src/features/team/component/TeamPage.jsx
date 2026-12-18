"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import InviteMemberForm from "./InviteMemberForm";
import MemberCard from "./MemberCard";
import { getVisibleTasks, useTaskStore } from "@/stores/taskStore";
import { getVisibleProjects, useProjectStore } from "@/stores/projectStore";
import MemberProfile from "./MemberProfile";
import { getVisibleMembers, useMemberStore } from "@/stores/memberStore";
import { toast } from "sonner";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

const departmentOptions = [
  { value: "all", label: "All departments" },
  { value: "engineering", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "product", label: "Product" },
  { value: "marketing", label: "Marketing" },
];

export default function TeamPage({ members, tasks, projects }) {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [memberproOpen, setMemberproOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const setTasks = useTaskStore((state) => state.setTasks);
  const setProjects = useProjectStore((state) => state.setProjects);

  const baseTasks = useTaskStore((state) => state.tasks);
  const overrides = useTaskStore((state) => state.overrides);
  const deletedIds = useTaskStore((state) => state.deletedIds);

  const baseProjects = useProjectStore((state) => state.projects);
  const projectOverrides = useProjectStore((state) => state.overrides);
  const deletedProjectIds = useProjectStore((state) => state.deletedIds);

  const setMembers = useMemberStore((state) => state.setMembers);
  const memberOverrides = useMemberStore((state) => state.overrides);
  const deletedMemberIds = useMemberStore((state) => state.deletedIds);
  const deleteMember = useMemberStore((state) => state.deleteMember);

  const role = useDemoRoleStore((state) => state.role);
const isAdmin = role === "admin";

  function handleDeleteMember(member) {
  deleteMember(member.id);
  toast.success(`${member.name} deleted successfully`);
  setMemberproOpen(false);
  setSelectedMember(null);
}
  useEffect(() => {
    setTasks(tasks);
    setProjects(projects);
    setMembers(members);
  }, [tasks, projects, setTasks, setProjects, setMembers]);
  const visibleMembers = getVisibleMembers(
    members,
    memberOverrides,
    deletedMemberIds,
  );

  const visibleProjects = getVisibleProjects(
    baseProjects,
    projectOverrides,
    deletedProjectIds,
  );

  const visibleTasks = getVisibleTasks(baseTasks, overrides, deletedIds);

  const updatedMembers = visibleMembers.map((member) => {
    const memberTasks = visibleTasks.filter((task) => {
      return task.assignee_id === member.id;
    });

    const activeTasks = memberTasks.filter((task) => {
      return task.status === "todo" || task.status === "in-progress";
    });

    const doneTasks = memberTasks.filter((task) => {
      return task.status === "done";
    });

    const memberProjects = visibleProjects.filter((project) => {
      return (project.members ?? []).some((projectMember) => {
        return projectMember.id === member.id;
      });
    });

    return {
      ...member,
      projects: memberProjects,
      stats: {
        tasks: memberTasks.length,
        done: doneTasks.length,
        projects: memberProjects.length,
        active: activeTasks.length,
      },
      productivity:
        memberTasks.length === 0
          ? 0
          : Math.round((doneTasks.length / memberTasks.length) * 100),
    };
  });
  return (
    <main className="space-y-6 p-1 md:p-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Team</h1>
          <p className="text-muted-foreground">
            Manage your team members and their assignments.
          </p>
        </div>

        {isAdmin && (
          <Button
            className="bg-[#594de6] text-white hover:bg-[#4a3fd0] w-full md:w-auto"
            onClick={() => {
              setIsInviteOpen(true);
            }}
          >
            <UserPlus className="size-4" />
            Invite Member
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative sm:w-72">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search team..." className="pl-9" />
          </div>

          <Select items={departmentOptions} defaultValue="all">
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {departmentOptions.map((option) => {
                return (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {updatedMembers.map((member) => {
          return (
            <MemberCard
              key={member.id}
              member={member}
              onClick={() => {
                setSelectedMember(member);
                setMemberproOpen(true);
              }}
            />
          );
        })}
      </div>

      {selectedMember && (
        <MemberProfile
          open={memberproOpen}
          onOpenChange={setMemberproOpen}
          member={selectedMember}
          isAdmin={isAdmin}
          onDelete={handleDeleteMember}
        />
      )}

      {isAdmin && isInviteOpen && (
        <InviteMemberForm open={isInviteOpen} onOpenChange={setIsInviteOpen} />
      )}
    </main>
  );
}
