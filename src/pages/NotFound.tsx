import { ArrowLeft, Compass, Home, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { notFoundContent } from "../data/notFound";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="relative overflow-hidden bg-[#FAF8F6] min-h-[75vh] flex items-center justify-center px-6 py-20 dark:bg-neutral-950">
            {/* Subtle Background Rings (Echoes Hero) */}
            <div className="absolute w-96 h-96 sm:w-130 sm:h-130 rounded-full border-28 border-white/80 dark:border-neutral-800/80 pointer-events-none" />
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border-20 border-white/60 dark:border-neutral-800/60 pointer-events-none" />

            <div className="relative z-10 max-w-xl w-full bg-white rounded-4xl p-8 sm:p-12 border border-neutral-200/70 shadow-xl text-center space-y-6 dark:bg-neutral-900 dark:border-neutral-700/70">
                {/* Floating Badge */}
                <div className="inline-flex items-center gap-2 bg-[#FAF8F6] px-3.5 py-1.5 rounded-full border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-950 dark:border-neutral-700/70 dark:text-neutral-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{notFoundContent.badge}</span>
                </div>

                {/* Visual 404 Lockup */}
                <div className="flex items-center justify-center gap-3">
                    <span className="text-6xl sm:text-7xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        4
                    </span>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-lime-200 text-neutral-900 flex items-center justify-center rotate-6 shadow-sm">
                        <Compass className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <span className="text-6xl sm:text-7xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        4
                    </span>
                </div>

                {/* Copy */}
                <div className="space-y-2.5">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {notFoundContent.title}
                    </h1>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md mx-auto dark:text-neutral-300">
                        {notFoundContent.description}
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm font-medium px-6 py-3.5 rounded-xl shadow-md transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
                    >
                        <Home className="w-4 h-4" />
                        {notFoundContent.homeLabel}
                    </Link>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 text-sm font-medium px-6 py-3.5 rounded-xl shadow-sm border border-neutral-200/80 transition-colors cursor-pointer dark:text-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {notFoundContent.backLabel}
                    </button>
                </div>
            </div>
        </section>
    );
}
