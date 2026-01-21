import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ServicesPage } from "./ServicesPage";

export const metadata = {
    title: "Services | VoidX",
    description:
        "Web development, mobile apps, and AI automation services by VoidX. Building digital solutions that scale.",
};

export default function Services() {
    return (
        <>
            <Navbar />
            <ServicesPage />
            <Footer />
        </>
    );
}
