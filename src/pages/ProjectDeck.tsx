import { ArrowLeft, ArrowUpRight, Clapperboard, Layers3, RotateCcw, UsersRound } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { loadReviewDeck, startPresentationIfJudge, type ReviewDeck } from "../services/projectReview";
import DeckOpening from "../components/review/DeckOpening";
import "./projectReview.css";

gsap.registerPlugin(useGSAP);

function initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function DeckPresentation({ deck, id }: { deck: ReviewDeck; id: string }) {
    const [phase, setPhase] = useState<"playing" | "assembling" | "ready">(() =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "ready" : "playing");
    const showingDeck = phase !== "playing";
    const assembled = useRef<HTMLDivElement>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const focusDeck = useRef(false);
    const hue = (Number(id) * 137.508) % 360;
    const palette = {
        "--deck-main": `oklch(64% .23 ${hue})`,
        "--deck-second": `oklch(62% .24 ${(hue + 57) % 360})`,
        "--deck-third": `oklch(55% .22 ${(hue + 222) % 360})`,
        "--deck-accent": `oklch(89% .11 ${hue})`,
        "--deck-ink": `oklch(18% .035 ${hue})`,
    } as CSSProperties;

    const assembleDeck = useCallback(() => {
        setPhase((current) => current === "playing" ? "assembling" : current);
    }, []);

    const finishOpening = useCallback(() => {
        focusDeck.current = true;
        setPhase("ready");
    }, []);

    useGSAP(() => {
        const root = assembled.current;
        if (!showingDeck || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.timeline({ defaults: { ease: "power3.out" } })
            .from(root.querySelector("[data-deck-hero]"), { opacity: 0, y: 22, scale: 0.965, duration: 0.8 })
            .from(root.querySelectorAll("[data-deck-line]"), { opacity: 0, y: 20, duration: 0.65, stagger: 0.09 }, 0.12)
            .from(root.querySelectorAll("[data-deck-profile]"), { opacity: 0, y: 29, scale: 0.96, duration: 0.68, stagger: 0.11 }, 0.38);
    }, { scope: assembled, dependencies: [showingDeck], revertOnUpdate: true });

    useEffect(() => {
        if (phase === "ready" && focusDeck.current) {
            heading.current?.focus({ preventScroll: true });
            focusDeck.current = false;
        }
    }, [phase]);

    return (
        <div className="project-deck" style={palette}>
            {phase !== "ready" && <DeckOpening deck={deck} assembling={phase === "assembling"}
                onAssemble={assembleDeck} onFinish={finishOpening} />}

            {showingDeck && (
                <div ref={assembled}>
                    <section data-deck-hero className="review-stage deck-final-hero relative overflow-hidden rounded-4xl p-7 text-white sm:p-14">
                        <div aria-hidden="true" className="deck-aura" />
                        <div aria-hidden="true" className="opening-grid" />
                        <Layers3 aria-hidden="true" className="pointer-events-none absolute right-8 bottom-5 hidden size-40 text-orange-100/15 sm:block" strokeWidth={0.7} />
                        <div className="relative">
                            <p data-deck-line className="deck-caption">{deck.domain || "Project showcase"}</p>
                            <h1 ref={heading} data-deck-line tabIndex={-1} className="opening-title opening-title--team outline-none">
                                {deck.team}
                            </h1>
                            <p data-deck-line className="mt-4 max-w-3xl text-balance text-2xl font-semibold tracking-tight sm:text-4xl">
                                {/* Gradient treatment adapted from React Bits GradientText. See THIRD_PARTY_NOTICES.md. */}
                                <span className="deck-gradient-title">{deck.project}</span>
                            </p>
                            {deck.description && <p data-deck-line className="mt-5 max-w-2xl whitespace-pre-line text-pretty leading-relaxed text-neutral-200">{deck.description}</p>}
                            <button type="button" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold motion-reduce:hidden"
                                onClick={() => { window.scrollTo(0, 0); setPhase("playing"); }}>
                                <RotateCcw className="size-4" /> Replay intro</button>
                        </div>
                    </section>
                    <section aria-labelledby="contributor-title" className="mt-10">
                        <h2 id="contributor-title" className="mb-5 text-3xl font-semibold tracking-tight">Contributors</h2>
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {deck.contributors.map((person, index) => (
                                <li key={index} data-deck-profile className="deck-profile rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                                    <div aria-hidden="true" className="deck-avatar mb-5 grid size-14 place-items-center rounded-2xl text-lg font-bold">{initials(person.name)}</div>
                                    <h3 className="text-xl font-semibold">{person.name}</h3>
                                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{person.department || "Project contributor"}</p>
                                    <p className="mt-4 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300"><UsersRound className="size-4" aria-hidden="true" />{deck.team}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            )}
        </div>
    );
}

export default function ProjectDeck() {
    const { id = "" } = useParams();
    const [state, setState] = useState<{ id: string; deck?: ReviewDeck | null; error?: boolean }>();
    const [retry, setRetry] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        window.scrollTo(0, 0);
        loadReviewDeck(id, controller.signal).then((deck) => {
            if (!controller.signal.aborted) setState({ id, deck });
        }).catch(() => {
            if (!controller.signal.aborted) setState({ id, error: true });
        });
        return () => controller.abort();
    }, [id, retry]);

    const current = state?.id === id ? state : undefined;
    const hasDeck = !!current?.deck;
    const [presentationError, setPresentationError] = useState("");
    useEffect(() => {
        if (!hasDeck) return;
        const controller = new AbortController();
        void startPresentationIfJudge(id, controller.signal).catch(() => {
            if (!controller.signal.aborted) setPresentationError(id);
        });
        return () => controller.abort();
    }, [id, hasDeck]);

    return (
        <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8 sm:py-10">
            <nav aria-label="Project deck" className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
                <Link to="/teams" className="inline-flex items-center gap-2"><ArrowLeft className="size-4" /> All teams</Link>
                <Link to="/leaderboard" className="inline-flex items-center gap-2">Leaderboard <ArrowUpRight className="size-4" /></Link>
            </nav>
            {presentationError === id && <p role="status" className="mb-4 text-sm">Presentation status could not update. Reload to retry.</p>}
            {!current && <p role="status" className="flex items-center gap-2"><Clapperboard className="size-4" /> Loading project deck…</p>}
            {current?.error && <div role="alert"><p>Unable to open this project deck.</p><button onClick={() => { setState(undefined); setRetry((value) => value + 1); }} className="mt-3 underline" type="button">Try again</button></div>}
            {current?.deck === null && <p>This project deck could not be found.</p>}
            {current?.deck && <DeckPresentation key={id} id={id} deck={current.deck} />}
        </div>
    );
}
