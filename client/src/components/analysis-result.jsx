import { FileText, Languages, Sparkles } from "lucide-react";
import { GemWordCard } from "./gem-word-card";

export function AnalysisResult({ analysis }) {
    return (
        <div className="flex flex-col gap-5">
            <div className="grid gap-5 md:grid-cols-2">
                <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Languages className="h-4 w-4" />
                        <h2 className="text-xs font-semibold uppercase tracking-wide">
                            Translation
                        </h2>
                    </div>

                    <p className="mt-3 text-base font-medium leading-relaxed text-foreground">
                        {analysis.translation}
                    </p>
                </section>

                <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <h2 className="text-xs font-semibold uppercase tracking-wide">
                            Summary
                        </h2>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {analysis.summary}
                    </p>
                </section>
            </div>

            <section>
                <div className="mb-3 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-foreground" />

                    <h2 className="text-sm font-bold text-foreground">
                        Valuable Words
                    </h2>

                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                        {analysis.words.length}
                    </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {analysis.words.map((word) => (
                        <GemWordCard key={word.word} word={word} />
                    ))}
                </div>
            </section>
        </div>
    );
}