import DashboardLayout from "@/components/shared/DashboardLayout/DashboardLayout";


export default function Layout({ children }) {
  return (
    <div className="min-h-svh flex flex-col">
      <div className="w-full flex-1">
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </div>

    
    </div>
  );
}