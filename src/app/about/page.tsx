import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutPage } from "./AboutPage";

export const metadata = {
    title: "About | VoidX",
    description:
        "Learn about VoidX - where award-winning design meets AI efficiency. Our philosophy and approach to digital solutions.",
};

export default function About() {
    return (
        <>
            <Navbar />
            <AboutPage />
            <Footer />
        </>
    );
}
