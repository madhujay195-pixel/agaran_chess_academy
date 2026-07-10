import { Card } from "@/components/ui/Card";
import { progressData } from "@/lib/dashboard-mock";

const barHeightClasses = [
  "h-[0%]",
  "h-[5%]",
  "h-[10%]",
  "h-[15%]",
  "h-[20%]",
  "h-[25%]",
  "h-[30%]",
  "h-[35%]",
  "h-[40%]",
  "h-[45%]",
  "h-[50%]",
  "h-[55%]",
  "h-[60%]",
  "h-[65%]",
  "h-[70%]",
  "h-[75%]",
  "h-[80%]",
  "h-[85%]",
  "h-[90%]",
  "h-[95%]",
  "h-full",
] as const;

function getBarHeightClass(xp: number, maxXp: number): string {
  const index = Math.round((xp / maxXp) * (barHeightClasses.length - 1));
  return barHeightClasses[index];
}

export function ProgressChartPlaceholder() {
  const maxXp = Math.max(...progressData.map((point) => point.xp));

  return (
    <Card title="Weekly Progress" description="XP earned over the last 7 days">
      <div
        className="flex h-48 items-end justify-between gap-2 sm:gap-4"
        role="img"
        aria-label="Bar chart showing weekly XP progress"
      >
        {progressData.map((point) => (
          <div
            key={point.day}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <span className="text-xs font-medium text-gray-500">
              {point.xp}
            </span>
            <div className="flex w-full flex-1 items-end">
              <div
                className={`w-full rounded-t-lg bg-emerald-500 transition-all ${getBarHeightClass(point.xp, maxXp)}`}
              />
            </div>
            <span className="text-xs font-medium text-gray-600">
              {point.day}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
