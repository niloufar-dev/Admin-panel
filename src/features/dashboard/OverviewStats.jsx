import {
  FolderKanban,
  ListTodo,
  Clock3,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { getProjects} from "../projects/services/projectService";




import { Card, CardContent } from "@/components/ui/card";
import { getTasks } from "../tasks/services/taskService";
import { connection } from "next/server";

export default async function OverviewStats() {
     await connection()
const projects=await getProjects()
const tasks=await getTasks()
const inProgress=tasks.filter((task)=>{
    return task.status =='in-progress'
})
const active=projects.filter((p)=>{
    return p.status =='active'
})
const done=tasks.filter((task)=>{
    return task.status =='done'
})
const completionRate = tasks.length
  ? Math.round((done.length / tasks.length) * 100)
  : 0;

  const inProgressRate = tasks.length
  ? Math.round((inProgress.length / tasks.length) * 100)
  : 0;
    const now = new Date();

    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
  const completedThisWeek = tasks.filter((task) => {
  const completedDate = new Date(task.completedAt);

  return (
    task.status === "done" &&
    completedDate >= weekStart &&
    completedDate <= now
  );
}).length;
console.log(projects);
const cards = [
  {
    title: "Total Projects",
    value: projects.length,
    description:active.length+' '+ "active",
    icon: FolderKanban,
     iconColor: "text-blue-600",
    iconBg: "bg-blue-100 dark:bg-blue-950"
  },
  {
    title: "Total Tasks",
    value: tasks.length,
    description: inProgress.length+' '+"in progress",
    icon: ListTodo,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100 dark:bg-purple-950",
  },
  {
    title: "In Progress",
    value: inProgress.length,
    description: inProgressRate+'%'+' '+"Of total tasks",
    icon: Clock3,
     iconColor: "text-orange-600",
    iconBg: "bg-orange-100 dark:bg-orange-950",
  },
  {
    title: "Completed",
    value:done.length,
    description:completedThisWeek+' '+ "Completed this week",
    icon: CheckCircle2,
      iconColor: "text-green-600",
    iconBg: "bg-green-100 dark:bg-green-950",
  },
  {
    title: "Completion Rate",
    value: completionRate+"%",
    description: "Overall completion",
    icon: TrendingUp,
    iconColor: "text-pink-600",
    iconBg: "bg-pink-100 dark:bg-pink-950",
  },
];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5 mt-8">
        {cards.map((card)=>{
            return(
            <Card key={card.title} className="rounded-2xl shadow-none">
        <CardContent>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {card.title}
            </p>
            <div className={`p-2 rounded-lg ${card.iconBg}`}>
              <card.icon className={`size-5 ${card.iconColor}`} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-semibold">{card.value}</h2>

          <p className="mt-2 text-xs text-muted-foreground">
            {card.description}
          </p>
        </CardContent>
      </Card>
            )
        })}

     
    </div>
  );
}
