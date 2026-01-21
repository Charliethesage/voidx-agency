import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PortfolioPage } from "./PortfolioPage";

export const metadata = {
    title: "Portfolio | VoidX",
    description:
        "Explore our work. Case studies of websites, mobile apps, and AI solutions we've built for clients.",
};

export default function Portfolio() {
    return (
        <>
            <Navbar />
            <PortfolioPage />
            <Footer />
        </>
    );
}
