import { supabase } from "@/lib/supabase";

export async function getCalendarEvents() {
  const { data, error } = await supabase
    .from("calendar_events")
    .select(
      `
      id,
      title,
      type,
      date,
      start_time,
      task_id,
      project_id,
      attendee_ids,
      task:tasks (
        id,
        title,
        description,
        status,
        priority,
        assignee_id
      ),
      project:projects (
        id,
        name,
        description,
        status,
        priority,
        due_date
      )
    `,
    )
    .order("date", { ascending: true });

  if (error) {
    throw error;
  }

const memberIds = data.flatMap((event) => {
  if (event.type === "meeting") {
    return event.attendee_ids;
  }

  if (event.type === "task" && event.task?.assignee_id) {
    return [event.task.assignee_id];
  }

  return [];
});

const uniqueMemberIds = [...new Set(memberIds)];

  const { data: members, error: membersError } = await supabase
    .from("members")
    .select("id, name, avatar")
    .in("id", uniqueMemberIds);

  if (membersError) {
    throw membersError;
  }


return data.map((event) => {
  return {
    ...event,

    attendees:
      event.type === "meeting"
        ? members.filter((member) =>
            event.attendee_ids.includes(member.id)
          )
        : [],

    assignee:
      event.type === "task"
        ? members.find(
            (member) => member.id === event.task?.assignee_id
          )
        : null,
  };
});


}
