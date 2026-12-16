import { Check, Download, ExternalLink, LockKeyhole, Megaphone, UsersRound } from "lucide-react";
import { useEffect, useState, type CSSProperties, type SubmitEvent } from "react";
import {
    importReviewRoster, loadJudgeRoster, publishReviews, reviewCriteria, saveReview, teamKey, teamStatusLabels,
    type TeamStatus,
    type ReviewStudent,
} from "../../services/projectReview";
import "../projectReview.css";

const panel = "rounded-3xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900";
const primary = "rounded-xl bg-neutral-900 px-4 py-2.5 font-semibold text-white disabled:opacity-50 dark:bg-orange-200 dark:text-neutral-900";
const field = "rounded-xl border border-neutral-300 bg-transparent px-3 py-2 dark:border-neutral-700";

export default function ProjectReview() {
    const [students, setStudents] = useState<ReviewStudent[]>();
    const [team, setTeam] = useState("");
    const [studentId, setStudentId] = useState<number>();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [celebration, setCelebration] = useState(0);
    const [confirmPublish, setConfirmPublish] = useState(false);
    const [roster, setRoster] = useState("");
    const [loadAttempt, setLoadAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        loadJudgeRoster(controller.signal).then(setStudents).catch((failure: Error) => {
            if (!controller.signal.aborted) setError(failure.message);
        });
        return () => controller.abort();
    }, [loadAttempt]);

    useEffect(() => {
        const controller = new AbortController();
        const refreshOnFocus = () => {
            void loadJudgeRoster(controller.signal).then(setStudents).catch(() => {});
        };
        window.addEventListener("focus", refreshOnFocus);
        return () => {
            window.removeEventListener("focus", refreshOnFocus);
            controller.abort();
        };
    }, []);

    const grouped = new Map<string, ReviewStudent[]>();
    for (const entry of students ?? []) {
        const key = teamKey(entry);
        grouped.set(key, [...(grouped.get(key) ?? []), entry]);
    }
    const teamStatuses = [...grouped].map(([key, members]) => {
        const status: TeamStatus = members.every((entry) => entry.saved) ? "reviewed"
            : members.some((entry) => entry.saved || entry.presentationStarted) ? "ongoing" : "pending";
        return { key, status, lead: members[0], deckId: Math.min(...members.map((entry) => entry.id)) };
    });
    const activeTeam = team || teamStatuses.find((entry) => entry.status === "ongoing")?.key
        || teamStatuses.find((entry) => entry.status === "pending")?.key || teamStatuses[0]?.key;
    const currentTeam = teamStatuses.find((entry) => entry.key === activeTeam);
    const members = activeTeam ? grouped.get(activeTeam) ?? [] : [];
    const student = members.find((entry) => entry.id === studentId) ?? members.find((entry) => !entry.saved) ?? members[0];
    const pending = students?.filter((entry) => entry.pending).length ?? 0;
    const saved = students?.filter((entry) => entry.saved).length ?? 0;
    const published = students?.filter((entry) => entry.published).length ?? 0;

    async function perform(action: () => Promise<string>) {
        setBusy(true);
        setError("");
        setNotice("");
        try {
            const message = await action();
            setNotice(message);
            try {
                setStudents(await loadJudgeRoster());
            } catch {
                setError("The change was saved, but progress could not refresh. Reload to see the latest status.");
            }
        } catch (failure) {
            setError(failure instanceof Error ? failure.message : "Unable to complete the request.");
        } finally {
            setBusy(false);
        }
    }

    function submitMarks(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!student || busy) return;
        const form = event.currentTarget;
        const fields = new FormData(form);
        const marks = reviewCriteria.map((_, index) => Number(fields.get(`mark-${index}`)));
        void perform(async () => {
            await saveReview(student.id, marks);
            form.reset();
            setCelebration((count) => count + 1);
            return `Review saved for ${student.name}.`;
        });
    }

    return (
        <div className="mx-auto max-w-5xl space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Project review</h1>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">Save each review privately. Publish results when your round is ready.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <a href="/api/project-review/judge/export" download className={`${primary} inline-flex items-center gap-2 text-sm`}>
                        <Download className="size-4" aria-hidden="true" /> Export report
                    </a>
                    <a href="/teams" target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-3 py-2 text-sm font-medium dark:border-neutral-700">
                        Student team list <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                </div>
            </div>

            {notice && <p role="status" className="flex items-center gap-2 rounded-xl bg-lime-100 p-3 text-neutral-900"><Check className="size-4" />{notice}</p>}
            {error && <p role="alert" className="rounded-xl bg-red-100 p-3 text-red-950">{error}</p>}
            {!students && (error
                ? <button type="button" className={primary} onClick={() => { setError(""); setLoadAttempt((attempt) => attempt + 1); }}>Retry loading</button>
                : <p role="status">Loading review progress…</p>)}

            {students && (
                <>
                    <section className={`${panel} flex flex-wrap items-center justify-between gap-4`}>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                            <p><strong>{saved} / {students.length}</strong> reviewed</p>
                            <p><strong>{pending}</strong> ready to publish</p>
                            <p><strong>{published}</strong> on leaderboard</p>
                            {Object.entries(teamStatusLabels).map(([status, label]) => (
                                <p key={status}><strong>{teamStatuses.filter((entry) => entry.status === status).length}</strong> {label.toLowerCase()}</p>
                            ))}
                        </div>
                        <button type="button" disabled={busy || !pending} className={`${primary} inline-flex items-center gap-2`}
                            onClick={() => setConfirmPublish(true)}><Megaphone className="size-4" /> Publish results</button>
                        {confirmPublish && (
                            <div className="w-full rounded-2xl border border-orange-300 p-4">
                                <p>Publish {pending} saved {pending === 1 ? "result" : "results"}? Student names and total marks will appear on the public leaderboard.</p>
                                <div className="mt-3 flex flex-wrap gap-3">
                                    <button type="button" disabled={busy || !pending} className={primary} onClick={() => void perform(async () => {
                                        const { count } = await publishReviews();
                                        setConfirmPublish(false);
                                        return count ? `Published ${count} ${count === 1 ? "result" : "results"}.` : "The leaderboard is already up to date.";
                                    })}>Confirm publication</button>
                                    <button type="button" disabled={busy} className={field} onClick={() => setConfirmPublish(false)}>Cancel</button>
                                </div>
                            </div>
                        )}
                    </section>

                    {student && (
                        <section className={panel}>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="grid gap-2 text-sm font-medium">Team
                                    <select className={field} disabled={busy} value={activeTeam} onChange={(event) => {
                                        setTeam(event.target.value);
                                        setStudentId(undefined);
                                    }}>
                                        {Object.entries(teamStatusLabels).map(([status, label]) => (
                                            <optgroup key={status} label={label}>
                                                {teamStatuses.filter((entry) => entry.status === status).map(({key, lead}) => (
                                                    <option key={key} value={key}>{lead.team} · {lead.project}</option>
                                                ))}
                                            </optgroup>
                                        ))}
                                    </select>
                                </label>
                                <label className="grid gap-2 text-sm font-medium">Student
                                    <select className={field} disabled={busy} value={student.id} onChange={(event) => setStudentId(Number(event.target.value))}>
                                        {members.map((entry) => <option key={entry.id} value={entry.id}>
                                            {entry.name}{entry.pending ? " · Saved privately" : entry.published ? " · Published" : ""}
                                        </option>)}
                                    </select>
                                </label>
                            </div>

                            {currentTeam && (
                                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                                    <strong>{teamStatusLabels[currentTeam.status]}</strong>
                                    <a href={`/teams/${currentTeam.deckId}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4">
                                        Open team deck <ExternalLink className="size-4" aria-hidden="true" />
                                    </a>
                                </div>
                            )}

                            <form key={student.id} className="mt-6" onSubmit={submitMarks}>
                                <div className="mb-4 flex items-center gap-2">
                                    <LockKeyhole className="size-4" aria-hidden="true" />
                                    <h2 className="font-semibold">Private marks out of 100</h2>
                                </div>
                                {student.saved && <p className="mb-4 text-sm">A review is already saved. Enter all seven marks to replace it.</p>}
                                <fieldset disabled={busy} className="grid gap-3">
                                    {reviewCriteria.map(({ label, max }, index) => (
                                        <label key={label} className="flex items-center justify-between gap-3 text-sm">
                                            <span>{label} <span className="text-neutral-500 dark:text-neutral-400">/ {max}</span></span>
                                            <input type="password" inputMode="numeric" autoComplete="off" required maxLength={2}
                                                pattern={`(?:[0-9]|${Array.from({ length: max - 9 }, (_, offset) => offset + 10).join("|")})`}
                                                title={`Enter a whole number between 0 and ${max}`} name={`mark-${index}`}
                                                className={`${field} w-20 text-center tracking-widest`} />
                                        </label>
                                    ))}
                                </fieldset>
                                <button type="submit" disabled={busy} className={`mt-5 ${primary}`}>Save private review</button>
                            </form>
                        </section>
                    )}

                    <details className={panel} open={students.length === 0 ? true : undefined}>
                        <summary className="cursor-pointer font-semibold"><UsersRound className="mr-2 inline size-4" />Import team roster</summary>
                        <form className="mt-4 space-y-3" onSubmit={(event) => {
                            event.preventDefault();
                            void perform(async () => {
                                await importReviewRoster(roster);
                                setRoster("");
                                return "Team roster imported.";
                            });
                        }}>
                            <label className="block text-sm" htmlFor="team-roster">
                                Paste the Student name and Team / project columns from the scorecard, without the header. You can also paste three columns for name, team and project.
                            </label>
                            <textarea id="team-roster" className={`${field} min-h-28 w-full`} value={roster} onChange={(event) => setRoster(event.target.value)} required />
                            <button type="submit" className={primary} disabled={busy}>Import roster</button>
                        </form>
                    </details>
                </>
            )}

            {celebration > 0 && (
                <div key={celebration} aria-hidden="true" className="review-confetti pointer-events-none fixed inset-0 z-[60] overflow-hidden motion-reduce:hidden">
                    {Array.from({ length: 28 }, (_, index) => (
                        <i key={index} className="absolute top-0 h-3 w-2 rounded-sm opacity-0"
                            style={{
                                left: `${(index * 37) % 100}%`,
                                background: ["#fdba74", "#bef264", "#7dd3fc", "#fda4af"][index % 4],
                                animationDelay: `${(index % 7) * 45}ms`,
                                "--review-drift": `${(index % 9 - 4) * 25}px`,
                            } as CSSProperties} />
                    ))}
                </div>
            )}
        </div>
    );
}
