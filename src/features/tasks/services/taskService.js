import { supabase } from "@/lib/supabase";


export async function getTasks() {
  const { data, error } = await supabase
    .from("tasks")
    .select("*, project:projects(name, color), assignee:members!assignee_id(id, name, avatar)")
    .order("due_date");

  if (error) {
    throw new Error(error.message);
  }

  const tasks = data.map( (task) =>{
    return {
      ...task,
      project_name: task.project ? task.project.name : "",
      project_color: task.project ? task.project.color : "violet",
      assignee_avatar: task.assignee ? task.assignee.avatar : "",
    };
  });

  return tasks;
}