import {
    CheckCircle2,
    Mail,
    MapPin,
    Phone,
    Send,
    Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { stats, values, aboutContent } from "../data/about";
import { site } from "../data/site";

export default function About() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="bg-[#FAF8F6] py-12 lg:py-20 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6 space-y-16 lg:space-y-24">
                {/* Intro & Stats */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-5">
                        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>{aboutContent.badge}</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-[1.1] dark:text-neutral-100">
                            {aboutContent.title}
                        </h1>
                        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl dark:text-neutral-300">
                            {aboutContent.description}
                        </p>
                    </div>

                    {/* Pastel Stats Grid */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className={`${stat.accent} rounded-3xl p-6 text-neutral-900 shadow-sm`}
                            >
                                <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                                    {stat.value}
                                </p>
                                <p className="text-xs font-medium text-neutral-800 mt-1 dark:text-neutral-100">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Core Values */}
                <section className="space-y-8">
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            {aboutContent.valuesTitle}
                        </h2>
                        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                            {aboutContent.valuesDescription}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map((value) => (
                            <div
                                key={value.title}
                                className="bg-white rounded-3xl p-6 border border-neutral-200/70 shadow-sm space-y-4 dark:bg-neutral-900 dark:border-neutral-700/70"
                            >
                                <div
                                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${value.accent}`}
                                >
                                    <value.icon className="w-5 h-5" />
                                </div>
                                <div className="space-y-1.5">
                                    <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-neutral-600 leading-relaxed dark:text-neutral-300">
                                        {value.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section
                    id="contact"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                >
                    {/* Left Dark Info Card */}
                    <div className="lg:col-span-5 bg-neutral-900 text-white rounded-4xl p-8 sm:p-10 shadow-lg flex flex-col justify-between gap-8 dark:bg-neutral-800">
                        <div className="space-y-4">
                            <span className="inline-block text-xs font-medium bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full">
                                {site.contact.label}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                {aboutContent.contactTitle}
                            </h2>
                            <p className="text-sm text-neutral-300 leading-relaxed">
                                {aboutContent.contactDescription}
                            </p>
                        </div>

                        <div className="space-y-4 text-sm text-neutral-300">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-neutral-800 flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4 text-white" />
                                </div>
                                <span>{aboutContent.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-neutral-800 flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <span>{aboutContent.phone}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-neutral-800 flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>
                                <span>{aboutContent.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Form Card */}
                    <div className="lg:col-span-7 bg-white rounded-4xl p-8 sm:p-10 border border-neutral-200/70 shadow-sm dark:bg-neutral-900 dark:border-neutral-700/70">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-lime-200 text-neutral-900 flex items-center justify-center">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                                    {aboutContent.successTitle}
                                </h3>
                                <p className="text-sm text-neutral-600 max-w-sm dark:text-neutral-300">
                                    {aboutContent.successDescription}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600 cursor-pointer dark:text-neutral-100 dark:hover:text-neutral-300"
                                >
                                    {aboutContent.resetLabel}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor="name"
                                            className="block text-xs font-medium text-neutral-700 dark:text-neutral-200"
                                        >
                                            {aboutContent.nameLabel}
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            placeholder={aboutContent.namePlaceholder}
                                            className="w-full bg-[#FAF8F6] border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-600 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:focus:ring-neutral-400"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label
                                            htmlFor="email"
                                            className="block text-xs font-medium text-neutral-700 dark:text-neutral-200"
                                        >
                                            {aboutContent.emailLabel}
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            placeholder={aboutContent.emailPlaceholder}
                                            className="w-full bg-[#FAF8F6] border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-600 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:focus:ring-neutral-400"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        htmlFor="message"
                                        className="block text-xs font-medium text-neutral-700 dark:text-neutral-200"
                                    >
                                        {aboutContent.messageLabel}
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        required
                                        placeholder={aboutContent.messagePlaceholder}
                                        className="w-full bg-[#FAF8F6] border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-600 dark:placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 resize-none dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-100 dark:focus:ring-neutral-400"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm font-medium px-6 py-3.5 rounded-xl shadow-md transition-colors cursor-pointer dark:bg-neutral-800 dark:hover:bg-neutral-700"
                                >
                                    {aboutContent.submitLabel}
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
