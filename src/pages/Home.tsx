import Hero from "../components/Hero";
import ClientsSection from "../components/ClientsSection";
import ServicesSection from "../components/ServicesSection";
import ProductsSection from "../components/ProductsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FaqSection from "../components/FaqSection";
import WorksSection from "../components/WorksSection";

export default function Home() {
    return (
        <main className="bg-[#FAF8F6] dark:bg-neutral-950">
            <Hero />
            <ClientsSection />
            <ServicesSection />
            <WorksSection />
            <ProductsSection />
            <TestimonialsSection />
            <FaqSection />
        </main>
    );
}
