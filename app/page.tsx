import { apps, categories, type AppCategory } from "@/config";
import { Badge } from "@/components/ui/badge";

const categoryOrder: AppCategory[] = ["website", "personal", "flashcastr", "tools"];

function StatusDot({ status }: { status?: string }) {
  if (status === "live")
    return <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />;
  if (status === "dev")
    return <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />;
  return <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />;
}

export default function Home() {
  const grouped = categoryOrder.reduce(
    (acc, cat) => {
      acc[cat] = apps.filter((app) => app.category === cat);
      return acc;
    },
    {} as Record<AppCategory, typeof apps>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Scanline overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.015)_2px,rgba(255,255,255,0.015)_4px)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* Grid sections */}
        <div className="space-y-12">
          {categoryOrder.map((cat) => {
            const catApps = grouped[cat];
            if (!catApps || catApps.length === 0) return null;

            return (
              <section key={cat}>
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
                    {categories[cat]}
                  </h2>
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="font-mono text-[10px] text-zinc-700">
                    {String(catApps.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {catApps.map((app) => (
                    <a
                      key={app.name}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative border border-white/[0.06] bg-white/[0.02] px-5 py-4 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
                    >
                      {/* Corner accents */}
                      <span className="absolute left-0 top-0 h-2 w-px bg-white/20 transition-all duration-300 group-hover:h-3 group-hover:bg-white/50" />
                      <span className="absolute left-0 top-0 h-px w-2 bg-white/20 transition-all duration-300 group-hover:w-3 group-hover:bg-white/50" />
                      <span className="absolute bottom-0 right-0 h-2 w-px bg-white/20 transition-all duration-300 group-hover:h-3 group-hover:bg-white/50" />
                      <span className="absolute bottom-0 right-0 h-px w-2 bg-white/20 transition-all duration-300 group-hover:w-3 group-hover:bg-white/50" />

                      <div className="flex items-start justify-between">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <StatusDot status={app.status} />
                            <h3 className="truncate font-mono text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
                              {app.name}
                            </h3>
                          </div>
                          <p className="mt-1 font-mono text-[11px] text-zinc-600 transition-colors group-hover:text-zinc-500">
                            {app.description}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="ml-3 shrink-0 border-white/10 bg-transparent font-mono text-[9px] uppercase tracking-widest text-zinc-600"
                        >
                          {app.status ?? "—"}
                        </Badge>
                      </div>

                      {/* Hover arrow */}
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-zinc-700 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-zinc-400 group-hover:opacity-100">
                        &rarr;
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/5 pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-700">
            {apps.length} systems registered
          </p>
        </footer>
      </div>
    </div>
  );
}
