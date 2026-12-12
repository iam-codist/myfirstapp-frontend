import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { works, worksContent } from "../data/works";

export default function WorksSection() {
    return (
        <section className="bg-[#FAF8F6] py-16 lg:py-24 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-3 max-w-xl">
                        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>{worksContent.badge}</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            {worksContent.title}
                        </h2>
                    </div>
                    <Link
                        to="/about"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-neutral-600 transition-colors dark:text-neutral-100 dark:hover:text-neutral-300"
                    >
                        {worksContent.ctaLabel}
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Works Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {works.map((work) => (
                        <article
                            key={work.title}
                            className="group bg-white rounded-3xl p-4 border border-neutral-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between dark:bg-neutral-900 dark:border-neutral-700/70"
                        >
                            <div>
                                {/* Visual Preview Header */}
                                <div
                                    className={`${work.accent} rounded-2xl p-6 h-44 flex flex-col justify-between mb-5`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium bg-white/80 backdrop-blur-xs text-neutral-900 px-3 py-1 rounded-full dark:bg-neutral-900/80 dark:text-neutral-100">
                                            {work.category}
                                        </span>
                                        <span className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                                            <ArrowUpRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                    <p className="text-lg font-bold text-neutral-900">
                                        {work.metric}
                                    </p>
                                </div>

                                <div className="px-2 space-y-2">
                                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                                        {work.title}
                                    </h3>
                                    <p className="text-sm text-neutral-600 leading-relaxed dark:text-neutral-300">
                                        {work.description}
                                    </p>
                                </div>
                            </div>

                            {/* Tech Tags */}
                            <div className="flex flex-wrap gap-2 px-2 mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                                {work.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-medium bg-[#FAF8F6] text-neutral-700 px-2.5 py-1 rounded-full border border-neutral-200/60 dark:bg-neutral-950 dark:text-neutral-200 dark:border-neutral-700/60"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
