import { supabase } from "@/lib/supabase";
import { getProjects } from "@/features/projects/services/projectService";

export async function getAnalyticsData() {
  const tasksResult = await supabase
    .from("tasks")
    .select(
      "id, title, status, priority, project_id, assignee_id, due_date, created_at, completed_at, project:projects(name, color), assignee:members!assignee_id(id, avatar)",
    );

  if (tasksResult.error) {
    throw tasksResult.error;
  }

  const membersResult = await supabase
    .from("members")
    .select("id, name, avatar, productivity")
    .order("id");

  if (membersResult.error) {
    throw membersResult.error;
  }

  const projects = await getProjects();

  const activitiesResult = await supabase
    .from("activities")
    .select(
      "id, action, description, created_at, user:members!user_id(name), project:projects(name, color)",
    )
    .order("created_at", { ascending: false });

  if (activitiesResult.error) {
    throw activitiesResult.error;
  }

  return {
    tasks: tasksResult.data,
    members: membersResult.data,
    projects: projects,
    activities: activitiesResult.data,
  };
}
