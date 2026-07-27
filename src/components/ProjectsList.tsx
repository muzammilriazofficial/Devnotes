import Link from "next/link";
import type { IProject } from "@/models/Project";
import { Code2 } from "lucide-react";

const difficultyConfig: Record<string, { label: string; color: string }> = {
  beginner: { label: "Beginner", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  intermediate: { label: "Intermediate", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  advanced: { label: "Advanced", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" },
};

export function ProjectsList({
  projects,
  slug,
}: {
  projects: IProject[];
  slug: string;
}) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-12 h-12 rounded-2xl bg-zinc-800/80 flex items-center justify-center mx-auto mb-4 border border-zinc-700/50">
          <Code2 className="w-6 h-6 text-zinc-600" strokeWidth={1.5} />
        </div>
        <p className="text-zinc-600 text-sm">No projects yet for this language.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {projects.map((project) => {
        const diff = difficultyConfig[project.difficulty] || difficultyConfig.beginner;
        return (
          <Link
            key={project._id?.toString()}
            href={`/project/${project._id}`}
            className="group relative flex items-center gap-4 p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-lg bg-zinc-800/80 flex items-center justify-center flex-shrink-0">
              <Code2 className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${diff.color}`}
                >
                  {diff.label}
                </span>
              </div>
              <p className="text-xs text-zinc-600 mt-1 line-clamp-1">
                {project.description}
              </p>
            </div>
            <span className="text-zinc-700 group-hover:text-zinc-500 transition-colors flex-shrink-0">
              →
            </span>
          </Link>
        );
      })}
    </div>
  );
}
