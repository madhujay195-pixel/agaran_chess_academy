import { StatCard } from "@/components/ui/StatCard";
import { MobileSidebarToggle } from "@/components/dashboard/Sidebar";
import { dashboardStats, dashboardUser } from "@/lib/dashboard-mock";
import { getGreeting } from "@/lib/greeting";

export function DashboardHeader() {
  const greeting = getGreeting();
  const xpProgress = Math.round(
    (dashboardStats.todayXp / dashboardStats.xpGoal) * 100,
  );

  return (
    <header className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {greeting} {dashboardUser.name} 👋
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here&apos;s your training overview for today.
          </p>
        </div>
        <MobileSidebarToggle />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Today's XP"
          value={dashboardStats.todayXp}
          subtext={`${xpProgress}% of daily goal`}
          trend="up"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          }
        />
        <StatCard
          label="Current Streak"
          value={`${dashboardStats.currentStreak} days`}
          subtext="Keep it going!"
          trend="up"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <path d="M12 6v6l4 2" />
            </svg>
          }
        />
        <StatCard
          label="Puzzle Rating"
          value={dashboardStats.puzzleRating}
          subtext={`+${dashboardStats.ratingChange} this week`}
          trend="up"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          }
        />
      </div>
    </header>
  );
}
