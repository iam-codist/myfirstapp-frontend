import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ReviewDeck } from "../../services/projectReview";

gsap.registerPlugin(useGSAP, SplitText);

type Scene = {
    label: string;
    title: string;
    detail?: string;
    effect: "welcome" | "team" | "project" | "contributor";
};

export default function DeckOpening({ deck, assembling, onAssemble, onFinish }: {
    deck: ReviewDeck;
    assembling: boolean;
    onAssemble: () => void;
    onFinish: () => void;
}) {
    const stage = useRef<HTMLDialogElement>(null);
    const opening = useRef<gsap.core.Timeline>(null);

    const scenes: Scene[] = [
        { label: "ST04 Project Review", title: "Welcome to the showcase", effect: "welcome" },
        { label: "The team", title: deck.team, effect: "team" },
        { label: "Presenting", title: deck.project, detail: deck.domain ?? undefined, effect: "project" },
        ...deck.contributors.map((person, index): Scene => ({
            label: `Contributor ${index + 1} of ${deck.contributors.length}`,
            title: person.name,
            detail: person.department ?? undefined,
            effect: "contributor",
        })),
    ];

    useGSAP(() => {
        const root = stage.current;
        if (!root) return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const stopForReducedMotion = (event: MediaQueryListEvent) => {
            if (event.matches) onFinish();
        };
        if (motion.matches) {
            queueMicrotask(onFinish);
            return;
        }
        root.showModal();
        motion.addEventListener("change", stopForReducedMotion);

        const timeline = gsap.timeline({ onComplete: onAssemble });
        opening.current = timeline;
        const revealCuts: SplitText[] = [];
        const progress = root.querySelectorAll("[data-opening-progress]");
        const sweep = root.querySelector("[data-opening-sweep]");
        const rings = root.querySelectorAll("[data-opening-ring]");
        const light = root.querySelector("[data-opening-light]");
        const panels = root.querySelectorAll<HTMLElement>("[data-opening-scene]");

        panels.forEach((panel, index) => {
            const title = panel.querySelector<HTMLElement>("[data-opening-title]")!;
            const caption = panel.querySelectorAll("[data-opening-caption]");
            const effect = panel.dataset.openingScene;
            const split = SplitText.create(title, {
                type: effect === "team" ? "words,chars" : "words",
                wordsClass: "opening-word",
                charsClass: "opening-character",
            });
            revealCuts.push(split);
            const tokens = effect === "team" ? split.chars : split.words;
            const cue = `scene-${index}`;
            const isProject = effect === "project";
            const entrance = effect === "team"
                ? { yPercent: 80, rotateX: -75, scale: 0.8 }
                : isProject
                    ? { yPercent: 36, rotateX: -38, filter: "blur(11px)" }
                    : { yPercent: 35, filter: "blur(7px)" };

            timeline.addLabel(cue)
                .set(panel, { autoAlpha: 1 }, cue)
                .fromTo(caption, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.12 }, cue)
                .fromTo(tokens, { autoAlpha: 0, ...entrance }, {
                    autoAlpha: 1, yPercent: 0, rotateX: 0, scale: 1, filter: "blur(0px)",
                    duration: isProject ? 0.8 : 0.68,
                    stagger: { amount: isProject ? 0.34 : 0.24, from: effect === "team" ? "center" : "start" },
                    ease: "power3.out",
                }, `${cue}+=0.10`)
                .to(progress[index], { scaleX: 1, duration: isProject ? 2.05 : 1.65, ease: "none" }, cue);

            if (sweep && (effect === "team" || isProject)) {
                timeline.fromTo(sweep, { xPercent: -150, opacity: 0 }, { xPercent: 170, opacity: 0.65, duration: 1.15, ease: "power2.out", immediateRender: false }, cue)
                    .to(sweep, { opacity: 0, duration: 0.25 }, `${cue}+=0.91`)
                    .fromTo(rings, { scale: 0.85, opacity: 0.22 }, { scale: 1.32, opacity: 0, duration: 1.28, stagger: 0.14, ease: "power2.out", immediateRender: false }, cue);
            }

            if (light) {
                timeline.fromTo(light, { opacity: 0, scale: 0.72 }, {
                    opacity: isProject ? 0.68 : 0.45, scale: 1.1, duration: 0.58,
                    ease: "power2.out", immediateRender: false,
                }, cue).to(light, { opacity: 0, scale: 1.28, duration: 0.88 }, `${cue}+=0.58`);
            }

            if (index < panels.length - 1) {
                timeline.to(panel, { autoAlpha: 0, y: -11, duration: 0.28, ease: "power2.in" }, `${cue}+=${isProject ? 1.86 : 1.48}`);
            }
        });

        return () => {
            motion.removeEventListener("change", stopForReducedMotion);
            revealCuts.forEach((split) => split.revert());
            if (root.open) root.close();
            opening.current = null;
        };
    }, { scope: stage });

    useGSAP(() => {
        const root = stage.current;
        if (!assembling || !root?.open) return;
        opening.current?.pause();
        gsap.timeline({ onComplete: onFinish, defaults: { ease: "power3.inOut" } })
            .to(root.querySelector("[data-opening-content]"), { opacity: 0, scale: 1.045, y: -12, duration: 0.34 })
            .to(root, { opacity: 0, clipPath: "inset(3% 3% 3% 3% round 28px)", duration: 0.72 }, 0.08);
    }, { scope: stage, dependencies: [assembling], revertOnUpdate: true });

    return (
        <dialog ref={stage} aria-label="Project deck introduction" aria-modal="true"
            data-assembling={assembling || undefined}
            onCancel={(event) => { event.preventDefault(); onAssemble(); }}
            className="review-stage deck-opening isolate place-items-center overflow-hidden px-5 py-20 text-center text-white sm:px-10">
            <div className="deck-aura" aria-hidden="true" />
            <div className="opening-grid" aria-hidden="true" />
            <div className="opening-dust" aria-hidden="true" />
            <div className="opening-light" data-opening-light aria-hidden="true" />
            <div className="opening-rings" aria-hidden="true"><i data-opening-ring /><i data-opening-ring /><i data-opening-ring /></div>
            <div className="opening-sweep" data-opening-sweep aria-hidden="true" />
            <div className="opening-progress" aria-hidden="true">
                {scenes.map((scene, index) => <span key={index}><i data-opening-progress title={scene.label} /></span>)}
            </div>
            <div data-opening-content className="relative grid w-full max-w-5xl place-items-center" aria-hidden="true">
                {scenes.map((scene, index) => (
                    <div key={index} data-opening-scene={scene.effect} className="invisible col-start-1 row-start-1 min-w-0">
                        {scene.effect === "welcome" && <Sparkles className="deck-accent mx-auto mb-5 size-9" />}
                        <p data-opening-caption className="deck-caption">{scene.label}</p>
                        <p data-opening-title className={`opening-title opening-title--${scene.effect}`}>{scene.title}</p>
                        {scene.detail && <p data-opening-caption className="mt-5 text-sm font-medium text-neutral-200 sm:text-base">{scene.detail}</p>}
                    </div>
                ))}
            </div>
            <button type="button" onClick={onAssemble} aria-disabled={assembling}
                className="opening-skip absolute inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                Skip intro <ArrowRight className="size-4" aria-hidden="true" />
            </button>
        </dialog>
    );
}
