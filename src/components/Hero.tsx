import {
    ArrowRight,
    CheckCircle2,
    Clock,
    Sparkles,
    Star,
    TrendingUp,
    Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { heroContent } from "../data/hero";
import { site } from "../data/site";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-[#FAF8F6] pt-12 pb-20 lg:pt-20 lg:pb-28 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-6 space-y-7">
                        {/* Pill Badge */}
                        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>{heroContent.badge}</span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.08] dark:text-neutral-100">
                            {heroContent.title}
                        </h1>

                        {/* Subheadline */}
                        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-lg dark:text-neutral-300">
                            {heroContent.description}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                to={site.contact.to}
                                className="inline-flex items-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm font-medium px-6 py-3.5 rounded-xl shadow-md transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
                            >
                                {site.contact.label}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 text-sm font-medium px-6 py-3.5 rounded-xl shadow-sm border border-neutral-200/80 transition-colors dark:text-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                            >
                                {heroContent.servicesLabel}
                            </Link>
                        </div>

                        {/* Social Proof */}
                        <div className="flex items-center gap-4 pt-3">
                            <div className="flex -space-x-2.5">
                                {heroContent.customers.map(({ initials, color }) => (
                                    <div
                                        key={initials}
                                        className={`w-9 h-9 rounded-full border-2 border-[#FAF8F6] flex items-center justify-center text-xs font-semibold ${color}`}
                                    >
                                        {initials}
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs">
                                <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                                    {heroContent.customersLabel}
                                </p>
                                <p className="flex items-center gap-1 text-neutral-600 mt-0.5 dark:text-neutral-300">
                                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                    <span className="font-medium text-neutral-800 dark:text-neutral-100">
                                        {heroContent.rating}
                                    </span>
                                    <span>{heroContent.reviews}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual Showcase */}
                    <div className="lg:col-span-6 relative flex items-center justify-center">
                        {/* Subtle Background Rings */}
                        <div className="absolute w-80 h-80 sm:w-105 sm:h-105 rounded-full border-24 border-white/80 dark:border-neutral-800/80 pointer-events-none" />
                        <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border-18 border-white/60 dark:border-neutral-800/60 pointer-events-none" />

                        {/* Main App Preview Card */}
                        <div className="relative z-10 w-full max-w-sm bg-white rounded-4xl shadow-2xl border border-neutral-200/70 p-6 space-y-5 dark:bg-neutral-900 dark:border-neutral-700/70">
                            {/* Card Header */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center">
                                        <Zap className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-600 dark:text-neutral-400">
                                            {heroContent.previewGreeting}
                                        </p>
                                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                            {site.name}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-xs font-medium bg-lime-100 text-lime-800 px-2.5 py-1 rounded-full">
                                    {heroContent.previewStatus}
                                </span>
                            </div>

                            {/* Inner Title */}
                            <div>
                                <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                                    {heroContent.previewTitle}
                                </p>
                                <p className="text-xs text-neutral-600 mt-0.5 dark:text-neutral-300">
                                    {heroContent.previewDescription}
                                </p>
                            </div>

                            {/* Mini Grid Tiles */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-[#FAF8F6] rounded-2xl p-3.5 border border-neutral-100 dark:bg-neutral-950 dark:border-neutral-800">
                                    <TrendingUp className="w-4 h-4 text-neutral-900 mb-2 dark:text-neutral-100" />
                                    <p className="text-xs text-neutral-600 dark:text-neutral-300">
                                        {heroContent.performanceLabel}
                                    </p>
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                        {heroContent.performanceValue}
                                    </p>
                                </div>
                                <div className="bg-[#FAF8F6] rounded-2xl p-3.5 border border-neutral-100 dark:bg-neutral-950 dark:border-neutral-800">
                                    <CheckCircle2 className="w-4 h-4 text-neutral-900 mb-2 dark:text-neutral-100" />
                                    <p className="text-xs text-neutral-600 dark:text-neutral-300">
                                        {heroContent.completedLabel}
                                    </p>
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                        {heroContent.completedValue}
                                    </p>
                                </div>
                            </div>

                            {/* Mini Dark Bottom Bar (Echoes Header) */}
                            <div className="bg-neutral-900 text-white rounded-2xl px-4 py-3 flex items-center justify-between text-xs">
                                <span className="text-neutral-300">
                                    {heroContent.previewPrompt}
                                </span>
                                <span className="bg-lime-300 text-neutral-900 font-semibold px-3 py-1 rounded-lg">
                                    {heroContent.previewActivity}
                                </span>
                            </div>
                        </div>

                        {/* Floating Pastel Widget — Top Right */}
                        <div className="hidden sm:block absolute -top-4 right-2 lg:-right-4 z-20 bg-orange-200 text-neutral-900 rounded-2xl p-4 shadow-lg rotate-3 w-36">
                            <p className="text-xs font-medium text-neutral-800">
                                {heroContent.teamLabel}
                            </p>
                            <p className="text-lg font-bold mt-0.5">
                                {heroContent.teamSize}
                            </p>
                        </div>

                        {/* Floating Pastel Widget — Bottom Left */}
                        <div className="hidden sm:block absolute -bottom-5 left-2 lg:-left-4 z-20 bg-lime-200 text-neutral-900 rounded-2xl p-4 shadow-lg -rotate-2 w-40">
                            <div className="flex items-center gap-1.5 text-neutral-800">
                                <Clock className="w-3.5 h-3.5" />
                                <span className="text-xs font-medium">
                                    {heroContent.launchLabel}
                                </span>
                            </div>
                            <p className="text-lg font-bold mt-0.5">{heroContent.launchTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
