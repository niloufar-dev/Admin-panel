"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  value: { label: "Progress (%)" },
};

function shortName(name) {
  if (name.length > 14) {
    return name.slice(0, 10) + "...";
  }

  return name;
}


export default function ProjectProgressChart({ data }) {

  const height = Math.max(220, data.length * 47);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Progress</CardTitle>
        <CardDescription>
          Completion rate across all active projects
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div style={{ height: height }}>
          <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart data={data} layout="vertical">
              <CartesianGrid horizontal={false} strokeDasharray="3 3" />
              <XAxis
                type="number"
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={ (value) =>{
                  return `${value}%`;
                }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tickFormatter={shortName}
                tickLine={false}
                axisLine={false}
                width={110}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" radius={6} barSize={18} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
