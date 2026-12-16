import { ArrowDown, ArrowUpRight, PanelsTopLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function ReviewHero({ teams, students }: { teams?: number; students?: number }) {
    return (
        <section className="review-stage relative isolate grid items-center gap-8 overflow-hidden rounded-4xl p-7 text-white sm:p-12 lg:grid-cols-[3fr_2fr]">
            <div className="review-enter">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">ST04 Project Review</p>
                <h1 className="mt-4 text-balance text-5xl font-bold tracking-tight sm:text-7xl">Project Teams</h1>
                <p className="mt-4 max-w-md text-pretty text-neutral-200">
                    Explore the teams, meet the contributors, and follow the results as judges publish each round.
                </p>
                <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
                    <a href="#teams-title" className="inline-flex items-center gap-2 rounded-full bg-orange-200 px-5 py-2.5 text-neutral-900">
                        Meet the teams <ArrowDown className="size-4" aria-hidden="true" />
                    </a>
                    <Link to="/leaderboard" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 hover:bg-white/10">
                        Leaderboard <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                </div>
            </div>
            {teams !== undefined && students !== undefined && (
                <dl className="review-hero-panel relative grid grid-cols-2 gap-3 overflow-hidden rounded-3xl border border-orange-200/20 p-6 sm:p-8">
                    <PanelsTopLeft className="pointer-events-none absolute -top-3 -right-3 size-28 rotate-[-10deg] text-orange-100/20" strokeWidth={0.8} aria-hidden="true" />
                    <div className="relative"><dd className="text-4xl font-bold tabular-nums">{teams}</dd><dt className="text-sm text-orange-100">Teams</dt></div>
                    <div className="relative"><dd className="text-4xl font-bold tabular-nums">{students}</dd><dt className="text-sm text-orange-100">Students</dt></div>
                </dl>
            )}
        </section>
    );
}
