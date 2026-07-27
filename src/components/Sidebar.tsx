"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Library,
  Code2,
  Layout,
  Server,
  Database,
  Settings,
  Lightbulb,
} from "lucide-react";

const categories = [
  { name: "All", href: "/", icon: Library, color: "#fafafa" },
  { name: "Languages", href: "/?cat=languages", icon: Code2, color: "#a78bfa" },
  { name: "Frontend", href: "/?cat=frontend", icon: Layout, color: "#38bdf8" },
  { name: "Backend", href: "/?cat=backend", icon: Server, color: "#4ade80" },
  { name: "Databases", href: "/?cat=databases", icon: Database, color: "#fb923c" },
  { name: "DevOps", href: "/?cat=devops", icon: Settings, color: "#f472b6" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-zinc-800/80 flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 to-zinc-950/80 -z-10" />

      <div className="p-6 pb-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">
            D
          </div>
          <span className="text-lg font-semibold text-white tracking-tight">
            DevNotes
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-2">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 px-3 mb-2">
          Browse
        </div>
        <div className="flex flex-col gap-0.5">
          {categories.map((cat) => {
            const isActive =
              cat.href === "/"
                ? pathname === "/" && !pathname.includes("?")
                : pathname.includes(cat.href);

            return (
              <Link
                key={cat.name}
                href={cat.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white/5 text-white shadow-sm"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03]"
                }`}
              >
                <cat.icon className="w-4 h-4" strokeWidth={1.5} />
                <span>{cat.name}</span>
                {isActive && (
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 mx-3 mb-3 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
        <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-300 mb-1">
          <Lightbulb className="w-3 h-3" strokeWidth={1.5} />
          Pro tip
        </div>
        <div className="text-[11px] text-zinc-500 leading-relaxed">
          Use the sidebar to filter by category. Notes, projects, and frameworks are organized by language.
        </div>
      </div>

      <div className="px-6 pb-5 text-[10px] text-zinc-700">
        Programming Notes & Projects
      </div>
    </aside>
  );
}
