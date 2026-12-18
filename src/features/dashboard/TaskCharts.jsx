
"use client";

import {

  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,

} from "recharts";

import { Card, CardContent } from "@/components/ui/card";
import TaskActivityChart from "../analytics/component/TaskActivityChart";


export default function TaskCharts({
  activityData,
  statusData,
  totalTasks,
}) {


  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3 mt-6">


    
      <div className="min-w-0 xl:col-span-2">
        <TaskActivityChart
          data={activityData}
          desc="Created vs completed tasks over the last 14 days of activity"
        />
      </div>
      

      
      <Card className="rounded-2xl shadow-none">
        <CardContent className="p-5">
          <h2 className="font-semibold">Task Status</h2>

          <div className="relative mx-auto mt-5 h-60 w-full max-w-70">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>a
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={2}
                  stroke="none"
                >
                  {statusData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold">
                {totalTasks}
              </span>
              <span className="text-xs text-muted-foreground">
                TOTAL TASKS
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
