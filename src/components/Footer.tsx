import { ArrowUpRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceCatalog } from "../services/serviceCatalog";
import { legalLinks, site } from "../data/site";

export default function Footer() {
    const { services } = useServiceCatalog();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="px-4 pt-12 pb-6">
            <div className="max-w-4xl mx-auto bg-neutral-900 text-white rounded-3xl shadow-lg p-8 md:p-10 dark:bg-neutral-800">
                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-neutral-800">
                    {/* Brand & CTA */}
                    <div className="md:col-span-5 space-y-4">
                        <Link
                            to={site.home.to}
                            className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
                        >
                            <Zap className="w-5 h-5" />
                            {site.name}
                        </Link>
                        <p className="text-sm text-neutral-300 leading-relaxed max-w-xs">
                            {site.description}
                        </p>
                        <div className="pt-1">
                            <Link
                                to={site.contact.to}
                                className="inline-flex items-center gap-1.5 bg-white text-neutral-900 hover:bg-neutral-200 text-sm font-medium px-4 py-2 rounded-xl transition-colors dark:text-neutral-100 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                            >
                                {site.contact.label}
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-3 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                            {site.navigationLabel}
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {[site.home, site.about].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-neutral-300 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services (Synced with Header) */}
                    <div className="md:col-span-4 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                            {site.servicesLabel}
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {services.map((service) => (
                                <li key={service.id}>
                                    <Link
                                        to={`/services/${service.slug}`}
                                        className="text-neutral-300 hover:text-white transition-colors"
                                    >
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-300">
                    <p>© {currentYear} {site.name}. {site.rightsNotice}</p>
                    <div className="flex items-center gap-6">
                        {legalLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
