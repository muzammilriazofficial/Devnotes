"use client";

import Link from "next/link";
import { useState } from "react";
import type { ILibrary } from "@/models/Library";
import { Library as LibraryIcon, ExternalLink, Search } from "lucide-react";

const categoryColors: Record<string, string> = {
  "State Management": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Data Fetching": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "UI Components": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Forms: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Routing: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Animation: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  Styling: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Testing: "bg-red-500/10 text-red-400 border-red-500/20",
  "Build Tools": "bg-teal-500/10 text-teal-400 border-teal-500/20",
  Icons: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  Notifications: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Tables: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Markdown: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  Utilities: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

function getCategoryColor(category: string) {
  return categoryColors[category] || "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
}

export function LibrariesTab({ libraries }: { libraries: ILibrary[] }) {
  const [filter, setFilter] = useState<string>("all");

  if (libraries.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-12 h-12 rounded-2xl bg-zinc-800/80 flex items-center justify-center mx-auto mb-4 border border-zinc-700/50">
          <LibraryIcon className="w-6 h-6 text-zinc-600" strokeWidth={1.5} />
        </div>
        <p className="text-zinc-600 text-sm">No libraries or tools added yet.</p>
      </div>
    );
  }

  const categories = [...new Set(libraries.map((l) => l.category))].sort();
  const filtered = filter === "all" ? libraries : libraries.filter((l) => l.category === filter);

  return (
    <div>
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
            filter === "all"
              ? "bg-white/10 text-white border-white/20"
              : "bg-zinc-900/50 text-zinc-500 border-zinc-800/80 hover:text-zinc-300 hover:border-zinc-700"
          }`}
        >
          All ({libraries.length})
        </button>
        {categories.map((cat) => {
          const count = libraries.filter((l) => l.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
                filter === cat
                  ? "bg-white/10 text-white border-white/20"
                  : "bg-zinc-900/50 text-zinc-500 border-zinc-800/80 hover:text-zinc-300 hover:border-zinc-700"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((lib) => (
          <Link
            key={lib._id?.toString()}
            href={`/library/${lib._id}`}
            className="group relative p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50 group-hover:scale-110 transition-transform duration-300">
                  <LibraryIcon className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border ${getCategoryColor(lib.category)}`}>
                  {lib.category}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200 mb-1">
                {lib.name}
              </h3>
              <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                {lib.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
