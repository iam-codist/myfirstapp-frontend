import { useRef } from "react";
import { Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clientRows, clientsContent } from "../data/clients";

gsap.registerPlugin(ScrollTrigger);

export default function ClientsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
    const tweensRef = useRef<gsap.core.Tween[]>([]);

    useGSAP(
        () => {
            // Header entrance
            gsap.from(".clients-header", {
                y: 28,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 82%",
                    once: true,
                },
            });

            // Infinite alternating marquee rows
            tweensRef.current = trackRefs.current.map((track, index) => {
                if (!track) return null as unknown as gsap.core.Tween;

                const isReverse = index % 2 === 1;
                const duration = [26, 30, 24][index] ?? 26;

                return gsap.fromTo(
                    track,
                    { xPercent: isReverse ? -50 : 0 },
                    {
                        xPercent: isReverse ? 0 : -50,
                        duration,
                        ease: "none",
                        repeat: -1,
                    },
                );
            });
        },
        { scope: sectionRef },
    );

    const handleRowHover = (index: number, isPaused: boolean) => {
        const tween = tweensRef.current[index];
        if (!tween) return;
        gsap.to(tween, {
            timeScale: isPaused ? 0 : 1,
            duration: 0.4,
            ease: "power2.out",
        });
    };

    return (
        <section
            ref={sectionRef}
            className="bg-[#FAF8F6] py-16 lg:py-24 overflow-hidden dark:bg-neutral-950"
        >
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="clients-header text-center max-w-2xl mx-auto space-y-3 mb-12">
                    <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-neutral-200/70 text-xs font-medium text-neutral-700 dark:bg-neutral-900 dark:border-neutral-700/70 dark:text-neutral-200">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>{clientsContent.badge}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {clientsContent.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed dark:text-neutral-300">
                        {clientsContent.description}
                    </p>
                </div>
            </div>

            {/* 3-Row Infinite Marquee */}
            <div className="relative max-w-6xl mx-auto">
                {/* Edge Fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF8F6] to-transparent z-10 dark:from-neutral-950" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF8F6] to-transparent z-10 dark:from-neutral-950" />

                <div className="space-y-4">
                    {clientRows.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            className="overflow-hidden"
                            onMouseEnter={() => handleRowHover(rowIndex, true)}
                            onMouseLeave={() => handleRowHover(rowIndex, false)}
                        >
                            {/* Duplicated track for seamless loop */}
                            <div
                                ref={(el) => {
                                    trackRefs.current[rowIndex] = el;
                                }}
                                className="flex w-max"
                            >
                                {[0, 1].map((dupIndex) => (
                                    <div
                                        key={dupIndex}
                                        className="flex items-center gap-4 pr-4 shrink-0"
                                    >
                                        {row.map((client) => (
                                            <div
                                                key={`${dupIndex}-${client.name}`}
                                                className="inline-flex items-center gap-3 bg-white pl-2.5 pr-5 py-2 rounded-2xl border border-neutral-200/70 shadow-sm hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-700/70"
                                            >
                                                <span
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${client.bg} ${client.text ?? ""}`}
                                                >
                                                    {client.badge}
                                                </span>
                                                <span className="text-sm sm:text-base font-semibold text-neutral-900 whitespace-nowrap dark:text-neutral-100">
                                                    {client.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
