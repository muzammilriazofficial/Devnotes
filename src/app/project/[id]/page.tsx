import Link from "next/link";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Project, IProject } from "@/models/Project";
import { Language, ILanguage } from "@/models/Language";
import { MarkdownContent } from "@/components/MarkdownContent";
import { LanguageIcon } from "@/components/LanguageIcon";
import { ArrowLeft } from "lucide-react";

async function getProject(id: string): Promise<(IProject & { language: ILanguage }) | null> {
  await connectToDatabase();
  const project = await Project.findById(id).populate("language").lean();
  return project as unknown as (IProject & { language: ILanguage }) | null;
}

const difficultyConfig: Record<string, { label: string; color: string }> = {
  beginner: { label: "Beginner", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  intermediate: { label: "Intermediate", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  advanced: { label: "Advanced", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" },
};

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  const lang = project.language;
  const diff = difficultyConfig[project.difficulty] || difficultyConfig.beginner;

  return (
    <div className="max-w-4xl">
      <Link
        href={`/language/${lang.slug}?tab=projects`}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-300 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" strokeWidth={1.5} />
        {lang.name} Projects
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50">
            <LanguageIcon name={lang.icon} className="w-4 h-4 text-zinc-400" />
          </div>
          <span className="text-xs text-zinc-600 font-medium uppercase tracking-wider">
            {lang.name}
          </span>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {project.title}
          </h1>
          <span
            className={`text-xs px-3 py-1 rounded-full border font-medium ${diff.color}`}
          >
            {diff.label}
          </span>
        </div>
        <p className="text-zinc-500 mt-3">{project.description}</p>
      </div>

      <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-8 md:p-10">
        <MarkdownContent content={project.content} />
      </div>
    </div>
  );
}
