"use client";

import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  value: { label: "Tasks" },
};


export default function TasksByStatusChart({ data, total }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tasks by Status</CardTitle>
        <CardDescription>Distribution across the workflow</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-6 sm:flex-row">
      
        <div className="relative size-44 shrink-0">
          <ChartContainer config={chartConfig} className="size-44">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={2}
                stroke="none"
              />
            </PieChart>
          </ChartContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-semibold">{total}</span>
            <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
              Tasks
            </span>
          </div>
        </div>

        
        <div className="w-full space-y-4">
          {data.map( (item)=> {
            return (
              <div key={item.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    {item.name}
                  </div>
                  <span className="font-medium">
                    {item.value} · {item.percent}%
                  </span>
                </div>

                <div className="h-1.5 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.percent}%`, backgroundColor: item.fill }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}