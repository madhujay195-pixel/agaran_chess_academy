import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
};

const trendStyles = {
  up: "text-emerald-600",
  down: "text-red-500",
  neutral: "text-gray-500",
};

export function StatCard({
  label,
  value,
  subtext,
  icon,
  trend = "neutral",
}: StatCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {value}
          </p>
          {subtext && (
            <p className={`mt-1 text-sm font-medium ${trendStyles[trend]}`}>
              {subtext}
            </p>
          )}
        </div>
        {icon && (
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
            aria-hidden="true"
          >
            {icon}
          </div>
        )}
      </div>
    </article>
  );
}
