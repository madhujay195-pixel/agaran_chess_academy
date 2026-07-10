"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import type { MissionItem } from "@/lib/dashboard-mock";
import { missionItems as initialItems } from "@/lib/dashboard-mock";

function MissionItemRow({
  item,
  onToggle,
}: {
  item: MissionItem;
  onToggle: (id: string) => void;
}) {
  const progress = item.total > 1 ? `${item.completed}/${item.total}` : null;
  const isComplete = item.checked || item.completed >= item.total;

  return (
    <li>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl p-3 transition-colors hover:bg-gray-50">
        <input
          type="checkbox"
          checked={isComplete}
          onChange={() => onToggle(item.id)}
          className="mt-0.5 size-4 shrink-0 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
        />
        <span className="flex flex-1 items-center justify-between gap-3">
          <span
            className={`text-sm font-medium ${
              isComplete ? "text-gray-400 line-through" : "text-gray-900"
            }`}
          >
            {item.label}
          </span>
          {progress && (
            <span className="shrink-0 text-xs font-medium text-gray-500">
              {progress}
            </span>
          )}
        </span>
      </label>
    </li>
  );
}

export function MissionChecklist() {
  const [items, setItems] = useState(initialItems);

  const completedCount = items.filter(
    (item) => item.checked || item.completed >= item.total,
  ).length;

  function handleToggle(id: string) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  }

  return (
    <Card
      title="Today's Mission"
      description={`${completedCount} of ${items.length} tasks completed`}
    >
      <ul className="divide-y divide-gray-100">
        {items.map((item) => (
          <MissionItemRow key={item.id} item={item} onToggle={handleToggle} />
        ))}
      </ul>
    </Card>
  );
}
