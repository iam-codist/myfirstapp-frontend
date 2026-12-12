import { Minus, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { faqs, faqContent } from "../data/faqs";

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-[#FAF8F6] py-16 lg:py-24 dark:bg-neutral-950">
            <div className="max-w-3xl mx-auto px-6">
                {/* Header */}
                <div className="text-center space-y-3 mb-12">
                    <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>{faqContent.badge}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {faqContent.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                        {faqContent.description}
                    </p>
                </div>

                {/* Accordion */}
                <div className="space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={faq.question}
                                className="bg-white rounded-2xl border border-neutral-200/70 shadow-sm overflow-hidden dark:bg-neutral-900 dark:border-neutral-700/70"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : index)
                                    }
                                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                >
                                    <span className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                                        {faq.question}
                                    </span>
                                    <span
                                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                            isOpen
                                                ? "bg-neutral-900 text-white"
                                                : "bg-[#FAF8F6] text-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"
                                        }`}
                                    >
                                        {isOpen ? (
                                            <Minus className="w-4 h-4" />
                                        ) : (
                                            <Plus className="w-4 h-4" />
                                        )}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="px-6 pb-5 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4 dark:text-neutral-300 dark:border-neutral-800">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
