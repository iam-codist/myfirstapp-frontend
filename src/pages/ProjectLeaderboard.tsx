import { Crown, LockKeyhole, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadReview, teamKey } from "../services/projectReview";
import "./projectReview.css";

export default function ProjectLeaderboard() {
    const [catalog, setCatalog] = useState<Awaited<ReturnType<typeof loadReview>>>();
    const [error, setError] = useState(false);
    const [filter, setFilter] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        let timer: number;
        async function refresh() {
            try {
                setCatalog(await loadReview(controller.signal));
                setError(false);
            } catch {
                if (!controller.signal.aborted) setError(true);
            } finally {
                if (!controller.signal.aborted) timer = window.setTimeout(refresh, 12000);
            }
        }
        void refresh();
        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, []);

    const results = (catalog?.results ?? []).filter((entry) => !filter || teamKey(entry) === filter);
    const podium = results.slice(0, 3);
    return (
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
            <Link to="/teams" className="text-sm font-semibold underline underline-offset-4">Back to teams</Link>
            {error && <p className="mt-4" role="status">The latest results are unavailable. Retrying…</p>}
            {!catalog && !error && <p className="mt-4" role="status">Loading results…</p>}
            <section id="leaderboard" aria-labelledby="leaderboard-title" className="mt-6">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                    <h1 id="leaderboard-title" className="text-4xl font-bold tracking-tight">Individual leaderboard</h1>
                    {!!catalog?.results.length && (
                        <label className="flex items-center gap-3 text-sm font-medium">
                            Filter by team
                            <select value={filter} onChange={(event) => setFilter(event.target.value)}
                                className="max-w-48 rounded-xl border border-neutral-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900">
                                <option value="">All teams</option>
                                {catalog.teams.map((entry) => <option key={teamKey(entry)} value={teamKey(entry)}>{entry.team}</option>)}
                            </select>
                        </label>
                    )}
                </div>
                {catalog && !results.length && (
                    <div className="rounded-3xl border border-neutral-200 p-6 dark:border-neutral-800">
                        <LockKeyhole className="mb-3 size-5" aria-hidden="true" />
                        <p>{filter ? "This team has no published results yet." : "Results will appear when the judges publish them."}</p>
                    </div>
                )}
                {!!results.length && (
                    <>
                        <div key={filter || "all"} className="review-stage grid items-end gap-4 rounded-4xl p-6 text-white sm:grid-cols-3 sm:p-10">
                            {podium.map((entry, index) => (
                                <div key={index} className={index === 0 ? "sm:order-2 sm:col-start-2" : index === 1 ? "sm:order-1 sm:col-start-1" : "sm:order-3 sm:col-start-3"}>
                                    <div aria-hidden="true" className="mb-3 flex justify-center text-orange-200">
                                        {index === 0 ? <Crown className="size-9" /> : <Trophy className="size-7" />}
                                    </div>
                                    <article className={`review-enter review-podium-card flex flex-col justify-end rounded-3xl border border-white/15 p-5 shadow-lg ${index === 0 ? "min-h-56" : "min-h-44"}`}>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-orange-200">
                                            Rank {results.findIndex((item) => item.score === entry.score) + 1}
                                        </p>
                                        <h2 className="mt-2 text-2xl font-bold">{entry.name}</h2>
                                        <p className="text-sm text-neutral-200">{entry.team}</p>
                                        <p className="mt-4 text-3xl font-semibold tabular-nums">{entry.score} <span className="text-sm font-normal">/ 100</span></p>
                                    </article>
                                </div>
                            ))}
                        </div>
                        <ol className="mt-4 divide-y divide-neutral-200 overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
                            {results.map((entry, index) => (
                                <li key={index} className="grid grid-cols-[2rem_1fr_auto] items-center gap-4 px-5 py-4">
                                    <span className="text-sm text-neutral-600 dark:text-neutral-300">{index === 0 || entry.score !== results[index - 1].score
                                        ? index + 1 : results.findIndex((item) => item.score === entry.score) + 1}</span>
                                    <span><strong className="block">{entry.name}</strong><span className="text-sm text-neutral-600 dark:text-neutral-300">{entry.team} · {entry.project}</span></span>
                                    <span className="font-semibold tabular-nums">{entry.score} / 100</span>
                                </li>
                            ))}
                        </ol>
                    </>
                )}
            </section>
        </div>
    );
}
