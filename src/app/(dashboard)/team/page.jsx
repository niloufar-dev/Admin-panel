import { Suspense } from "react";
import { connection } from "next/server";

import { getMembers } from "@/features/team/services/memberService";
import { getTasks } from "@/features/tasks/services/taskService";
import { getProjects } from "@/features/projects/services/projectService";

import TeamPage from "@/features/team/component/TeamPage";
import Loading from "@/app/Loading";

async function TeamList() {
  await connection();

  const members = await getMembers();
  const tasks = await getTasks();
  const projects = await getProjects();

  

  return (
    <TeamPage
      members={members}
      tasks={tasks}
      projects={projects}
      
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <TeamList />
    </Suspense>
  );
}