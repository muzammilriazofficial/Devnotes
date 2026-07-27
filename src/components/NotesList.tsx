"use client";

import Link from "next/link";
import { useState } from "react";
import type { INote } from "@/models/Note";
import { FileText } from "lucide-react";

const categoryLabels: Record<string, string> = {
  installation: "Installation",
  basics: "Basics",
  advanced: "Advanced",
};

const categoryColors: Record<string, string> = {
  installation: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  basics: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  advanced: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export function NotesList({
  notes,
  categories,
  slug,
}: {
  notes: INote[];
  categories: string[];
  slug: string;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? notes
      : notes.filter((n) => n.category === activeCategory);

  return (
    <div>
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 border ${
              activeCategory === "all"
                ? "bg-white/10 text-white border-white/10"
                : "bg-transparent text-zinc-500 border-zinc-800 hover:text-zinc-300 hover:border-zinc-700"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-white/10 text-white border-white/10"
                  : "bg-transparent text-zinc-500 border-zinc-800 hover:text-zinc-300 hover:border-zinc-700"
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 rounded-2xl bg-zinc-800/80 flex items-center justify-center mx-auto mb-4 border border-zinc-700/50">
            <FileText className="w-6 h-6 text-zinc-600" strokeWidth={1.5} />
          </div>
          <p className="text-zinc-600 text-sm">No notes yet for this category.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((note) => (
            <Link
              key={note._id?.toString()}
              href={`/note/${note._id}`}
              className="group relative flex items-center gap-4 p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-800/80 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  {note.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
                      categoryColors[note.category] || "bg-zinc-800 text-zinc-500 border-zinc-700"
                    }`}
                  >
                    {categoryLabels[note.category] || note.category}
                  </span>
                </div>
              </div>
              <span className="text-zinc-700 group-hover:text-zinc-500 transition-colors flex-shrink-0">
                →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
