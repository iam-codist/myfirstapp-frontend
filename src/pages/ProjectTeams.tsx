import { ArrowUpRight, Search, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { loadReviewTeams, teamStatusLabels, type TeamStatus } from "../services/projectReview";
import ReviewHero from "../components/review/ReviewHero";
import { Link } from "react-router-dom";
import "./projectReview.css";

export default function ProjectTeams() {
    const [catalog, setCatalog] = useState<Awaited<ReturnType<typeof loadReviewTeams>>>();
    const [error, setError] = useState(false);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<TeamStatus | "all">("all");

    useEffect(() => {
        const controller = new AbortController();
        let timer: number;
        async function refresh() {
            let failed = false;
            try {
                setCatalog(await loadReviewTeams(controller.signal));
                setError(false);
            } catch {
                failed = true;
                if (!controller.signal.aborted) setError(true);
            } finally {
                if (!controller.signal.aborted) {
                    timer = window.setTimeout(refresh, failed ? 4000 : 12000);
                }
            }
        }
        void refresh();
        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, []);

    const teams = catalog?.filter((entry) =>
        `${entry.team} ${entry.project}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())) ?? [];

    const statuses = Object.keys(teamStatusLabels) as TeamStatus[];
    const shownStatuses = filter === "all" ? statuses : [filter];

    return (
        <div className="review-page mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
            <ReviewHero teams={catalog?.length} students={catalog?.reduce((total, entry) => total + entry.members, 0)} />

            <section aria-labelledby="teams-title" className="mt-12">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h2 id="teams-title" className="scroll-mt-28 text-3xl font-bold tracking-tight">Meet the teams</h2>
                    <label className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 dark:border-neutral-700 dark:bg-neutral-900">
                        <Search className="size-4" aria-hidden="true" />
                        <span className="sr-only">Search teams and projects</span>
                        <input className="min-w-0 bg-transparent text-sm" type="search" placeholder="Search teams or projects"
                            value={query} onChange={(event) => setQuery(event.target.value)} />
                    </label>
                </div>
                {error && <p role="status">The latest review data is unavailable. Retrying…</p>}
                {!catalog && !error && <p role="status">Loading teams…</p>}
                {catalog?.length === 0 && <p>The team lineup will appear here once it’s ready.</p>}
                {catalog && catalog.length > 0 && (
                    <div aria-label="Filter teams by status" className="mb-6 flex flex-wrap gap-2">
                        {(["all", ...statuses] as const).map((status) => (
                            <button key={status} type="button" aria-pressed={filter === status} onClick={() => setFilter(status)}
                                className="rounded-full border border-neutral-300 px-3 py-2 text-sm font-medium aria-pressed:bg-neutral-900 aria-pressed:text-white dark:border-neutral-700 dark:aria-pressed:bg-orange-200 dark:aria-pressed:text-neutral-900">
                                {status === "all" ? "All teams" : teamStatusLabels[status]} ({status === "all" ? teams.length : teams.filter((team) => (team.status ?? "pending") === status).length})
                            </button>
                        ))}
                    </div>
                )}
                {catalog && catalog.length > 0 && !teams.some((team) => shownStatuses.includes(team.status ?? "pending")) &&
                    <p role="status">No teams match these filters.</p>}
                {shownStatuses.map((status) => {
                    const group = teams.filter((team) => (team.status ?? "pending") === status);
                    if (!group.length) return null;
                    return (
                        <section key={status} className="mb-8" aria-labelledby={`review-group-${status}`}>
                            <h3 id={`review-group-${status}`} className="mb-3 text-lg font-semibold">{teamStatusLabels[status]}</h3>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {group.map((team, index) => (
                                    <Link key={team.id} to={`/teams/${team.id}`}
                                        style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}
                                        className="review-enter review-team-card group relative block min-h-52 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none dark:border-neutral-800 dark:bg-neutral-900">
                                        <span className="mb-5 flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-300">
                                            <UsersRound className="size-10 rounded-xl bg-orange-200 p-2.5 text-neutral-900" aria-hidden="true" />
                                            <span className="inline-flex items-center gap-2">
                                                {team.members} {team.members === 1 ? "student" : "students"}
                                                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                            </span>
                                        </span>
                                        <span className="block text-lg font-semibold">{team.team}</span>
                                        <span className="mt-2 block text-sm text-neutral-600 dark:text-neutral-300">{team.project}</span>
                                        <span className="mt-3 block text-xs font-semibold uppercase tracking-wider">Open project deck</span>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </section>

        </div>
    );
}
