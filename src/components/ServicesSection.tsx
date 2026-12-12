import { useServiceCatalog } from "../services/serviceCatalog";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { servicesContent } from "../data/services";

export default function ServicesSection() {
    const { services, status } = useServiceCatalog();
    return (
        <section className="bg-[#FAF8F6] py-16 lg:py-24 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-3 max-w-xl">
                        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>{servicesContent.badge}</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                            {servicesContent.title}
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-600 max-w-md dark:text-neutral-300">
                        {servicesContent.description}
                    </p>
                </div>

                {status === "loading" && <p role="status">Loading services…</p>}
                {status === "error" && <p role="alert">Unable to load services. Refresh the page to try again.</p>}
                {status === "ready" && services.length === 0 && <p>No services are available yet.</p>}

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            className="group bg-white rounded-3xl p-7 sm:p-8 border border-neutral-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between dark:bg-neutral-900 dark:border-neutral-700/70"
                        >
                            <div>
                                <div className="flex items-start justify-between gap-4 mb-6">
                                    <div
                                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${service.accent}`}
                                    >
                                        <service.icon className="w-5 h-5" />
                                    </div>
                                    <span className="w-9 h-9 rounded-xl bg-neutral-100 group-hover:bg-neutral-900 group-hover:text-white text-neutral-700 flex items-center justify-center transition-colors dark:bg-neutral-800 dark:text-neutral-200 dark:group-hover:bg-neutral-700 dark:group-hover:text-white">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-neutral-600 mt-2 leading-relaxed dark:text-neutral-300">
                                    {service.description}
                                </p>
                            </div>

                            {/* Feature Pills */}
                            <ul className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800">
                                {service.features.map((feature, index) => (
                                    <li
                                        key={index}
                                        className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#FAF8F6] text-neutral-700 px-3 py-1.5 rounded-full border border-neutral-200/60 dark:bg-neutral-950 dark:text-neutral-200 dark:border-neutral-700/60"
                                    >
                                        <Check className="w-3 h-3 text-neutral-900 dark:text-neutral-100" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
