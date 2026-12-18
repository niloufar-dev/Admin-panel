import { projectColors } from "@/lib/color";


export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


export function parseDate(dateString) {
  const parts = dateString.split("-");

  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}



export function getLatestDate(tasks) {
  let latest = "";

  tasks.forEach((task)=> {
    if (task.created_at > latest) {
      latest = task.created_at;
    }

    if (task.completed_at !== null && task.completed_at > latest) {
      latest = task.completed_at;
    }
  });

  if (latest === "") {
    return new Date();
  }

  return parseDate(latest);
}


export function daysBefore(endDate, days) {
  const date = new Date(endDate);
  date.setDate(date.getDate() - days);

  return date;
}


export function getStats(tasks, projects, days) {
  const total = tasks.length;

  const done = tasks.filter((task)=> {
    return task.status === "done";
  }).length;

  const active = tasks.filter( (task)=> {
    return task.status === "in-progress";
  }).length;

  let completionRate = 0;
  let activeRate = 0;

  if (total > 0) {
    completionRate = Math.round((done / total) * 100);
    activeRate = Math.round((active / total) * 100);
  }

  let progressSum = 0;

  projects.forEach((project)=> {
    progressSum = progressSum + project.progress;
  });

  let avgProgress = 0;

  if (projects.length > 0) {
    avgProgress = Math.round(progressSum / projects.length);
  }


  const endDate = getLatestDate(tasks);
  const startDate = toDateString(daysBefore(endDate, days - 1));

  const throughput = tasks.filter((task)=> {
    return task.completed_at !== null && task.completed_at >= startDate;
  }).length;

  return {
    total: total,
    done: done,
    completionRate: completionRate,
    active: active,
    activeRate: activeRate,
    avgProgress: avgProgress,
    projectCount: projects.length,
    throughput: throughput,
  };
}


export function getActivityData(tasks, days) {
  const result = [];
  const endDate = getLatestDate(tasks);


  for (let i = days - 1; i >= 0; i--) {
    const date = daysBefore(endDate, i);
    const dateString = toDateString(date);

    const created = tasks.filter((task)=> {
      return task.created_at === dateString;
    }).length;

    const completed = tasks.filter((task)=> {
      return task.completed_at === dateString;
    }).length;

    result.push({
      label: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "numeric",
        day: "numeric",
      }),
      created: created,
      completed: completed,
    });
  }

  return result;
}


export function getStatusData(tasks) {
  const list = [
    { key: "todo", name: "Todo", color: "#94a3b8" },
    { key: "in-progress", name: "In Progress", color: "#f59e0b" },
    { key: "done", name: "Done", color: "#10b981" },
  ];

  return list.map((item)=> {
    const value = tasks.filter((task)=> {
      return task.status === item.key;
    }).length;

    let percent = 0;

    if (tasks.length > 0) {
      percent = Math.round((value / tasks.length) * 100);
    }

    return {
      name: item.name,
      value: value,
      percent: percent,
      fill: item.color,
    };
  });
}


export function getPriorityData(tasks) {
  const list = [
    { key: "low", name: "Low", color: "#0ea5e9" },
    { key: "medium", name: "Medium", color: "#f59e0b" },
    { key: "high", name: "High", color: "#f43f5e" },
  ];

  return list.map((item)=> {
    const value = tasks.filter((task)=> {
      return task.priority === item.key;
    }).length;

    return {
      name: item.name,
      value: value,
      fill: item.color,
    };
  });
}

const projectHex = {
  violet: "#8b5cf6",
  blue: "#3b82f6",
  amber: "#f59e0b",
  cyan: "#06b6d4",
  pink: "#ec4899",
  orange: "#f97316",
  emerald: "#10b981",
  rose: "#f43f5e",
  sky: "#0ea5e9",
  indigo: "#6366f1",
  fuchsia: "#d946ef",
  teal: "#14b8a6",
  lime: "#84cc16",
};


export function getProjectProgressData(projects) {
  const list = projects.map( (project) =>{
    const color = projectColors[project.color];

    return {
      id: project.id,
      name: project.name,
      value: project.progress,
      progress: project.progress,
      color: project.color,
      fill: color ? color.hex : "#94a3b8",
      team: project.members.slice(0, 3),
      extra: Math.max(0, project.members.length - 3),
    };
  });

  list.sort(function (a, b) {
    return b.value - a.value;
  });

  return list;
}


export function getTeamPerformance(tasks, members) {
  const list = members.map((member)=> {
    const memberTasks = tasks.filter((task)=> {
      return task.assignee_id === member.id;
    });

    const completed = memberTasks.filter( (task)=> {
      return task.status === "done";
    }).length;

    return {
      id: member.id,
      name: member.name,
      avatar: member.avatar,
      completed: completed,
      assigned: memberTasks.length,
      productivity: member.productivity,
    };
  });


  list.sort( (a, b)=> {
    return b.completed - a.completed;
  });

  return list;
}

const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export function getUpcomingDeadlines(tasks) {
  const anchor = getLatestDate(tasks);

  return tasks
    .filter((task)=> {
      return task.status !== "done" && task.due_date !== null;
    })
    .sort(function (a, b) {
      return a.due_date.localeCompare(b.due_date);
    })
    .slice(0, 6)
    .map((task)=> {
      const dueDate = parseDate(task.due_date);
      const days = Math.round((dueDate - anchor) / 86400000);

      let state = "later";
      let label = `${days}d left`;

      if (days < 0) {
        state = "overdue";
        label = `${Math.abs(days)}d overdue`;
      } else if (days === 0) {
        state = "today";
        label = "Today";
      } else if (days <= 2) {
        state = "soon";
      }

      return {
        id: task.id,
        title: task.title,
        month: monthNames[dueDate.getMonth()],
        day: String(dueDate.getDate()),
        project: task.project,
        priority: task.priority,
        state: state,
        label: label,
      };
    });
}


export function getRecentTasks(tasks) {
  const anchor = getLatestDate(tasks);

  return [...tasks]
    .sort(function (a, b) {
      return b.created_at.localeCompare(a.created_at);
    })
    .slice(0, 5)
    .map((task)=> {
      const days = Math.round((anchor - parseDate(task.created_at)) / 86400000);

      let timeLabel = "Today";

      if (days > 0) {
        timeLabel = `${days}d ago`;
      }

      return {
        id: task.id,
        title: task.title,
        timeLabel: timeLabel,
        project: task.project,
        assignee: task.assignee,
        priority: task.priority,
        status: task.status,
      };
    });
}