import Link from "next/link";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Library, ILibrary } from "@/models/Library";
import { Language, ILanguage } from "@/models/Language";
import { MarkdownContent } from "@/components/MarkdownContent";
import { LanguageIcon } from "@/components/LanguageIcon";
import { ArrowLeft, ExternalLink, Library as LibraryIcon } from "lucide-react";

async function getLibrary(id: string): Promise<(ILibrary & { language: ILanguage }) | null> {
  await connectToDatabase();
  const library = await Library.findById(id).populate("language").lean();
  return library as unknown as (ILibrary & { language: ILanguage }) | null;
}

export default async function LibraryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const library = await getLibrary(id);
  if (!library) notFound();

  const lang = library.language;

  return (
    <div className="max-w-4xl">
      <Link
        href={`/language/${lang.slug}?tab=libraries`}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-300 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" strokeWidth={1.5} />
        {lang.name} Libraries & Tools
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50">
            <LibraryIcon className="w-6 h-6 text-indigo-400" strokeWidth={1.5} />
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">
              {library.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800/80 text-zinc-400 text-xs font-medium border border-zinc-700/50">
              <LanguageIcon name={lang.icon} className="w-3 h-3" />
              {lang.name}
            </span>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
          {library.name}
        </h1>
        <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
          {library.description}
        </p>
        {library.website && (
          <a
            href={library.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            Official Website
          </a>
        )}
      </div>

      <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-8 md:p-10">
        <MarkdownContent content={library.content} />
      </div>
    </div>
  );
}
