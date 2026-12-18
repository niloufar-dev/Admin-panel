import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { memberColors } from "@/lib/color";
import { Progress } from "@/components/ui/progress";


export default function TeamPerformance({ data }) {
    
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Performance</CardTitle>
        <CardDescription>
          Completed tasks and current productivity
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        {data.map((member, index) => {
          return (
            <div
              key={member.id}
              className="flex items-center gap-4 rounded-xl border px-3 py-3"
            >
              <span className="w-4 text-xs text-muted-foreground">
                {index + 1}
              </span>

              <Avatar className="size-8">
                <AvatarFallback
                  className={`${memberColors[member.id] ?? "bg-slate-500"} text-[10px] font-semibold text-white`}
                >
                  {member.avatar}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">
                  {member.completed} completed · {member.assigned} assigned
                </p>
              </div>

              <div className="hidden w-28 sm:block">
                <Progress
                  value={member.productivity}
                  className="**:data-[slot=progress-indicator]:bg-[#594de6]"
                />
              </div>

              <span className="w-10 text-right text-xs font-medium">
                {member.productivity}%
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
