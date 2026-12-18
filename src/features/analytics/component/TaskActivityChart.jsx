"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  created: { label: "Created", color: "#594de6" },
  completed: { label: "Completed", color: "#10b981" },
};

export default function TaskActivityChart({ data,desc }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Activity</CardTitle>
        <CardDescription>
          <CardDescription>
          {desc}
          </CardDescription>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-72 w-full">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="fillCreated" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-created)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-created)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="fillCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-completed)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-completed)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={24}
              allowDecimals={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />

            <Area
              type="monotone"
              dataKey="created"
              stroke="var(--color-created)"
              strokeWidth={2}
              fill="url(#fillCreated)"
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="var(--color-completed)"
              strokeWidth={2}
              fill="url(#fillCompleted)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
