import Link from "next/link";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Language, ILanguage } from "@/models/Language";
import { Note, INote } from "@/models/Note";
import { Project, IProject } from "@/models/Project";
import { Library, ILibrary } from "@/models/Library";
import { NotesList } from "@/components/NotesList";
import { ProjectsList } from "@/components/ProjectsList";
import { LibrariesTab } from "@/components/LibrariesTab";
import { LanguageIcon } from "@/components/LanguageIcon";
import { ArrowLeft, BookOpen, FolderGit2, Library as LibraryIcon } from "lucide-react";

async function getLanguage(slug: string): Promise<ILanguage | null> {
  await connectToDatabase();
  const language = await Language.findOne({ slug }).lean();
  return language as unknown as ILanguage | null;
}

async function getNotes(languageId: string): Promise<INote[]> {
  await connectToDatabase();
  const notes = await Note.find({ language: languageId }).sort({ order: 1, createdAt: 1 }).lean();
  return notes as unknown as INote[];
}

async function getProjects(languageId: string): Promise<IProject[]> {
  await connectToDatabase();
  const projects = await Project.find({ language: languageId }).sort({ createdAt: -1 }).lean();
  return projects as unknown as IProject[];
}

async function getLibraries(languageId: string): Promise<ILibrary[]> {
  await connectToDatabase();
  const libraries = await Library.find({ language: languageId }).sort({ order: 1, createdAt: 1 }).lean();
  return libraries as unknown as ILibrary[];
}

async function getFrameworks(slug: string): Promise<ILanguage[]> {
  await connectToDatabase();
  const frameworks = await Language.find({ parentLanguage: slug }).sort({ name: 1 }).lean();
  return frameworks as unknown as ILanguage[];
}

const typeLabels: Record<string, string> = {
  "frontend-framework": "Frontend Frameworks",
  "backend-framework": "Backend Frameworks",
  "frontend-library": "Frontend Libraries",
  "backend-library": "Backend Libraries",
};

const typeOrder = ["frontend-framework", "backend-framework", "frontend-library", "backend-library"];

export default async function LanguagePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { slug } = await params;
  const { tab } = await searchParams;

  const language = await getLanguage(slug);
  if (!language) notFound();

  const [notes, projects, libraries, frameworks] = await Promise.all([
    getNotes(language._id.toString()),
    getProjects(language._id.toString()),
    getLibraries(language._id.toString()),
    getFrameworks(slug),
  ]);

  const categories = [...new Set(notes.map((n) => n.category))];

  const grouped = typeOrder.reduce(
    (acc, type) => {
      acc[type] = frameworks.filter((f) => f.type === type);
      return acc;
    },
    {} as Record<string, ILanguage[]>
  );

  const hasFrameworks = frameworks.length > 0;
  const hasLibraries = libraries.length > 0;
  const validTabs = ["notes", "projects", "libraries", ...typeOrder];
  const activeTab = tab && validTabs.includes(tab) ? tab : "notes";

  return (
    <div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-300 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" strokeWidth={1.5} />
        Back
      </Link>

      <div className="flex items-center gap-5 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50 shadow-xl shadow-black/20">
          <LanguageIcon name={language.icon} className="w-8 h-8 text-zinc-300" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {language.name}
          </h1>
          <p className="text-zinc-500 mt-1.5">{language.description}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 border-b border-zinc-800/80 overflow-x-auto">
        <Link
          href={`/language/${slug}?tab=notes`}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
            activeTab === "notes"
              ? "border-indigo-500 text-indigo-400"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          <BookOpen className="w-4 h-4" strokeWidth={1.5} />
          Notes ({notes.length})
        </Link>
        <Link
          href={`/language/${slug}?tab=projects`}
          className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
            activeTab === "projects"
              ? "border-indigo-500 text-indigo-400"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          <FolderGit2 className="w-4 h-4" strokeWidth={1.5} />
          Projects ({projects.length})
        </Link>
        {hasLibraries && (
          <Link
            href={`/language/${slug}?tab=libraries`}
            className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
              activeTab === "libraries"
                ? "border-indigo-500 text-indigo-400"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <LibraryIcon className="w-4 h-4" strokeWidth={1.5} />
            Libraries & Tools ({libraries.length})
          </Link>
        )}
        {hasFrameworks &&
          typeOrder.map((type) => {
            const items = grouped[type];
            if (!items || items.length === 0) return null;
            return (
              <Link
                key={type}
                href={`/language/${slug}?tab=${type}`}
                className={`px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
                  activeTab === type
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {typeLabels[type]} ({items.length})
              </Link>
            );
          })}
      </div>

      {activeTab === "notes" ? (
        <NotesList notes={notes} categories={categories} slug={slug} />
      ) : activeTab === "projects" ? (
        <ProjectsList projects={projects} slug={slug} />
      ) : activeTab === "libraries" ? (
        <LibrariesTab libraries={libraries} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(grouped[activeTab] || []).map((fw) => (
            <Link
              key={fw._id?.toString()}
              href={`/language/${fw.slug}`}
              className="group relative p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50 group-hover:scale-110 transition-transform duration-300">
                  <LanguageIcon name={fw.icon} className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200">
                    {fw.name}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                    {fw.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
