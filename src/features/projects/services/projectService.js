import { supabase } from "@/lib/supabase";


export function getProgress(project) {
  if (project.status === "completed") {
    return 100;
  }

  if (project.tasks.length === 0) {
    return 0;
  }

  let doneCount = 0;

  project.tasks.forEach((task)=> {
    if (task.status === "done") {
      doneCount = doneCount + 1;
    }
  });

  return Math.round((doneCount / project.tasks.length) * 100);
}


export async function getProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select(
      "*, lead:members!owner_id(*), project_members(members(*)), tasks(*, assignee:members!assignee_id(*))"
    )
    .order("due_date");

  if (error) {
    throw new Error(error.message);
  }

  const projects = data.map( (item)=> {
    const { project_members, ...project } = item;

    const members = project_members.map( (row)=> {
      return row.members;
    });

    const projectWithMembers = {
      ...project,
      members: members,
    };

    return {
      ...projectWithMembers,
      progress: getProgress(projectWithMembers),
    };
  });

  return projects;
}

export async function getProjectById(id) {
  const { data, error } = await supabase
    .from("projects")
    .select(
      "*, lead:members!owner_id(*), project_members(members(*)), tasks(*, assignee:members!assignee_id(*))"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  const { project_members, ...project } = data;

  const members = project_members.map( (row)=> {
    return row.members;
  });

  const projectWithMembers = {
    ...project,
    members: members,
  };

  return {
    ...projectWithMembers,
    progress: getProgress(projectWithMembers),
  };
}
export async function getMembers() {
  const { data, error } = await supabase
    .from("members")
    .select("*");

  if (error) throw new Error(error.message);

  return data;
}