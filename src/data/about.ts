import { ShieldCheck, Target, Users, Zap } from "lucide-react";

export const stats = [
    { label: "Projects Delivered", value: "140+", accent: "bg-orange-200" },
    { label: "Client Satisfaction", value: "5.0 ★", accent: "bg-lime-200" },
    { label: "Team Experts", value: "12+", accent: "bg-sky-200" },
    { label: "Avg. Launch Time", value: "14 Days", accent: "bg-amber-200" },
];

export const values = [
    {
        icon: Zap,
        title: "Speed with Craft",
        description:
            "We move quickly without cutting corners—shipping clean, maintainable code built to last.",
        accent: "bg-orange-200 text-neutral-900",
    },
    {
        icon: Target,
        title: "Outcome Focused",
        description:
            "Every feature and design choice is tied directly to measurable business goals.",
        accent: "bg-lime-200 text-neutral-900",
    },
    {
        icon: ShieldCheck,
        title: "Transparent Process",
        description:
            "Clear timelines, direct communication, and zero guesswork from kickoff to launch.",
        accent: "bg-sky-200 text-neutral-900",
    },
    {
        icon: Users,
        title: "Long-Term Partners",
        description:
            "We stick around after launch to help you iterate, scale, and adapt as you grow.",
        accent: "bg-amber-200 text-neutral-900",
    },
];

export const aboutContent = {
    successTitle: "Message sent!",
    successDescription: "Thanks for reaching out. Our team will review your message and get back to you shortly.",
    resetLabel: "Send another message",
    nameLabel: "Full Name",
    emailLabel: "Email Address",
    messageLabel: "How can we help?",
    submitLabel: "Send Message",
    namePlaceholder: "Jane Doe",
    emailPlaceholder: "jane@company.com",
    messagePlaceholder: "Tell us a bit about your project, timeline, or goals...",
    badge: "About Us",
    title: "We build digital products teams love to use.",
    description: "My First App is a multidisciplinary team of engineers, designers, and problem-solvers dedicated to turning ambitious ideas into fast, reliable web, mobile, cloud, and AI solutions.",
    valuesTitle: "How we work",
    valuesDescription: "The principles behind every project we take on.",
    contactTitle: "Let's build something great together.",
    contactDescription: "Have a project in mind or just want to explore your options? Drop us a message and we'll get back to you within one business day.",
    email: "hello@myfirstapp.com",
    phone: "+1 (555) 123-4567",
    location: "Remote-first, Worldwide",
};
