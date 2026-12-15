import { Head } from "@inertiajs/react";
import Faq from "@/pages/guest/welcome/components/Faq";
import type { ContactInfo } from "@/types/contact";
import ContactInfoSection from "./components/ContactInfoSection";
import ContactSection from "./components/ContactSection";
import { GuestPageHeader } from "@/components/shared/guest-page-header";

interface ContactPageProps {
    contact: ContactInfo;
}

export default function ContactPage({ contact }: ContactPageProps) {
    return (
        <>
            <Head title="Kontak" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Hubungi Kami"
                    description="Sampaikan pertanyaan, saran, atau kebutuhan informasi Anda kepada MI Muhammadiyah Gempolsewu."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <ContactInfoSection contact={contact} />
                        <ContactSection contact={contact} />
                        <Faq />
                    </div>
                </section>
            </main>
        </>
    );
}
