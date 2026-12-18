"use client";

import { useEffect, useState } from "react";
import ProjectsView from "@/features/projects/component/ProjectsView";
import {
  getMembers,
  getProjects,
} from "@/features/projects/services/projectService";
import { getVisibleProjects, useProjectStore } from "@/stores/projectStore";
import Loading from "@/app/Loading";
import NewProjectForm from "@/features/projects/component/NewProjectForm";
import { getVisibleMembers, useMemberStore } from "@/stores/memberStore";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

export default function ProjectsPage() {
  const projects = useProjectStore((state) => state.projects);
  const setProjects = useProjectStore((state) => state.setProjects);
  const overrides = useProjectStore((state) => state.overrides);
  const deletedIds = useProjectStore((state) => state.deletedIds);

  const setMembers = useMemberStore((state) => state.setMembers);
  const Members = useMemberStore((state) => state.members);
  const MemberOverrides = useMemberStore((state) => state.overrides);
  const deletedMember = useMemberStore((state) => state.deletedIds);

  const role = useDemoRoleStore((state) => state.role);
  const [loading, setLoading] = useState(true);


    const visibleMembers=getVisibleMembers( Members,MemberOverrides,deletedMember)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        const membersdata = await getMembers();

        setProjects(data);
        setMembers(membersdata);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [setProjects,setMembers]);

  return (
    <main className="space-y-6 p-6">
      <div className=" flex flex-col md:flex-row md:justify-between justify-start md:items-center items-start gap-3">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground text-[15px] py-2">
            Plan, track, and ship your team&apos;s work.
          </p>
        </div>
        <NewProjectForm members={visibleMembers} role={role} />
      </div>

      {loading ? (
        <Loading />
      ) : (
        <ProjectsView
          projects={getVisibleProjects(projects, overrides, deletedIds)}
        />
      )}
    </main>
  );
}
