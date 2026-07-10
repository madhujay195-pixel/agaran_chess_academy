import { Card } from "@/components/ui/Card";
import type { GameResult, LatestGame } from "@/lib/dashboard-mock";
import { latestGames } from "@/lib/dashboard-mock";

const resultStyles: Record<
  GameResult,
  { label: string; className: string }
> = {
  win: { label: "Win", className: "bg-emerald-50 text-emerald-700" },
  loss: { label: "Loss", className: "bg-red-50 text-red-600" },
  draw: { label: "Draw", className: "bg-gray-100 text-gray-600" },
};

function GameRow({ game }: { game: LatestGame }) {
  const result = resultStyles[game.result];
  const ratingPrefix = game.ratingChange >= 0 ? "+" : "";

  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">
          vs {game.opponent}
        </p>
        <p className="text-xs text-gray-500">
          {game.timeControl} · {game.playedAt}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${result.className}`}
        >
          {result.label}
        </span>
        <span
          className={`w-10 text-right text-sm font-semibold ${
            game.ratingChange >= 0 ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {ratingPrefix}
          {game.ratingChange}
        </span>
      </div>
    </li>
  );
}

export function LatestGamesPlaceholder() {
  return (
    <Card title="Latest Games" description="Your recent match history">
      <ul className="divide-y divide-gray-100">
        {latestGames.map((game) => (
          <GameRow key={game.id} game={game} />
        ))}
      </ul>
    </Card>
  );
}
