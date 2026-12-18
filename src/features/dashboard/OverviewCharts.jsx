import { connection } from "next/server";
import { getAnalyticsData } from "@/features/analytics/services/analyticsService";
import { getActivityData } from "@/utils/analytics";
import TaskCharts from "./TaskCharts";

export default async function OverviewCharts() {
  await connection();

  const { tasks } = await getAnalyticsData();

  const activityData = getActivityData(tasks, 14);

  const statusData = [
    {
      name: "Todo",
      value: tasks.filter( (task)=> {
        return task.status === "todo";
      }).length,
      color: "#94a3b8",
    },
    {
      name: "In Progress",
      value: tasks.filter((task)=> {
        return task.status === "in-progress";
      }).length,
      color: "#f59e0b",
    },
    {
      name: "Done",
      value: tasks.filter( (task)=> {
        return task.status === "done";
      }).length,
      color: "#10b981",
    },
  ];

  return (
    <TaskCharts
      activityData={activityData}
      statusData={statusData}
      totalTasks={tasks.length}
    />
  );
}