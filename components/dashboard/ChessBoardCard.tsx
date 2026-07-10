import { Card } from "@/components/ui/Card";

export function ChessBoardCard() {
  return (
    <Card title="Chess Board" description="Your current position">
      <div className="mx-auto aspect-square w-full max-w-sm">
        <div className="grid h-full grid-cols-8 gap-0 overflow-hidden rounded-xl border border-gray-200">
          {Array.from({ length: 64 }).map((_, index) => {
            const row = Math.floor(index / 8);
            const col = index % 8;
            const isLight = (row + col) % 2 === 0;

            return (
              <div
                key={index}
                className={`aspect-square ${isLight ? "bg-gray-100" : "bg-emerald-700"}`}
                aria-hidden="true"
              />
            );
          })}
        </div>
        <p className="mt-4 text-center text-sm text-gray-500">
          Board preview — connect your game to see live positions
        </p>
      </div>
    </Card>
  );
}
