import { ChessBoardCard } from "@/components/dashboard/ChessBoardCard";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { LatestGamesPlaceholder } from "@/components/dashboard/LatestGamesPlaceholder";
import { MissionChecklist } from "@/components/dashboard/MissionChecklist";
import { ProgressChartPlaceholder } from "@/components/dashboard/ProgressChartPlaceholder";

export function DashboardContent() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <DashboardHeader />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MissionChecklist />
        </div>
        <div>
          <ChessBoardCard />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProgressChartPlaceholder />
        <LatestGamesPlaceholder />
      </div>
    </div>
  );
}
