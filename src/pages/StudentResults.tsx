import {
    Award,
    Check,
    Crown,
    ExternalLink,
    Search,
    Share2,
    Trophy,
    Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
    evaluationMeta,
    studentResultTeams,
    type GradeTier,
    type StudentEvaluation,
    type TeamResult,
} from "../data/studentResults";
import "./projectReview.css";

type RankedStudent = StudentEvaluation & {
    teamId: string;
    teamName: string;
    projectTitle: string;
    gradeTier: GradeTier;
    rank: number | null;
};

type ViewTab = "leaderboard" | "teams";
type TierFilter = "All" | GradeTier;
type TeamSort = "rank" | "id";

const tierBadgeStyles: Record<GradeTier, string> = {
    Distinction:
        "border-amber-300/60 bg-amber-100 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200",
    "First Class":
        "border-sky-300/60 bg-sky-100 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200",
    "Second Class":
        "border-neutral-300 bg-neutral-100 text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
    Pending:
        "border-orange-300/60 bg-orange-50 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200",
};

function safeGitHubUrl(raw: string): string | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === "https:" || parsed.protocol === "http:"
            ? parsed.toString()
            : null;
    } catch {
        return null;
    }
}

function buildRankedStudents(teams: TeamResult[]): RankedStudent[] {
    const flat = teams.flatMap((team) =>
        team.members.map((member) => ({
            ...member,
            teamId: team.teamId,
            teamName: team.teamName,
            projectTitle: team.projectTitle,
            gradeTier: member.total === null ? ("Pending" as GradeTier) : team.gradeTier,
            rank: null as number | null,
        })),
    );

    const graded = flat
        .filter((s) => s.total !== null)
        .sort((a, b) => (b.total ?? 0) - (a.total ?? 0) || a.name.localeCompare(b.name));

    let currentRank = 1;
    for (let i = 0; i < graded.length; i++) {
        if (i > 0 && graded[i].total !== graded[i - 1].total) {
            currentRank = i + 1;
        }
        graded[i].rank = currentRank;
    }

    const pending = flat
        .filter((s) => s.total === null)
        .sort((a, b) => a.teamId.localeCompare(b.teamId) || a.name.localeCompare(b.name));

    return [...graded, ...pending];
}

export default function StudentResults() {
    const [activeTab, setActiveTab] = useState<ViewTab>("leaderboard");
    const [query, setQuery] = useState("");
    const [tierFilter, setTierFilter] = useState<TierFilter>("All");
    const [teamSort, setTeamSort] = useState<TeamSort>("rank");
    const [copied, setCopied] = useState(false);

    const rankedStudents = useMemo(() => buildRankedStudents(studentResultTeams), []);

    const gradedCount = useMemo(
        () => rankedStudents.filter((s) => s.total !== null).length,
        [rankedStudents],
    );

    const filteredStudents = useMemo(() => {
        const q = query.trim().toLowerCase();
        return rankedStudents.filter((s) => {
            if (tierFilter !== "All" && s.gradeTier !== tierFilter) return false;
            if (!q) return true;
            return (
                s.name.toLowerCase().includes(q) ||
                s.rollNo.toLowerCase().includes(q) ||
                s.teamName.toLowerCase().includes(q) ||
                s.teamId.toLowerCase().includes(q) ||
                s.projectTitle.toLowerCase().includes(q)
            );
        });
    }, [rankedStudents, query, tierFilter]);

    const filteredTeams = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matching = studentResultTeams.filter((team) => {
            if (tierFilter !== "All" && team.gradeTier !== tierFilter) return false;
            if (!q) return true;
            return (
                team.teamId.toLowerCase().includes(q) ||
                team.teamName.toLowerCase().includes(q) ||
                team.projectTitle.toLowerCase().includes(q) ||
                team.members.some(
                    (m) =>
                        m.name.toLowerCase().includes(q) ||
                        m.rollNo.toLowerCase().includes(q),
                )
            );
        });

        return [...matching].sort((a, b) => {
            if (teamSort === "id") return a.teamId.localeCompare(b.teamId);
            const avgA = a.teamAvg ?? -1;
            const avgB = b.teamAvg ?? -1;
            return avgB - avgA || a.teamId.localeCompare(b.teamId);
        });
    }, [query, tierFilter, teamSort]);

    const podiumStudents = useMemo(
        () => rankedStudents.filter((s) => s.total !== null).slice(0, 3),
        [rankedStudents],
    );

    async function handleCopyShareLink() {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
            {/* Hero Banner */}
            <section className="review-hero-panel overflow-hidden rounded-4xl border border-white/10 p-6 text-white shadow-xl sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                        <p className="deck-caption">Public Evaluation Results</p>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                            {evaluationMeta.title}
                        </h1>
                        <p className="mt-3 text-sm text-neutral-300 sm:text-base">
                            {evaluationMeta.subtitle}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={handleCopyShareLink}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200"
                        >
                            {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
                            {copied ? "Link Copied" : "Share Results"}
                        </button>
                        <a
                            href={evaluationMeta.sourceSheetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
                        >
                            Source Sheet
                            <ExternalLink className="size-4" />
                        </a>
                    </div>
                </div>

                {/* Summary KPIs */}
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-300">
                            Total Teams
                        </p>
                        <p className="mt-1.5 text-2xl font-bold tabular-nums sm:text-3xl">
                            {evaluationMeta.totalTeams}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">Active Project Groups</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-300">
                            Total Students
                        </p>
                        <p className="mt-1.5 text-2xl font-bold tabular-nums sm:text-3xl">
                            {evaluationMeta.totalStudents}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">
                            {gradedCount} Graded · {evaluationMeta.totalStudents - gradedCount} Pending
                        </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-300">
                            Class Average
                        </p>
                        <p className="mt-1.5 text-2xl font-bold tabular-nums sm:text-3xl">
                            {evaluationMeta.classAverage}{" "}
                            <span className="text-sm font-normal text-neutral-300">
                                / {evaluationMeta.maxIndividualMarks}
                            </span>
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">Individual Rubric</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-neutral-300">
                            Top Score
                        </p>
                        <p className="mt-1.5 text-2xl font-bold tabular-nums text-orange-200 sm:text-3xl">
                            50{" "}
                            <span className="text-sm font-normal text-neutral-300">
                                / {evaluationMeta.maxIndividualMarks}
                            </span>
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-400">4 Distinction Leaders</p>
                    </div>
                </div>
            </section>

            {/* Controls: Tabs + Search + Tier Filter */}
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                    role="tablist"
                    aria-label="Results view"
                    className="inline-flex w-fit rounded-2xl border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "leaderboard"}
                        onClick={() => setActiveTab("leaderboard")}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                            activeTab === "leaderboard"
                                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
                        }`}
                    >
                        <Trophy className="size-4" />
                        Leaderboard ({rankedStudents.length})
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "teams"}
                        onClick={() => setActiveTab("teams")}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                            activeTab === "teams"
                                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
                        }`}
                    >
                        <Users className="size-4" />
                        Team Results ({studentResultTeams.length})
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <label className="relative flex-1 sm:w-64 sm:flex-initial">
                        <span className="sr-only">Search students, teams, or projects</span>
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                        />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search student, roll no, team…"
                            className="w-full rounded-xl border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:focus:border-neutral-400"
                        />
                    </label>

                    <select
                        aria-label="Filter by grade tier"
                        value={tierFilter}
                        onChange={(e) => setTierFilter(e.target.value as TierFilter)}
                        className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm font-medium dark:border-neutral-700 dark:bg-neutral-900"
                    >
                        <option value="All">All Tiers</option>
                        <option value="Distinction">Distinction</option>
                        <option value="First Class">First Class</option>
                        <option value="Second Class">Second Class</option>
                        <option value="Pending">Pending</option>
                    </select>

                    {activeTab === "teams" && (
                        <select
                            aria-label="Sort teams"
                            value={teamSort}
                            onChange={(e) => setTeamSort(e.target.value as TeamSort)}
                            className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm font-medium dark:border-neutral-700 dark:bg-neutral-900"
                        >
                            <option value="rank">Sort: Highest Avg</option>
                            <option value="id">Sort: Team ID</option>
                        </select>
                    )}
                </div>
            </div>

            {/* Leaderboard Tab */}
            {activeTab === "leaderboard" && (
                <section aria-labelledby="leaderboard-heading" className="mt-8">
                    <h2 id="leaderboard-heading" className="sr-only">
                        Individual Student Leaderboard
                    </h2>

                    {/* Podium (shown when unfiltered or matches exist) */}
                    {!query && tierFilter === "All" && (
                        <div className="review-stage grid items-end gap-4 rounded-4xl p-6 text-white sm:grid-cols-3 sm:p-10">
                            {podiumStudents.map((student, index) => (
                                <div
                                    key={`${student.teamId}-${student.rollNo}`}
                                    className={
                                        index === 0
                                            ? "sm:order-2 sm:col-start-2"
                                            : index === 1
                                              ? "sm:order-1 sm:col-start-1"
                                              : "sm:order-3 sm:col-start-3"
                                    }
                                >
                                    <div
                                        aria-hidden="true"
                                        className="mb-3 flex justify-center text-orange-200"
                                    >
                                        {index === 0 ? (
                                            <Crown className="size-9" />
                                        ) : (
                                            <Trophy className="size-7" />
                                        )}
                                    </div>
                                    <article
                                        className={`review-enter review-podium-card flex flex-col justify-end rounded-3xl border border-white/15 p-5 shadow-lg ${
                                            index === 0 ? "min-h-56" : "min-h-44"
                                        }`}
                                    >
                                        <p className="text-xs font-semibold uppercase tracking-wider text-orange-200">
                                            Rank #{student.rank} · {student.teamId}
                                        </p>
                                        <h3 className="mt-2 text-2xl font-bold">{student.name}</h3>
                                        <p className="text-sm text-neutral-200">
                                            {student.teamName} · {student.projectTitle}
                                        </p>
                                        <p className="mt-3 text-xs text-neutral-300">
                                            Innovation {student.innovation}/20 · Presentation{" "}
                                            {student.presentation}/20 · Clarity {student.clarity}/10
                                        </p>
                                        <p className="mt-3 text-3xl font-semibold tabular-nums">
                                            {student.total}{" "}
                                            <span className="text-sm font-normal">/ 50</span>
                                        </p>
                                    </article>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Full Leaderboard Table */}
                    <div className="mt-6 overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                        {filteredStudents.length === 0 ? (
                            <p className="p-8 text-center text-sm text-neutral-500">
                                No students match your current search or filter.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950/50 dark:text-neutral-400">
                                            <th className="px-5 py-3.5">Rank</th>
                                            <th className="px-5 py-3.5">Student</th>
                                            <th className="px-5 py-3.5">Team &amp; Project</th>
                                            <th className="px-4 py-3.5 text-right">Innovation (20)</th>
                                            <th className="px-4 py-3.5 text-right">
                                                Presentation (20)
                                            </th>
                                            <th className="px-4 py-3.5 text-right">Clarity (10)</th>
                                            <th className="px-5 py-3.5 text-right">Total (50)</th>
                                            <th className="px-5 py-3.5">Tier</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                                        {filteredStudents.map((student) => (
                                            <tr
                                                key={`${student.teamId}-${student.rollNo}`}
                                                className="transition-colors hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40"
                                            >
                                                <td className="px-5 py-4 font-semibold tabular-nums">
                                                    {student.rank !== null ? (
                                                        <span className="inline-flex items-center gap-1.5">
                                                            {student.rank === 1 && (
                                                                <Award className="size-4 text-amber-500" />
                                                            )}
                                                            #{student.rank}
                                                        </span>
                                                    ) : (
                                                        <span className="text-neutral-400">—</span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                                                        {student.name}
                                                    </div>
                                                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                                        Roll: {student.rollNo}
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="font-medium">
                                                        {student.teamId} · {student.teamName}
                                                    </div>
                                                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                                        {student.projectTitle}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 text-right tabular-nums">
                                                    {student.innovation ?? "—"}
                                                </td>
                                                <td className="px-4 py-4 text-right tabular-nums">
                                                    {student.presentation ?? "—"}
                                                </td>
                                                <td className="px-4 py-4 text-right tabular-nums">
                                                    {student.clarity ?? "—"}
                                                </td>
                                                <td className="px-5 py-4 text-right font-bold tabular-nums">
                                                    {student.total !== null ? (
                                                        `${student.total} / 50`
                                                    ) : (
                                                        <span className="font-normal text-neutral-400">
                                                            Pending
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${tierBadgeStyles[student.gradeTier]}`}
                                                    >
                                                        {student.gradeTier}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Team Results Tab */}
            {activeTab === "teams" && (
                <section aria-labelledby="teams-heading" className="mt-8">
                    <h2 id="teams-heading" className="sr-only">
                        Team Evaluation Breakdown
                    </h2>
                    {filteredTeams.length === 0 ? (
                        <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900">
                            No teams match your current search or filter.
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2">
                            {filteredTeams.map((team) => {
                                const repoUrl = safeGitHubUrl(team.githubRepo);
                                return (
                                    <article
                                        key={team.teamId}
                                        className="review-team-card flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 transition dark:border-neutral-800 dark:bg-neutral-900"
                                    >
                                        <div>
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="rounded-lg bg-neutral-900 px-2 py-0.5 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900">
                                                            {team.teamId}
                                                        </span>
                                                        <span
                                                            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tierBadgeStyles[team.gradeTier]}`}
                                                        >
                                                            {team.gradeTier}
                                                        </span>
                                                    </div>
                                                    <h3 className="mt-2 text-xl font-bold">
                                                        {team.teamName}
                                                    </h3>
                                                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                                                        {team.projectTitle}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                                                        Team Avg
                                                    </p>
                                                    <p className="text-2xl font-bold tabular-nums">
                                                        {team.teamAvg !== null
                                                            ? team.teamAvg.toFixed(1)
                                                            : "—"}
                                                        <span className="text-xs font-normal text-neutral-500">
                                                            {" "}
                                                            / 50
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="mt-5 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-neutral-50/60 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950/40">
                                                {team.members.map((member) => (
                                                    <div
                                                        key={member.rollNo}
                                                        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                                                    >
                                                        <div>
                                                            <p className="font-semibold">
                                                                {member.name}
                                                            </p>
                                                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                                                {member.rollNo}
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-3 text-xs tabular-nums text-neutral-600 dark:text-neutral-300">
                                                            <span>
                                                                I:{" "}
                                                                <strong>
                                                                    {member.innovation ?? "—"}
                                                                </strong>
                                                                /20
                                                            </span>
                                                            <span>
                                                                P:{" "}
                                                                <strong>
                                                                    {member.presentation ?? "—"}
                                                                </strong>
                                                                /20
                                                            </span>
                                                            <span>
                                                                C:{" "}
                                                                <strong>
                                                                    {member.clarity ?? "—"}
                                                                </strong>
                                                                /10
                                                            </span>
                                                            <span className="rounded-lg bg-white px-2 py-1 text-sm font-bold text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white">
                                                                {member.total !== null
                                                                    ? `${member.total}/50`
                                                                    : "Pending"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {repoUrl && (
                                            <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 text-xs dark:border-neutral-800">
                                                <span className="text-neutral-500 dark:text-neutral-400">
                                                    Status: {team.reviewStatus}
                                                </span>
                                                <a
                                                    href={repoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 font-semibold text-neutral-900 underline underline-offset-4 hover:text-neutral-600 dark:text-neutral-100 dark:hover:text-neutral-300"
                                                >
                                                    GitHub Repository
                                                    <ExternalLink className="size-3.5" />
                                                </a>
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
}
