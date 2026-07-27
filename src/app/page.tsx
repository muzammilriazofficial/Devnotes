import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import { Language, ILanguage } from "@/models/Language";
import { LanguageIcon } from "@/components/LanguageIcon";
import { Code2, Layout, Server, Database, Settings } from "lucide-react";

async function getLanguages(category?: string): Promise<ILanguage[]> {
  await connectToDatabase();
  const filter = category ? { category: new RegExp(`^${category}$`, "i") } : {};
  const languages = await Language.find(filter).sort({ name: 1 }).lean();
  return languages as unknown as ILanguage[];
}

const categoryOrder = ["Languages", "Frontend", "Backend", "Databases", "DevOps"];

const categoryMeta: Record<string, { icon: React.ElementType; gradient: string; description: string }> = {
  Languages: {
    icon: Code2,
    gradient: "from-violet-500/20 to-purple-500/20",
    description: "Core programming languages",
  },
  Frontend: {
    icon: Layout,
    gradient: "from-sky-500/20 to-cyan-500/20",
    description: "UI frameworks and libraries",
  },
  Backend: {
    icon: Server,
    gradient: "from-emerald-500/20 to-green-500/20",
    description: "Server-side frameworks",
  },
  Databases: {
    icon: Database,
    gradient: "from-orange-500/20 to-amber-500/20",
    description: "Data storage solutions",
  },
  DevOps: {
    icon: Settings,
    gradient: "from-pink-500/20 to-rose-500/20",
    description: "Development tools",
  },
};

const catParamMap: Record<string, string> = {
  languages: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  databases: "Databases",
  devops: "DevOps",
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const filterCategory = cat ? catParamMap[cat] : undefined;
  const languages = await getLanguages(filterCategory);

  const grouped = categoryOrder.reduce(
    (acc, catName) => {
      acc[catName] = languages.filter((l) => l.category === catName);
      return acc;
    },
    {} as Record<string, ILanguage[]>
  );

  const activeCategories = filterCategory ? [filterCategory] : categoryOrder;

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
          DevNotes
        </h1>
        <p className="text-zinc-500 text-lg">
          Your programming knowledge base
        </p>
      </div>

      {activeCategories.map((category) => {
        const items = grouped[category];
        if (!items || items.length === 0) return null;
        const meta = categoryMeta[category];

        return (
          <section key={category} className="mb-14">
            <div className="flex items-center gap-3 mb-5">
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center border border-white/5`}
              >
                <meta.icon className="w-5 h-5 text-zinc-300" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">{category}</h2>
                <p className="text-xs text-zinc-600">{meta.description}</p>
              </div>
              <span className="ml-auto text-xs text-zinc-700 bg-zinc-900 px-2.5 py-1 rounded-full">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {items.map((lang) => (
                <Link
                  key={lang._id?.toString()}
                  href={`/language/${lang.slug}`}
                  className="group relative p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-zinc-800/80 flex items-center justify-center border border-zinc-700/50 group-hover:scale-110 transition-transform duration-300">
                      <LanguageIcon name={lang.icon} className="w-5 h-5 text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors duration-200">
                        {lang.name}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                        {lang.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
