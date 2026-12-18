import Header from "@/components/shared/Header/Header";
import AppSidebar from "@/components/shared/Sidebar/Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Suspense } from "react";
import ProfileCard from "../profile/ProfileCard";

export default function DashboardLayout({ children }) {
  return (
    <Suspense>
      <SidebarProvider className="w-full min-h-svh">
        <AppSidebar />

        <SidebarInset className="min-w-0">
          <Header title="" />

          <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>
          <ProfileCard />
        </SidebarInset>
      </SidebarProvider>
    </Suspense>
  );
}