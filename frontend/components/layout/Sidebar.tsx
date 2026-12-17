"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/lib/navigation";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-slate-800 bg-slate-900 md:w-60 md:border-b-0 md:border-r">
      <div className="px-4 py-4">
        <p className="text-xs uppercase tracking-widest text-slate-500">Industrial</p>
        <p className="text-sm font-semibold">Intelligence Copilot</p>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:pb-0">
        {navItems.map((item) => {
          if (!item.enabled) {
            return (
              <span
                key={item.href}
                aria-disabled="true"
                className="flex items-center justify-between whitespace-nowrap rounded-md px-3 py-2 text-sm text-slate-600"
              >
                {item.label}
                <span className="ml-2 text-[10px] uppercase tracking-wide">Soon</span>
              </span>
            );
          }
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm ${
                active
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
