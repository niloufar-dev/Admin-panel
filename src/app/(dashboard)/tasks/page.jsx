
import { Suspense } from "react";
import { connection } from "next/server";

import { getTasks } from "@/features/tasks/services/taskService";
import TasksPage from "@/features/tasks/component/TaskPage";

import Loading from "@/app/Loading";

async function TaskList() {
  await connection();
  const tasks = await getTasks();
 
  return <TasksPage  tasks={tasks}/>;
}

export default function Page() {
  return (
    <Suspense fallback={<Loading/>}>
      <TaskList />
    </Suspense>
  );
}