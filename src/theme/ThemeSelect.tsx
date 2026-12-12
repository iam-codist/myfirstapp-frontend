import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useId, useRef, useState } from "react";
import { useTheme } from "./themeContext";

const options = [
    { value: "system", label: "System", icon: Monitor },
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
] as const;

export default function ThemeSelect({ floating = false }: { floating?: boolean }) {
    const { preference, setPreference } = useTheme();
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const menuId = useId();
    const current = options.find((option) => option.value === preference) ?? options[0];
    const Icon = current.icon;

    function closeMenu() {
        setOpen(false);
        trigger.current?.focus();
    }

    return (
        <div
            className="relative shrink-0"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpen(false);
                }
            }}
            onKeyDown={(event) => {
                if (event.key === "Escape" && open) {
                    event.stopPropagation();
                    closeMenu();
                }
            }}
        >
            <button
                ref={trigger}
                type="button"
                aria-label={`Theme: ${current.label}`}
                aria-expanded={open}
                aria-controls={open ? menuId : undefined}
                onClick={() => setOpen(!open)}
                className={`inline-flex cursor-pointer items-center justify-center border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 ${floating ? "size-11 rounded-full shadow-lg" : "size-9 rounded-xl"}`}
            >
                <Icon aria-hidden="true" className="size-4" />
            </button>

            {open && (
                <div
                    id={menuId}
                    role="group"
                    aria-label="Theme options"
                    className={`absolute right-0 z-20 w-32 rounded-xl border border-neutral-200 bg-white p-1 text-neutral-900 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 ${floating ? "bottom-full mb-2" : "top-full mt-2"}`}
                >
                    {options.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={preference === value}
                            onClick={() => {
                                setPreference(value);
                                closeMenu();
                            }}
                            className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-neutral-100 focus-visible:bg-neutral-100 dark:hover:bg-neutral-800 dark:focus-visible:bg-neutral-800"
                        >
                            {label}
                            {preference === value && <Check aria-hidden="true" className="size-4" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
