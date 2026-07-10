import { Sidebar } from "@/components/dashboard/Sidebar";

type DashboardShellProps = {
  children: React.ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden w-64 shrink-0 lg:block">
        <Sidebar className="fixed inset-y-0 left-0 w-64" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
