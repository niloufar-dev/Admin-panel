"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  sarah: { label: "Sarah", color: "#594de6" },
  marcus: { label: "Marcus", color: "#10b981" },
  priya: { label: "Priya", color: "#f59e0b" },
  david: { label: "David", color: "#0ea5e9" },
  emma: { label: "Emma", color: "#f43f5e" },
};


export default function WeeklyProductivityChart({ data }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Productivity</CardTitle>
        <CardDescription>Tasks completed per team member over 8 weeks</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-72 w-full">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} width={24} allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />

            <Line type="monotone" dataKey="sarah" stroke="var(--color-sarah)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="marcus" stroke="var(--color-marcus)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="priya" stroke="var(--color-priya)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="david" stroke="var(--color-david)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="emma" stroke="var(--color-emma)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}