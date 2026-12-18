"use client";

import { useEffect, useState } from "react";
import { Target, Activity, TrendingUp, Users } from "lucide-react";

import { getAnalyticsData } from "../services/analyticsService";
import {
  getActivityData,
  getPriorityData,
  getProjectProgressData,
  getStats,
  getStatusData,
  getTeamPerformance,
} from "@/utils/analytics";
import StatCard from "./statCards";
import TaskActivityChart from "./TaskActivityChart";
import TasksByStatusChart from "./TasksByStatusChart";
import TasksByPriorityChart from "./TasksByPriorityChart";
import ProjectProgressChart from "./ProjectProgressChart";
import TeamPerformance from "./TeamPerformance";
import WeeklyProductivityChart from "./WeeklyProductivityChart";
import { weeklyProductivity } from "../services/weeklyProductivity";
import Loading from "@/app/Loading";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function load() {
      const result = await getAnalyticsData();
      setData(result);
    }

    load();
  }, []);

  if (data === null) {
    return <Loading />;
  }

  const stats = getStats(data.tasks, data.projects, 7);
  const activityData = getActivityData(data.tasks, 7);
  const statusData = getStatusData(data.tasks);
  const priorityData = getPriorityData(data.tasks);
  const projectProgressData = getProjectProgressData(data.projects);
  const teamData = getTeamPerformance(data.tasks, data.members);


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Analytics</h1>
        <p className="text-muted-foreground">
          Insights across your projects, tasks, and team.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Completion rate"
          value={`${stats.completionRate}%`}
          note={`${stats.done} of ${stats.total} tasks done`}
          icon={Target}
          iconClass="bg-violet-100 text-violet-600"
        />
        <StatCard
          title="Active tasks"
          value={stats.active}
          note={`${stats.activeRate}% of total`}
          icon={Activity}
          iconClass="bg-amber-100 text-amber-600"
        />
        <StatCard
          title="Avg project progress"
          value={`${stats.avgProgress}%`}
          note={`Across ${stats.projectCount} projects`}
          icon={TrendingUp}
          iconClass="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          title="Team throughput"
          value={stats.throughput}
          note="Tasks completed this period"
          noteClass="text-emerald-500"
          icon={Users}
          iconClass="bg-violet-100 text-violet-600"
        />
      </div>

      <TaskActivityChart
        data={activityData}
        desc={"Created vs completed tasks in the most recent week"}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <TasksByStatusChart data={statusData} total={stats.total} />
        <TasksByPriorityChart data={priorityData} />
      </div>
      <ProjectProgressChart data={projectProgressData} />

      <div className="grid gap-4 lg:grid-cols-2">
        <WeeklyProductivityChart data={weeklyProductivity} />
        <TeamPerformance data={teamData} />
      </div>
    </div>
  );
}
