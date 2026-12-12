import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { products, productsContent } from "../data/products";

export default function ProductsSection() {
    return (
        <section className="bg-[#FAF8F6] py-16 lg:py-24 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
                    <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>{productsContent.badge}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {productsContent.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                        {productsContent.description}
                    </p>
                </div>

                {/* Product Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.name}
                            className={`rounded-3xl p-8 flex flex-col justify-between gap-8 transition-all duration-200 ${
                                product.featured
                                    ? "bg-neutral-900 text-white shadow-xl dark:bg-neutral-800"
                                    : "bg-white text-neutral-900 border border-neutral-200/70 shadow-sm hover:shadow-lg dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700/70"
                            }`}
                        >
                            <div className="space-y-5">
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${product.accent}`}
                                    >
                                        <product.icon className="w-5 h-5" />
                                    </div>
                                    <span
                                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                                            product.featured
                                                ? "bg-neutral-800 text-neutral-200"
                                                : "bg-[#FAF8F6] text-neutral-700 border border-neutral-200/70 dark:bg-neutral-950 dark:text-neutral-200 dark:border-neutral-700/70"
                                        }`}
                                    >
                                        {product.badge}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold">
                                        {product.name}
                                    </h3>
                                    <p
                                        className={`text-sm leading-relaxed ${
                                            product.featured
                                                ? "text-neutral-300"
                                                : "text-neutral-600 dark:text-neutral-300"
                                        }`}
                                    >
                                        {product.description}
                                    </p>
                                </div>
                            </div>

                            <Link
                                to="/about"
                                className={`inline-flex items-center justify-center gap-1.5 text-sm font-medium px-5 py-3 rounded-xl transition-colors ${
                                    product.featured
                                        ? "bg-white text-neutral-900 hover:bg-neutral-200 dark:text-neutral-100 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                                        : "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                                }`}
                            >
                                {productsContent.demoLabel}
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
