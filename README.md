# 📊 TaskFlow – Project Management Dashboard

TaskFlow is a modern project management dashboard designed to help teams organize projects, manage tasks, track progress, and collaborate more efficiently.

The application provides separate experiences for Admin and Member roles, with an intuitive interface and responsive design.

## 🔗 Live Demo

[**View Live Demo →**](https://admin-panel-niloufar-dev.netlify.app/)

## ✨ Features

- **Role-Based Access:** Separate Admin and Member experiences.
- **Project Management:** Create, view, and manage projects.
- **Task Management:** Organize tasks and track their status.
- **Team Management:** View team members and manage team access.
- **Analytics Dashboard:** Visualize project and task statistics.
- **Calendar:** View scheduled events, meetings, and deadlines.
- **Search:** Quickly find projects and tasks.
- **Dark & Light Mode:** Switch between different themes.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Interactive UI:** Smooth animations, dialogs, and notifications.

## 🛠️ Tech Stack

- **Next.js** – React framework
- **React** – UI development
- **Tailwind CSS** – Styling
- **Supabase** – Backend and database
- **Zustand** – State management
- **React Hook Form** – Form handling
- **Zod** – Schema validation
- **shadcn/ui & Base UI** – UI components
- **Recharts** – Data visualization
- **Motion** – Animations
- **Sonner** – Toast notifications
- **date-fns** – Date formatting and manipulation
- **Lucide React** – Icons

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/niloufar-dev/Admin-panel.git
```

Navigate to the project directory:

```bash
cd Admin-panel
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👤 User Roles

- **Admin:** Access to project management, task management, team management, and analytics.
- **Member:** Access to assigned projects and tasks with limited permissions.

---

**Developed by [Niloufar Mohammadi](https://github.com/niloufar-dev)**
