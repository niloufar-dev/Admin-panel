export const currentUserId = "user-1";

export const teamMembers = [
  { id: "user-1", name: "Alex Morgan", email: "alex.morgan@taskflow.app", role: "admin", jobTitle: "Product Lead", location: "San Francisco, CA", productivity: 92, avatar: "AM", joinedAt: "2025-02-10" },
  { id: "user-2", name: "Sarah Chen", email: "sarah.chen@taskflow.app", role: "member", jobTitle: "Senior Engineer", location: "Seattle, WA", productivity: 88, avatar: "SC", joinedAt: "2025-03-14" },
  { id: "user-3", name: "Marcus Reed", email: "marcus.reed@taskflow.app", role: "member", jobTitle: "UX Designer", location: "Austin, TX", productivity: 84, avatar: "MR", joinedAt: "2025-04-02" },
  { id: "user-4", name: "Priya Patel", email: "priya.patel@taskflow.app", role: "member", jobTitle: "Frontend Engineer", location: "Remote, IN", productivity: 90, avatar: "PP", joinedAt: "2025-04-21" },
  { id: "user-5", name: "David Kim", email: "david.kim@taskflow.app", role: "member", jobTitle: "Backend Engineer", location: "Brooklyn, NY", productivity: 81, avatar: "DK", joinedAt: "2025-05-08" },
  { id: "user-6", name: "Emma Wilson", email: "emma.wilson@taskflow.app", role: "member", jobTitle: "QA Engineer", location: "Portland, OR", productivity: 86, avatar: "EW", joinedAt: "2025-06-17" },
  { id: "user-7", name: "Liam Garcia", email: "liam.garcia@taskflow.app", role: "member", jobTitle: "Marketing Manager", location: "Chicago, IL", productivity: 78, avatar: "LG", joinedAt: "2025-07-01" },
];

export const projects = [
  { id: "project-1", name: "Onboarding Revamp", description: "Redesign the user onboarding experience to help new customers reach value faster.", status: "completed", priority: "high", progress: 100, startDate: "2026-10-20", dueDate: "2026-12-04", ownerId: "user-1", memberIds: ["user-3", "user-4", "user-6"], color: "violet", tags: ["UX", "Product"] },
  { id: "project-2", name: "Design System 2.0", description: "Build a consistent and accessible component library for all TaskFlow products.", status: "active", priority: "high", progress: 33, startDate: "2026-11-10", dueDate: "2026-12-19", ownerId: "user-3", memberIds: ["user-3", "user-4", "user-6"], color: "blue", tags: ["Design", "Frontend"] },
  { id: "project-3", name: "Billing System Overhaul", description: "Modernize invoices, refunds, and payment event handling.", status: "active", priority: "high", progress: 25, startDate: "2026-11-15", dueDate: "2026-12-31", ownerId: "user-5", memberIds: ["user-5", "user-2", "user-6"], color: "amber", tags: ["Backend", "Payments"] },
  { id: "project-4", name: "Third-party Integrations", description: "Connect TaskFlow with the tools teams already use, starting with Slack and Jira.", status: "active", priority: "medium", progress: 25, startDate: "2026-11-18", dueDate: "2026-12-20", ownerId: "user-5", memberIds: ["user-5", "user-2", "user-4"], color: "cyan", tags: ["API", "Integrations"] },
  { id: "project-5", name: "Mobile App Redesign", description: "Improve mobile navigation, offline support, and the overall app experience.", status: "active", priority: "high", progress: 20, startDate: "2026-11-20", dueDate: "2027-01-12", ownerId: "user-1", memberIds: ["user-1", "user-2", "user-3", "user-4"], color: "pink", tags: ["Mobile", "UX"] },
  { id: "project-6", name: "Q1 Marketing Campaign", description: "Prepare the launch campaign, landing page, webinar, and paid social assets for Q1.", status: "planning", priority: "medium", progress: 0, startDate: "2026-12-01", dueDate: "2027-01-20", ownerId: "user-7", memberIds: ["user-7", "user-3", "user-1"], color: "orange", tags: ["Marketing", "Campaign"] },
  { id: "project-7", name: "Security Audit & SSO", description: "Close security findings and improve enterprise authentication with SSO.", status: "planning", priority: "high", progress: 0, startDate: "2026-12-01", dueDate: "2027-01-08", ownerId: "user-2", memberIds: ["user-2", "user-5", "user-6"], color: "emerald", tags: ["Security", "Enterprise"] },
];

export const tasks = [
  { id: "task-1", title: "Accessibility audit of Button", description: "Review keyboard navigation, focus states, and screen-reader labels.", projectId: "project-2", assigneeId: "user-3", status: "done", priority: "high", startDate: "2026-12-01", dueDate: "2026-12-04", createdAt: "2026-11-25", completedAt: "2026-12-04", tags: ["Accessibility", "Design System"] },
  { id: "task-2", title: "Tokenize color primitives", description: "Create semantic color tokens and document their usage across themes.", projectId: "project-2", assigneeId: "user-4", status: "in-progress", priority: "medium", startDate: "2026-12-05", dueDate: "2026-12-09", createdAt: "2026-11-28", completedAt: null, tags: ["Tokens", "Frontend"] },
  { id: "task-3", title: "Document Dialog patterns", description: "Write usage guidelines and examples for dialogs, drawers, and confirmation flows.", projectId: "project-2", assigneeId: "user-6", status: "todo", priority: "low", startDate: "2026-12-12", dueDate: "2026-12-16", createdAt: "2026-12-02", completedAt: null, tags: ["Documentation"] },
  { id: "task-4", title: "Migrate invoices to new schema", description: "Move existing invoice records to the updated billing schema.", projectId: "project-3", assigneeId: "user-5", status: "in-progress", priority: "high", startDate: "2026-12-03", dueDate: "2026-12-07", createdAt: "2026-11-22", completedAt: null, tags: ["Database", "Invoices"] },
  { id: "task-5", title: "Webhook for charge events", description: "Implement webhook handling for successful and failed charge events.", projectId: "project-3", assigneeId: "user-5", status: "done", priority: "high", startDate: "2026-11-27", dueDate: "2026-12-02", createdAt: "2026-11-18", completedAt: "2026-12-02", tags: ["API", "Webhook"] },
  { id: "task-6", title: "Refund flow QA pass", description: "Run regression tests for full and partial refunds.", projectId: "project-3", assigneeId: "user-6", status: "todo", priority: "medium", startDate: "2026-12-09", dueDate: "2026-12-12", createdAt: "2026-12-01", completedAt: null, tags: ["QA", "Payments"] },
  { id: "task-7", title: "Slack OAuth flow", description: "Complete the OAuth authorization flow and handle token refresh securely.", projectId: "project-4", assigneeId: "user-2", status: "in-progress", priority: "high", startDate: "2026-12-04", dueDate: "2026-12-08", createdAt: "2026-11-24", completedAt: null, tags: ["Slack", "OAuth"] },
  { id: "task-8", title: "Webhook dashboard UI", description: "Create a dashboard view for webhook delivery history and retry actions.", projectId: "project-4", assigneeId: "user-4", status: "todo", priority: "medium", startDate: "2026-12-12", dueDate: "2026-12-20", createdAt: "2026-12-04", completedAt: null, tags: ["UI", "Webhook"] },
  { id: "task-9", title: "Jira integration spike", description: "Validate the Jira API approach and document integration requirements.", projectId: "project-4", assigneeId: "user-2", status: "done", priority: "low", startDate: "2026-11-28", dueDate: "2026-12-01", createdAt: "2026-11-20", completedAt: "2026-12-01", tags: ["Jira", "Research"] },
  { id: "task-10", title: "Wireframe onboarding screens", description: "Prepare low-fidelity wireframes for the revised mobile onboarding journey.", projectId: "project-5", assigneeId: "user-3", status: "in-progress", priority: "medium", startDate: "2026-12-05", dueDate: "2026-12-08", createdAt: "2026-11-29", completedAt: null, tags: ["Wireframe", "Mobile"] },
  { id: "task-11", title: "Define mobile app IA", description: "Map the mobile information architecture and validate navigation.", projectId: "project-5", assigneeId: "user-1", status: "done", priority: "medium", startDate: "2026-11-25", dueDate: "2026-11-29", createdAt: "2026-11-18", completedAt: "2026-11-29", tags: ["Planning", "Mobile"] },
  { id: "task-12", title: "Build offline sync prototype", description: "Prototype local changes and background synchronization for offline use.", projectId: "project-5", assigneeId: "user-2", status: "todo", priority: "high", startDate: "2026-12-08", dueDate: "2026-12-11", createdAt: "2026-12-01", completedAt: null, tags: ["Offline", "Prototype"] },
  { id: "task-13", title: "User test new navigation", description: "Run usability sessions and collect feedback on the updated navigation.", projectId: "project-5", assigneeId: "user-1", status: "todo", priority: "medium", startDate: "2026-12-10", dueDate: "2026-12-14", createdAt: "2026-12-06", completedAt: null, tags: ["Research", "Testing"] },
  { id: "task-14", title: "Campaign brief & messaging", description: "Finalize campaign goals, audience segments, key messages, and channel strategy.", projectId: "project-6", assigneeId: "user-7", status: "in-progress", priority: "high", startDate: "2026-12-05", dueDate: "2026-12-10", createdAt: "2026-11-27", completedAt: null, tags: ["Content", "Strategy"] },
  { id: "task-15", title: "Paid social ads setup", description: "Prepare campaign audiences, ad sets, and tracking parameters.", projectId: "project-6", assigneeId: "user-7", status: "todo", priority: "medium", startDate: "2026-12-15", dueDate: "2026-12-26", createdAt: "2026-12-06", completedAt: null, tags: ["Ads", "Social"] },
  { id: "task-16", title: "Webinar landing page", description: "Build the registration landing page and connect the signup form.", projectId: "project-6", assigneeId: "user-3", status: "todo", priority: "medium", startDate: "2026-12-12", dueDate: "2026-12-21", createdAt: "2026-12-05", completedAt: null, tags: ["Landing Page", "Webinar"] },
  { id: "task-17", title: "Q1 campaign kickoff", description: "Prepare the kickoff agenda, owners, milestones, and launch checklist.", projectId: "project-6", assigneeId: "user-7", status: "todo", priority: "low", startDate: "2026-12-13", dueDate: "2026-12-13", createdAt: "2026-12-02", completedAt: null, tags: ["Meeting", "Planning"] },
  { id: "task-18", title: "Pen test remediation", description: "Prioritize and resolve findings from the latest penetration test.", projectId: "project-7", assigneeId: "user-6", status: "todo", priority: "high", startDate: "2026-12-20", dueDate: "2026-12-31", createdAt: "2026-12-06", completedAt: null, tags: ["Security", "QA"] },
  { id: "task-19", title: "SSO with Okta sandbox", description: "Configure a sandbox connection and validate the enterprise SSO flow.", projectId: "project-7", assigneeId: "user-2", status: "todo", priority: "high", startDate: "2026-12-15", dueDate: "2026-12-24", createdAt: "2026-12-05", completedAt: null, tags: ["SSO", "Authentication"] },
  { id: "task-20", title: "Vendor SOC2 review", description: "Collect vendor security documents and review SOC 2 compliance evidence.", projectId: "project-7", assigneeId: "user-5", status: "todo", priority: "medium", startDate: "2026-12-10", dueDate: "2026-12-13", createdAt: "2026-12-03", completedAt: null, tags: ["Compliance"] },
  { id: "task-21", title: "Self-serve invoice download", description: "Allow workspace admins to download invoices from billing settings.", projectId: "project-3", assigneeId: "user-4", status: "todo", priority: "medium", startDate: "2026-12-12", dueDate: "2026-12-15", createdAt: "2026-12-02", completedAt: null, tags: ["Billing", "Frontend"] },
  { id: "task-22", title: "Implement biometric auth", description: "Explore and implement biometric authentication support on mobile devices.", projectId: "project-5", assigneeId: "user-2", status: "todo", priority: "high", startDate: "2026-12-16", dueDate: "2026-12-18", createdAt: "2026-12-04", completedAt: null, tags: ["Mobile", "Security"] },
  { id: "task-23", title: "GitHub issue sync", description: "Sync selected GitHub issues into TaskFlow and map status changes.", projectId: "project-4", assigneeId: "user-5", status: "todo", priority: "medium", startDate: "2026-12-15", dueDate: "2026-12-17", createdAt: "2026-12-03", completedAt: null, tags: ["GitHub", "API"] },
  { id: "task-24", title: "Design review", description: "Review the latest campaign and mobile design work with project stakeholders.", projectId: "project-2", assigneeId: "user-3", status: "todo", priority: "low", startDate: "2026-12-11", dueDate: "2026-12-11", createdAt: "2026-12-01", completedAt: null, tags: ["Review", "Design"] },
    { id: "task-25", title: "Onboarding tour copy", description: "Write the copy for the guided onboarding tour steps.", projectId: "project-1", assigneeId: "user-3", status: "done", priority: "low", startDate: "2026-10-28", dueDate: "2026-11-07", createdAt: "2026-10-22", completedAt: "2026-11-07", tags: ["Content", "UX"] },
  { id: "task-26", title: "Starter template gallery", description: "Build the gallery of starter templates for new users.", projectId: "project-1", assigneeId: "user-4", status: "done", priority: "medium", startDate: "2026-11-05", dueDate: "2026-11-12", createdAt: "2026-10-25", completedAt: "2026-11-12", tags: ["Frontend", "Product"] }
];

export const recentActivities = [
  { id: "activity-1", userId: "user-3", action: "completed", targetType: "task", targetId: "task-1", description: "completed task Accessibility audit of Button", projectId: "project-2", createdAt: "2026-12-07T09:30:00" },
  { id: "activity-2", userId: "user-1", action: "created", targetType: "task", targetId: "task-13", description: "created task User test new navigation", projectId: "project-5", createdAt: "2026-12-06T14:10:00" },
  { id: "activity-3", userId: "user-5", action: "updated", targetType: "project", targetId: "project-3", description: "updated project Billing System Overhaul", projectId: "project-3", createdAt: "2026-12-06T11:00:00" },
  { id: "activity-4", userId: "user-2", action: "status_changed", targetType: "task", targetId: "task-7", description: "changed status of Slack OAuth flow to In Progress", projectId: "project-4", createdAt: "2026-12-05T16:20:00" },
  { id: "activity-5", userId: "user-1", action: "invited", targetType: "member", targetId: "user-7", description: "invited Liam Garcia to the workspace", projectId: null, createdAt: "2026-12-05T10:15:00" },
  { id: "activity-6", userId: "user-5", action: "completed", targetType: "task", targetId: "task-5", description: "completed task Webhook for charge events", projectId: "project-3", createdAt: "2026-12-04T15:40:00" },
  { id: "activity-7", userId: "user-4", action: "created", targetType: "task", targetId: "task-8", description: "created task Webhook dashboard UI", projectId: "project-4", createdAt: "2026-12-04T12:05:00" },
  { id: "activity-8", userId: "user-3", action: "updated", targetType: "project", targetId: "project-2", description: "updated project Design System 2.0", projectId: "project-2", createdAt: "2026-12-03T09:00:00" },
];

export const calendarEvents = [
  { id: "event-1", title: "Sprint planning", type: "meeting", date: "2026-12-07", startTime: "10:00", endTime: "11:00", projectId: "project-3", attendeeIds: ["user-1", "user-2", "user-5"] },
  { id: "event-2", title: "Migrate invoices to new schema", type: "task", date: "2026-12-07", taskId: "task-4", projectId: "project-3" },
  { id: "event-3", title: "Wireframe onboarding screens", type: "task", date: "2026-12-08", taskId: "task-10", projectId: "project-5" },
  { id: "event-4", title: "Slack OAuth flow", type: "task", date: "2026-12-08", taskId: "task-7", projectId: "project-4" },
  { id: "event-5", title: "All-hands", type: "meeting", date: "2026-12-09", startTime: "15:00", endTime: "16:00", attendeeIds: ["user-1", "user-2", "user-3", "user-4", "user-5", "user-6", "user-7"] },
  { id: "event-6", title: "Tokenize color primitives", type: "task", date: "2026-12-09", taskId: "task-2", projectId: "project-2" },
  { id: "event-7", title: "Campaign brief & messaging", type: "task", date: "2026-12-10", taskId: "task-14", projectId: "project-6" },
  { id: "event-8", title: "Design review", type: "meeting", date: "2026-12-11", startTime: "13:00", endTime: "14:00", projectId: "project-2", attendeeIds: ["user-1", "user-3", "user-4", "user-6"] },
  { id: "event-9", title: "Build offline sync prototype", type: "task", date: "2026-12-11", taskId: "task-12", projectId: "project-5" },
  { id: "event-10", title: "Refund flow QA pass", type: "task", date: "2026-12-12", taskId: "task-6", projectId: "project-3" },
  { id: "event-11", title: "Q1 campaign kickoff", type: "meeting", date: "2026-12-13", startTime: "11:00", endTime: "12:00", projectId: "project-6", attendeeIds: ["user-1", "user-3", "user-7"] },
  { id: "event-12", title: "User test new navigation", type: "task", date: "2026-12-14", taskId: "task-13", projectId: "project-5" },
  { id: "event-13", title: "Self-serve invoice download", type: "task", date: "2026-12-15", taskId: "task-21", projectId: "project-3" },
  { id: "event-14", title: "Document Dialog patterns", type: "task", date: "2026-12-16", taskId: "task-3", projectId: "project-2" },
  { id: "event-15", title: "GitHub issue sync", type: "task", date: "2026-12-17", taskId: "task-23", projectId: "project-4" },
  { id: "event-16", title: "Webinar dry-run", type: "meeting", date: "2026-12-18", startTime: "14:00", endTime: "15:00", projectId: "project-6", attendeeIds: ["user-3", "user-7"] },
  { id: "event-17", title: "Implement biometric auth", type: "task", date: "2026-12-18", taskId: "task-22", projectId: "project-5" },
  { id: "event-18", title: "Webhook dashboard UI", type: "task", date: "2026-12-20", taskId: "task-8", projectId: "project-4" },
  { id: "event-19", title: "Webinar landing page", type: "task", date: "2026-12-21", taskId: "task-16", projectId: "project-6" },
  { id: "event-20", title: "SSO with Okta sandbox", type: "task", date: "2026-12-24", taskId: "task-19", projectId: "project-7" },
  { id: "event-21", title: "Paid social ads setup", type: "task", date: "2026-12-26", taskId: "task-15", projectId: "project-6" },
  { id: "event-22", title: "Pen test remediation", type: "task", date: "2026-12-31", taskId: "task-18", projectId: "project-7" },
];

export const workspaceSettings = {
  name: "TaskFlow Workspace",
  timezone: "America/Los_Angeles",
  weekStartsOn: "sunday",
  dateFormat: "MMM d, yyyy",
  demoMode: true,
};

export const taskStatuses = [
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export const taskPriorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

// محاسبه آمار داشبورد از روی داده‌های تسک‌ها و پروژه‌ها
export const getDashboardStats = () => {
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((task) => task.status === "done").length;
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length;
  const todoTasks = tasks.filter((task) => task.status === "todo").length;

  return {
    totalProjects: projects.length,
    activeProjects: projects.filter((project) => project.status === "active").length,
    totalTasks,
    doneTasks,
    inProgressTasks,
    todoTasks,
    completionRate: totalTasks
      ? Math.round((doneTasks / totalTasks) * 100)
      : 0,
    averageProjectProgress: projects.length
      ? Math.round(
          projects.reduce((sum, project) => sum + project.progress, 0) /
            projects.length
        )
      : 0,
  };
};


export const getMemberById = (id) =>
  teamMembers.find((member) => member.id === id);

export const getProjectById = (id) =>
  projects.find((project) => project.id === id);

export const getTaskById = (id) =>
  tasks.find((task) => task.id === id);

export const getTasksByProject = (projectId) =>
  tasks.filter((task) => task.projectId === projectId);

export const getTasksByMember = (assigneeId) =>
  tasks.filter((task) => task.assigneeId === assigneeId);

export const getProjectMembers = (project) =>
  teamMembers.filter((member) => project.memberIds.includes(member.id));
