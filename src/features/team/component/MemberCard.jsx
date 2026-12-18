import { MapPin, Mail } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { memberColors } from "@/lib/color";




export default function MemberCard({ member,onClick }) {
  const stats = [
    { label: "Tasks", value: member.stats.tasks, style: "" },
    { label: "Done", value: member.stats.done, style: "text-emerald-500" },
    { label: "Projects", value: member.stats.projects, style: "" },
  ];

  return (
    <Card onClick={onClick} className="h-full transition hover:-translate-y-0.5">
      <CardContent className="space-y-5">
        
        <div className="flex items-start justify-between">
          <div className="relative">
            <Avatar className="size-14">
              <AvatarFallback
                className={`text-lg font-semibold text-white ${
                  memberColors[member.id] ?? "bg-slate-500"
                }`}
              >
                {member.avatar}
              </AvatarFallback>
            </Avatar>

          
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
              member.role === "admin"
                ? "bg-[#594de6] text-white"
                : "bg-indigo-500/10 text-indigo-400"
            }`}
          >
            {member.role}
          </span>
        </div>

      
        <div>
          <h3 className="text-lg font-semibold">{member.name}</h3>
          <p className="text-muted-foreground">{member.job_title}</p>
        </div>

        
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2 break-all">
            <Mail className="size-4 shrink-0" />
            {member.email}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" />
            {member.location}
          </p>
        </div>

        
        <div className="grid grid-cols-3 border-t pt-4 text-center">
          {stats.map( (stat)=> {
            return (
              <div key={stat.label}>
                <p className={`text-xl font-semibold ${stat.style}`}>
                  {stat.value}
                </p>
                <p className="text-xs tracking-wide text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Productivity</span>
            <span>{member.productivity}%</span>
          </div>
          <Progress
            value={member.productivity}
            aria-label="Productivity"
            className="**:data-[slot=progress-indicator]:bg-[#594de6]"
          />
        </div>
      </CardContent>
    </Card>
  );
}