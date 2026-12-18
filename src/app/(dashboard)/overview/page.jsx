import OverviewCharts from "@/features/dashboard/OverviewCharts";
import OverviewHeader from "@/features/dashboard/OverviewHeader";
import OverviewStats from "@/features/dashboard/OverviewStats";
import ProjectProgress from "@/features/dashboard/ProjectProgress";
import RecentActivity from "@/features/dashboard/RecentActivity";
import React, { Suspense } from "react";
import Loading from "../../Loading";
import { getProjectProgressData, getRecentTasks, getUpcomingDeadlines } from "@/utils/analytics";
import { connection } from "next/server";
import { getAnalyticsData } from "@/features/analytics/services/analyticsService";
import RecentTasks from "@/features/dashboard/RecentTasks";
import UpcomingDeadlines from "@/features/dashboard/UpcomingDeadlines";

async function TopProjects() {
  await connection();

  const { projects } = await getAnalyticsData();

  const topProjects = getProjectProgressData(
    projects.filter(function (project) {
      return project.status !== "planning";
    }),
  ).slice(0, 5);

  return <ProjectProgress projects={topProjects} className="lg:col-span-2" />;
}

async function TasksLists() {


  const { tasks } = await getAnalyticsData();
  console.log(tasks);
  

  return (
    <>
      <UpcomingDeadlines items={getUpcomingDeadlines(tasks)} />
      <RecentTasks items={getRecentTasks(tasks)} />
    </>
  );
}

export default function page() {

  return (
    <>
      <Suspense>
        <OverviewHeader />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <OverviewStats />
        <OverviewCharts />
      </Suspense>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-3">
        <Suspense
          fallback={
            <div className="lg:col-span-2">
              <Loading />
            </div>
          }
        >
          <TopProjects />
          
        </Suspense>

        <Suspense fallback={<Loading />}>
          <RecentActivity />
        </Suspense>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
  <Suspense
    fallback={
      <div className="lg:col-span-2">
        <Loading />
      </div>
    }
  >
    <TasksLists />
  </Suspense>
</div>
    </>
  );
}
