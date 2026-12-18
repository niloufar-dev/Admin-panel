import { connection } from "next/server";
import { CircleCheck, Pencil, Plus, RefreshCw, UserPlus } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/lib/supabase";
import { projectColors } from "@/lib/color";

const types = {
  completed: { icon: CircleCheck, style: "bg-emerald-500/10 text-emerald-500" },
  created: { icon: Plus, style: "bg-indigo-500/10 text-indigo-500" },
  updated: { icon: Pencil, style: "bg-sky-500/10 text-sky-500" },
  status_changed: { icon: RefreshCw, style: "bg-amber-500/10 text-amber-500" },
  invited: { icon: UserPlus, style: "bg-pink-500/10 text-pink-500" },
};

export default async function RecentActivity() {
  await connection();

  const result = await supabase
    .from("activities")
    .select(
      "id, action, description, created_at, user:members!user_id(name), project:projects(name, color)"
    )
    .order("created_at", { ascending: false });

  if (result.error) {
    throw result.error;
  }

  const activities = result.data;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-110 pr-4">
          <ul>
            {activities.map( (activity)=> {
              const type = types[activity.action] ?? types.updated;
              const Icon = type.icon;

              const date = new Date(activity.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });

              return (
                <li key={activity.id} className="group relative flex gap-4 pb-6 last:pb-0">
                
                  <span className="absolute top-10 bottom-0 left-5 w-px bg-border group-last:hidden" />

                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full ${type.style}`}
                  >
                    <Icon className="size-5" />
                  </span>

                  <div className="min-w-0 space-y-1">
                    <p className="leading-snug">
                      {activity.user?.name}{" "}
                      <span className="text-muted-foreground">{activity.description}</span>
                    </p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {activity.project && (
                        <>
                          <span
                            className={`size-2 rounded-full ${projectColors[activity.project.color]?.dot ?? "bg-slate-500"}`}
                          />
                          <span>{activity.project.name}</span>
                          <span>·</span>
                        </>
                      )}
                      <span>{date}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}