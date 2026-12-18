import { adminCsrfHeaders, checkAdminSession } from "./adminAuth";

export type ReviewDeck = {
    team: string;
    project: string;
    domain: string | null;
    description: string | null;
    contributors: { name: string; department: string | null }[];
};
export const teamStatusLabels = {
    ongoing: "Ongoing Presentation",
    pending: "Pending",
    reviewed: "Reviewed",
} as const;
export type TeamStatus = keyof typeof teamStatusLabels;
export type ReviewTeam = { id: number; team: string; project: string; members: number; status: TeamStatus };
export type ReviewResult = { name: string; team: string; project: string; score: number };
export type ReviewStudent = {
    id: number;
    name: string;
    team: string;
    project: string;
    saved: boolean;
    pending: boolean;
    published: boolean;
    presentationStarted: boolean;
};

export const reviewCriteria = [
    { label: "End-to-end workflow", max: 20 },
    { label: "Frontend", max: 16 },
    { label: "Backend and security", max: 16 },
    { label: "Database", max: 12 },
    { label: "Testing", max: 12 },
    { label: "Deployment and repository", max: 12 },
    { label: "Individual contribution and viva", max: 12 },
];

export function teamKey(entry: { team: string; project: string }) {
    return JSON.stringify([entry.team, entry.project]);
}

async function request(path: string, signal?: AbortSignal, body?: unknown) {
    const attemptController = new AbortController();
    const onAbort = () => attemptController.abort();
    signal?.addEventListener("abort", onAbort, { once: true });
    const timeoutId = window.setTimeout(() => attemptController.abort(), 15000);

    try {
        const response = await fetch(`/api/project-review/${path}`, {
            signal: attemptController.signal,
            cache: "no-store",
            ...(body === undefined ? {} : {
                method: "POST",
                headers: await adminCsrfHeaders(),
                body: JSON.stringify(body),
            }),
        });
        if (!response.ok) {
            throw new Error(response.status === 401
                ? "Your judge session expired. Sign in again to continue."
                : "The review request failed. Please try again.");
        }
        return response;
    } finally {
        window.clearTimeout(timeoutId);
        signal?.removeEventListener("abort", onAbort);
    }
}

export async function loadReviewTeams(signal: AbortSignal): Promise<ReviewTeam[]> {
    return (await request("teams", signal)).json();
}

export async function loadReviewDeck(id: string, signal: AbortSignal): Promise<ReviewDeck | null> {
    const response = await fetch(`/api/project-review/teams/${encodeURIComponent(id)}`, { signal, cache: "no-store" });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Unable to load the project deck.");
    return response.json();
}

export async function startPresentationIfJudge(id: string, signal: AbortSignal) {
    const session = await checkAdminSession(signal);
    if (session.active && !signal.aborted) {
        await request(`judge/presentations/${encodeURIComponent(id)}`, signal, {});
    }
}

export async function loadReview(signal: AbortSignal) {
    const [teams, results] = await Promise.all([
        loadReviewTeams(signal),
        request("results", signal).then((response) => response.json() as Promise<ReviewResult[]>),
    ]);
    return { teams, results };
}

export async function loadJudgeRoster(signal?: AbortSignal): Promise<ReviewStudent[]> {
    return (await request("judge", signal)).json();
}

export async function saveReview(id: number, marks: number[]) {
    await request(`judge/students/${id}`, undefined, { marks });
}

export async function publishReviews(): Promise<{ count: number }> {
    return (await request("judge/publish", undefined, {})).json();
}

export async function importReviewRoster(text: string) {
    const rows = text.trim().split(/\r?\n/).filter((line) => line.trim());
    const entries = rows.map((line) => {
        const columns = line.split("\t").map((cell) => cell.trim());
        const [name, team, project = "Project title pending"] = columns.length === 2
            ? [columns[0], ...columns[1].split(" / ", 2)]
            : columns;
        if (!name || !team || !project || columns.length < 2 || columns.length > 3) {
            throw new Error("Use one student per line with tab-separated name, team and project.");
        }
        return { name, team, project };
    });
    if (entries.some(({ name, team, project }) =>
        name.length > 160 || team.length > 160 || project.length > 200) || entries.length > 300) {
        throw new Error("Import up to 300 students with names and teams up to 160 characters and projects up to 200.");
    }
    await request("judge/roster", undefined, entries);
}
