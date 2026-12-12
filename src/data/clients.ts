interface ClientItem {
    name: string;
    badge: string;
    bg: string;
    text?: string;
}

export const clientRows: ClientItem[][] = [
    [
        { name: "Travelata", badge: "T", bg: "bg-sky-500", text: "text-white" },
        {
            name: "Tele2",
            badge: "t2",
            bg: "bg-neutral-900",
            text: "text-white",
        },
        {
            name: "S7 Airlines",
            badge: "S7",
            bg: "bg-lime-400",
            text: "text-neutral-900",
        },
        {
            name: "Joom",
            badge: "J",
            bg: "bg-white border border-neutral-200",
            text: "text-rose-600",
        },
        {
            name: "Lazada",
            badge: "Laz",
            bg: "bg-indigo-600",
            text: "text-white",
        },
        {
            name: "KuCoin",
            badge: "K",
            bg: "bg-emerald-400",
            text: "text-white",
        },
    ],
    [
        {
            name: "Kikoff",
            badge: "K",
            bg: "bg-emerald-500",
            text: "text-white",
        },
        {
            name: "Binomo",
            badge: "⚡",
            bg: "bg-amber-300",
            text: "text-neutral-900",
        },
        {
            name: "Hoff",
            badge: "Hoff",
            bg: "bg-white border border-neutral-200",
            text: "text-red-600",
        },
        {
            name: "Binance",
            badge: "❖",
            bg: "bg-neutral-800",
            text: "text-amber-400",
        },
        {
            name: "Alibaba Group",
            badge: "a",
            bg: "bg-orange-500",
            text: "text-white",
        },
    ],
    [
        { name: "Sunlight", badge: "S", bg: "bg-red-600", text: "text-white" },
        {
            name: "InDrive",
            badge: "iD",
            bg: "bg-lime-400",
            text: "text-neutral-900",
        },
        { name: "Kion", badge: "K", bg: "bg-fuchsia-600", text: "text-white" },
        { name: "Stripe", badge: "S", bg: "bg-violet-600", text: "text-white" },
        {
            name: "Linear",
            badge: "L",
            bg: "bg-neutral-900",
            text: "text-white",
        },
    ],
];

export const clientsContent = {
    badge: "Trusted Worldwide",
    title: "Our Clients",
    description: "Forward-thinking brands trust My First App to drive scalable growth and build products users love.",
};
