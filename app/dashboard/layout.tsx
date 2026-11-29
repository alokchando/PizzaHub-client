import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "./components/app-sidebar"
import DashboardGuard from "./components/dashboard-guard"

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardGuard>
      <SidebarProvider>
        <AppSidebar />

        <main className="w-full flex-1">
          <SidebarTrigger className="m-2" />
          {children}
        </main>
      </SidebarProvider>
    </DashboardGuard>
  )
}