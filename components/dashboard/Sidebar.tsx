"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavIcon } from "@/components/dashboard/NavIcon";
import { navItems } from "@/lib/dashboard-mock";

type SidebarProps = {
  className?: string;
  onNavigate?: () => void;
};

export function Sidebar({ className = "", onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`flex h-full flex-col border-r border-gray-200 bg-white ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-5">
        <span
          className="flex size-8 items-center justify-center rounded-lg bg-emerald-600 text-sm text-white"
          aria-hidden="true"
        >
          ♔
        </span>
        <div>
          <p className="text-sm font-bold text-gray-900">Agaran Chess</p>
          <p className="text-xs text-gray-500">Academy</p>
        </div>
      </div>

      <nav aria-label="Dashboard navigation" className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const isDisabled = "disabled" in item && item.disabled;

            if (isDisabled) {
              return (
                <li key={item.label}>
                  <span
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-400"
                    aria-disabled="true"
                  >
                    <NavIcon name={item.icon} className="size-5" />
                    {item.label}
                  </span>
                </li>
              );
            }

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <NavIcon name={item.icon} className="size-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

export function MobileSidebarToggle() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 lg:hidden"
        aria-label="Open navigation menu"
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-gray-900/40"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72 shadow-xl">
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
