import Link from "next/link";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import { Note, INote } from "@/models/Note";
import { Language, ILanguage } from "@/models/Language";
import { MarkdownContent } from "@/components/MarkdownContent";
import { LanguageIcon } from "@/components/LanguageIcon";
import { ArrowLeft } from "lucide-react";

async function getNote(id: string): Promise<(INote & { language: ILanguage }) | null> {
  await connectToDatabase();
  const note = await Note.findById(id).populate("language").lean();
  return note as unknown as (INote & { language: ILanguage }) | null;
}

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getNote(id);
  if (!note) notFound();

  const lang = note.language;

  return (
    <div className="max-w-4xl">
      <Link
        href={`/language/${lang.slug}`}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-300 transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" strokeWidth={1.5} />
        {lang.name}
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
        <h1 className="text-3xl font-bold text-white tracking-tight">
          {note.title}
        </h1>
      </div>

      <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-8 md:p-10">
        <MarkdownContent content={note.content} />
      </div>
    </div>
  );
}
