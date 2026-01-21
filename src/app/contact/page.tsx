import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactPage } from "./ContactPage";

export const metadata = {
    title: "Contact | VoidX",
    description:
        "Start your project with VoidX. Get in touch for web development, mobile apps, and AI automation solutions.",
};

export default function Contact() {
    return (
        <>
            <Navbar />
            <ContactPage />
            <Footer />
        </>
    );
}
