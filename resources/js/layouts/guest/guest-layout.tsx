import { Head, usePage } from "@inertiajs/react";
import Footer from "./guest-footer";
import Header from "./guest-header";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Cta from "@/pages/guest/welcome/components/Cta";
import { toast } from "sonner";

export default function GuestLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { flash, profile } = usePage().props;

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
        if (flash.error) {
            toast.error(flash.error);
        }
    }, [flash.timestamp]);
    
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    useEffect(() => {
        document.documentElement.classList.remove("dark");
    }, []);

    return (
        <>
            {profile.logo_url && (
                <Head>
                    <link
                        rel="icon"
                        href={profile.logo_url}
                        head-key="favicon"
                    />
                </Head>
            )}

            <div className="force-light min-h-screen bg-white">
                <Header />
                {children}
                <Cta />
                <Footer />
            </div>
        </>
    );
}
