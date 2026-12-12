import { useServiceCatalog } from "../services/serviceCatalog";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { serviceDetailsContent } from "../data/services";
import { site } from "../data/site";

export default function ServiceDetails() {
    const { services, status } = useServiceCatalog();
    const { slug } = useParams<{ slug: string }>();
    const service = services.find((item) => item.slug === slug)
        ?? (slug === "ai-automation" ? services.find((item) => item.slug === "ai") : undefined);

    if (status !== "ready") {
        return (
            <section className="px-6 py-20 text-center">
                {status === "loading"
                    ? <p role="status">Loading service…</p>
                    : <p role="alert">Unable to load the service. Refresh the page to try again.</p>}
            </section>
        );
    }

    if (!service) {
        return (
            <section className="bg-[#FAF8F6] min-h-[70vh] flex items-center justify-center px-6 py-20 dark:bg-neutral-950">
                <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-neutral-200/70 shadow-sm text-center space-y-5 dark:bg-neutral-900 dark:border-neutral-700/70">
                    <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                        {serviceDetailsContent.missingTitle}
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                        {serviceDetailsContent.missingDescription}
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm font-medium px-5 py-3 rounded-xl transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {serviceDetailsContent.homeLabel}
                    </Link>
                </div>
            </section>
        );
    }

    const otherServices = services.filter((s) => s.slug !== service.slug);

    return (
        <section className="bg-[#FAF8F6] py-12 lg:py-20 dark:bg-neutral-950">
            <div className="max-w-5xl mx-auto px-6 space-y-12">
                {/* Back Link */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                    <ArrowLeft className="w-4 h-4" />
                    {serviceDetailsContent.homeLabel}
                </Link>

                {/* Main Hero Card */}
                <div className="bg-white rounded-4xl p-8 sm:p-12 border border-neutral-200/70 shadow-sm dark:bg-neutral-900 dark:border-neutral-700/70">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="space-y-5 max-w-2xl">
                            <div className="inline-flex items-center gap-3">
                                <div
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${service.accent}`}
                                >
                                    <service.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-medium bg-[#FAF8F6] text-neutral-700 px-3 py-1.5 rounded-full border border-neutral-200/70 dark:bg-neutral-950 dark:text-neutral-200 dark:border-neutral-700/70">
                                    {serviceDetailsContent.overviewLabel}
                                </span>
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight dark:text-neutral-100">
                                {service.title}
                            </h1>

                            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed dark:text-neutral-300">
                                {service.description}
                            </p>
                        </div>

                        <div className="shrink-0">
                            <Link
                                to={site.contact.to}
                                className="inline-flex items-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm font-medium px-6 py-3.5 rounded-xl shadow-md transition-colors dark:bg-neutral-800 dark:hover:bg-neutral-700"
                            >
                                {serviceDetailsContent.projectLabel}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="mt-10 pt-10 border-t border-neutral-100 dark:border-neutral-800">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-5">
                            {serviceDetailsContent.featuresTitle}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {service.features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3.5 bg-[#FAF8F6] rounded-2xl p-4 border border-neutral-200/60 dark:bg-neutral-950 dark:border-neutral-700/60"
                                >
                                    <div className="w-8 h-8 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 dark:bg-neutral-900">
                                        <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-neutral-100" />
                                    </div>
                                    <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Dark CTA Banner */}
                <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6 dark:bg-neutral-800">
                    <div className="space-y-1.5">
                        <h2 className="text-xl sm:text-2xl font-bold">
                            {serviceDetailsContent.ctaTitle(service.title)}
                        </h2>
                        <p className="text-sm text-neutral-300">
                            {serviceDetailsContent.ctaDescription}
                        </p>
                    </div>
                    <Link
                        to={site.contact.to}
                        className="inline-flex items-center justify-center gap-1.5 bg-white text-neutral-900 hover:bg-neutral-200 text-sm font-medium px-5 py-3 rounded-xl transition-colors shrink-0 dark:text-neutral-100 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                    >
                        {site.contact.label}
                        <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Other Services */}
                <div className="space-y-5">
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                        {serviceDetailsContent.relatedTitle}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {otherServices.map((item) => (
                            <Link
                                key={item.id}
                                to={`/services/${item.slug}`}
                                className="group bg-white rounded-2xl p-5 border border-neutral-200/70 hover:shadow-md transition-all flex items-center justify-between gap-3 dark:bg-neutral-900 dark:border-neutral-700/70"
                            >
                                <div>
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                        {item.title}
                                    </p>
                                    <p className="text-xs text-neutral-600 mt-1 line-clamp-1 dark:text-neutral-300">
                                        {item.description}
                                    </p>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-neutral-600 dark:text-neutral-400 group-hover:text-neutral-900 shrink-0 transition-colors dark:group-hover:text-neutral-100" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
