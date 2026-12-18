import { createClient } from "@supabase/supabase-js";
import {
  teamMembers,
  projects,
  tasks,
  recentActivities,
  calendarEvents,
}from '../src/data/mockData.js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);


const toSnake = (row) =>
  Object.fromEntries(
    Object.entries(row).map(([key, value]) => [
      key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`),
      value,
    ])
  );

async function insert(table, rows) {
  
  const { error } = await supabase
    .from(table)
    .upsert(rows.map(toSnake), { defaultToNull: false });

  if (error) throw new Error(`${table}: ${error.message}`);
  console.log(`✔ ${table}: ${rows.length}`);
}


await insert("members", teamMembers);


await insert(
  "projects",
  projects.map(({ memberIds, progress, ...project }) => project)
);

await insert(
  "project_members",
  projects.flatMap((project) =>
    project.memberIds.map((memberId) => ({ projectId: project.id, memberId }))
  )
);

await insert("tasks", tasks);
await insert("activities", recentActivities);
await insert("calendar_events", calendarEvents);