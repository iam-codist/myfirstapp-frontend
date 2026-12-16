import { ArrowLeft, ArrowUpRight, Clapperboard, Layers3, RotateCcw, Sparkles, UsersRound } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { loadReviewDeck, type ReviewDeck } from "../services/projectReview";
import "./projectReview.css";

gsap.registerPlugin(useGSAP);

function initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function DeckPresentation({ deck, id }: { deck: ReviewDeck; id: string }) {
    const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const stage = useRef<HTMLDivElement>(null);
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

    useGSAP(() => {
        if (!playing || !stage.current) return;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const finish = () => {
            focusDeck.current = true;
            setPlaying(false);
        };
        const stopForReducedMotion = (event: MediaQueryListEvent) => {
            if (event.matches) finish();
        };
        media.addEventListener("change", stopForReducedMotion);
        const timeline = gsap.timeline({ onComplete: finish });
        stage.current.querySelectorAll<HTMLElement>("[data-deck-scene]").forEach((scene) => {
            timeline.fromTo(scene, { autoAlpha: 0, y: 24, scale: 0.96 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" })
                .to(scene, { autoAlpha: 0, y: -12, duration: 0.28, ease: "power2.in" }, "+=0.72");
        });
        return () => media.removeEventListener("change", stopForReducedMotion);
    }, { scope: stage, dependencies: [playing], revertOnUpdate: true });

    useEffect(() => {
        if (!playing && focusDeck.current) {
            heading.current?.focus({ preventScroll: true });
            focusDeck.current = false;
        }
    }, [playing]);

    return (
        <div className="project-deck" style={palette}>
            {playing && (
                <section ref={stage} aria-label="Project deck introduction" className="review-stage deck-intro relative grid min-h-[min(70dvh,39rem)] place-items-center overflow-hidden rounded-4xl px-6 py-20 text-center text-white">
                    <div aria-hidden="true" className="deck-aura" />
                    <div aria-hidden="true" className="deck-orbit pointer-events-none absolute size-72 rounded-full sm:size-96" />
                    <div aria-hidden="true" className="relative grid w-full max-w-4xl place-items-center">
                        <div data-deck-scene className="invisible col-start-1 row-start-1">
                            <Sparkles className="mx-auto mb-5 size-10 text-orange-200" />
                            <p className="text-4xl font-semibold tracking-tight sm:text-6xl">Welcome to the showcase</p>
                        </div>
                        <div data-deck-scene className="invisible col-start-1 row-start-1">
                            <p className="deck-caption">Meet the team</p>
                            <p className="text-balance text-5xl font-semibold tracking-tight sm:text-7xl">{deck.team}</p>
                        </div>
                        <div data-deck-scene className="invisible col-start-1 row-start-1">
                            <p className="deck-caption">Presenting</p>
                            <p className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{deck.project}</p>
                        </div>
                        {deck.contributors.map((person, index) => (
                            <div key={index} data-deck-scene className="invisible col-start-1 row-start-1">
                                <p className="deck-caption">Contributor {index + 1} of {deck.contributors.length}</p>
                                <p className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{person.name}</p>
                            </div>
                        ))}
                    </div>
                    <button type="button" className="absolute right-5 bottom-5 rounded-full border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10"
                        onClick={() => { focusDeck.current = true; setPlaying(false); }}>Skip intro</button>
                </section>
            )}

            {!playing && (
                <div className="review-enter">
                    <section className="review-stage relative overflow-hidden rounded-4xl p-7 text-white sm:p-14">
                        <div aria-hidden="true" className="deck-aura" />
                        <Layers3 aria-hidden="true" className="pointer-events-none absolute right-8 bottom-5 hidden size-40 text-orange-100/15 sm:block" strokeWidth={0.7} />
                        <div className="relative">
                            <p className="deck-caption">{deck.domain || "Project showcase"}</p>
                            <h1 ref={heading} tabIndex={-1} className="text-balance text-5xl font-semibold tracking-tight outline-none sm:text-7xl">{deck.team}</h1>
                            <p className="deck-accent mt-4 max-w-3xl text-balance text-2xl font-medium sm:text-4xl">{deck.project}</p>
                            {deck.description && <p className="mt-5 max-w-2xl whitespace-pre-line text-pretty leading-relaxed text-neutral-200">{deck.description}</p>}
                            <button type="button" className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold motion-reduce:hidden"
                                onClick={() => setPlaying(true)}><RotateCcw className="size-4" /> Replay intro</button>
                        </div>
                    </section>
                    <section aria-labelledby="contributor-title" className="mt-10">
                        <h2 id="contributor-title" className="mb-5 text-3xl font-semibold tracking-tight">Contributors</h2>
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {deck.contributors.map((person, index) => (
                                <li key={index} className="review-enter deck-profile rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
                                    style={{ animationDelay: `${index * 90}ms` }}>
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
    return (
        <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8 sm:py-10">
            <nav aria-label="Project deck" className="mb-5 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
                <Link to="/teams" className="inline-flex items-center gap-2"><ArrowLeft className="size-4" /> All teams</Link>
                <Link to="/leaderboard" className="inline-flex items-center gap-2">Leaderboard <ArrowUpRight className="size-4" /></Link>
            </nav>
            {!current && <p role="status" className="flex items-center gap-2"><Clapperboard className="size-4" /> Loading project deck…</p>}
            {current?.error && <div role="alert"><p>Unable to open this project deck.</p><button onClick={() => { setState(undefined); setRetry((value) => value + 1); }} className="mt-3 underline" type="button">Try again</button></div>}
            {current?.deck === null && <p>This project deck could not be found.</p>}
            {current?.deck && <DeckPresentation key={id} id={id} deck={current.deck} />}
        </div>
    );
}
