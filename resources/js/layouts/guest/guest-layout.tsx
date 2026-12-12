import { Head, usePage } from "@inertiajs/react";
import Footer from "./guest-footer";
import Header from "./guest-header";

export default function GuestLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { profile } = usePage().props;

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

            <div className="min-h-screen bg-white">
                <Header />
                {children}
                <Footer />
            </div>
        </>
    );
}
