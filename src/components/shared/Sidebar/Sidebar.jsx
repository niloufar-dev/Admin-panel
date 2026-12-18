"use client";
import Link from "next/link";
import {
  BarChart3,
  CalendarDays,
  FolderKanban,
  LayoutGrid,
  ListChecks,
  Shield,
  SquareCheckBig,
  User,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { useDemoRoleStore } from "@/stores/useDemoRoleStore";

const navItems = [
  { title: "Overview", href: "/overview", icon: LayoutGrid },
  { title: "Projects", href: "/projects", icon: FolderKanban },
  { title: "Tasks", href: "/tasks", icon: ListChecks },
  { title: "Team", href: "/team", icon: Users },
  { title: "Calendar", href: "/calendar", icon: CalendarDays },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
];

export default function AppSidebar() {
  const { toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const role = useDemoRoleStore((state) => {
    return state.role;
  });

  const setRole = useDemoRoleStore(function (state) {
    return state.setRole;
  });

  const userName = role === "member" ? "Sarah Chen" : "Alex Morgan";

  const jobTitle = role === "member" ? "Senior Engineer" : "Product Lead";

  const initials = role === "member" ? "SC" : "AM";
  console.log(pathname);

  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16.5 justify-center border-b px-6 group-data-[collapsible=icon]:px-2">
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 group-data-[collapsible=icon]:justify-center"
        >
          <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm group-data-[collapsible=icon]:size-8">
            <SquareCheckBig className="size-5 group-data-[collapsible=icon]:size-4" />
          </div>
          <div className="leading-tight group-data-[collapsible=icon]:hidden">
            <p className="text-[14px] font-semibold">TaskFlow</p>
            <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Workspace
            </p>
          </div>
        </button>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 group-data-[collapsible=icon]:px-2">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
            Workspace
          </SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {navItems
              .filter((item) => {
                if (role === "member" && item.href === "/analytics") {
                  return false;
                }

                return true;
              })
              .map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={
                      item.href === "/projects"
                        ? pathname.startsWith("/projects")
                        : pathname === item.href
                    }
                    className={`h-9 rounded-xl px-3 text-[13px] font-semibold text-muted-foreground hover:bg-muted  ${item.href === pathname ? "text-indigo-600 bg-indigo-50" : ""}`}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenMobile(false)}
                      className="flex w-full flex-row items-center gap-3 [&_svg]:size-5 [&_svg]:shrink-0 group-data-[collapsible=icon]:[&_svg]:size-4"
                    >
                      <item.icon />
                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
          </SidebarMenu>
        </SidebarGroup>

        <div className="mt-6 rounded-2xl border bg-linear-to-br from-indigo-50/70 to-background p-4 group-data-[collapsible=icon]:hidden">
          <p className="text-[13px] font-semibold">Demo Mode</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
            All changes are saved locally. Reset anytime in Settings.
          </p>
        </div>
      </SidebarContent>

      <SidebarFooter className="gap-4 border-t p-3 group-data-[collapsible=icon]:p-2">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
          Demo role
        </p>

        <div className="grid grid-cols-2 gap-2 group-data-[collapsible=icon]:hidden">
          <Button
            variant="outline"
            onClick={() => {
              setRole("admin");
            }}
            className={`h-9 rounded-xl ${
              role === "admin"
                ? "border-indigo-300 bg-indigo-50 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700"
                : ""
            }`}
          >
            <Shield className="size-4" />
            <span>Admin</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              setRole("member");
            }}
            className={`h-9 rounded-xl ${
              role === "member"
                ? "border-pink-300 bg-pink-50 text-pink-600 hover:bg-pink-50 hover:text-pink-700"
                : ""
            }`}
          >
            <User className="size-4 shrink-0" />
            <span>Member</span>
          </Button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border p-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:p-0">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-fuchsia-500 to-pink-500 text-sm font-semibold text-white group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:text-xs">
            {initials}
          </div>
          <div className="min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
            <p className="truncate font-semibold text-sm">{userName}</p>
            <p className="truncate text-[12px] text-muted-foreground">
              {jobTitle}
            </p>
          </div>
          <span className="rounded-full bg-indigo-600 px-2 py-1 text-xs font-semibold text-white group-data-[collapsible=icon]:hidden">
            Admin
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
