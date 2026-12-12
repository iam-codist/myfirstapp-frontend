import { useRef } from "react";
import { Sparkles, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { testimonials, testimonialsContent } from "../data/testimonials";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TestimonialsSection() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.set(".testimonials-header", { y: 28, opacity: 0 });
            gsap.set(".testimonial-card", { y: 40, opacity: 0, scale: 0.96 });
            gsap.set(".testimonial-star", { scale: 0, opacity: 0 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });

            tl.to(".testimonials-header", {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
            })
                .to(
                    ".testimonial-card",
                    {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.7,
                        stagger: 0.14,
                        ease: "power3.out",
                    },
                    "-=0.35",
                )
                .to(
                    ".testimonial-star",
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.3,
                        stagger: 0.03,
                        ease: "back.out(2)",
                    },
                    "-=0.45",
                );
        },
        { scope: sectionRef },
    );

    return (
        <section ref={sectionRef} className="bg-[#FAF8F6] py-16 lg:py-24 dark:bg-neutral-950">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="testimonials-header text-center max-w-2xl mx-auto space-y-3 mb-12">
                    <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>{testimonialsContent.badge}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {testimonialsContent.title}
                    </h2>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((item) => (
                        <div
                            key={item.name}
                            className="testimonial-card bg-white rounded-3xl p-7 border border-neutral-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-[box-shadow,translate] duration-200 flex flex-col justify-between gap-6 dark:bg-neutral-900 dark:border-neutral-700/70"
                        >
                            <div className="space-y-4">
                                {/* 5 Stars */}
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="testimonial-star w-4 h-4 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                </div>
                                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed dark:text-neutral-200">
                                    &ldquo;{item.quote}&rdquo;
                                </p>
                            </div>

                            <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${item.avatarBg}`}
                                >
                                    {item.initials}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                                        {item.name}
                                    </p>
                                    <p className="text-xs text-neutral-600 dark:text-neutral-300">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
