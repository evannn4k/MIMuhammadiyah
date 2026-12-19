import { Link, usePage } from "@inertiajs/react";
import { DesktopNav } from "./components/desktop-nav";
import { MobileNav } from "./components/mobile-nav";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { contact, welcome } from "@/routes";
import { post as postRoute } from "@/routes";
import { gallery as galleryRoute } from "@/routes";
import { achievement as achievementRoute } from "@/routes";
import { profile as profilePage } from "@/routes";

type NavigationChild = {
    label: string;
    url?: string;
};

type NavigationLink = {
    label: string;
    url?: string;
    children?: NavigationChild[];
};

export const navigationLinks: NavigationLink[] = [
    { label: "Beranda", url: welcome.url() },
    {
        label: "Profil",
        url: profilePage.url(),
    },
    {
        label: "Informasi",
        children: [
            { label: "Berita", url: postRoute.url() },
            { label: "Pengumuman", url: "" },
            { label: "Prestasi", url: achievementRoute.url() },
            { label: "Galeri", url: galleryRoute.url() },
        ],
    },
    { label: "Program", url: `${welcome.url()}#program` },
    { label: "Kontak", url: contact.url() },
];

export default function Header() {
    const { profile } = usePage().props;

    const [solid, setSolid] = useState(true);

    useEffect(() => {
        const hero = document.querySelector("[data-hero]");

        if (!hero) {
            setSolid(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setSolid(!entry.isIntersecting),
            {
                threshold: 0,
                rootMargin: `-64px 0px 0px 0px`,
            },
        );

        observer.observe(hero);

        return () => observer.disconnect();
    }, []);

    return (
        <header
            className={cn(
                "fixed border-b inset-x-0 top-0 z-50 w-full transition-all duration-300 ease-in-out",
                solid
                    ? "bg-white/85  backdrop-blur-lg text-slate-800 p-2"
                    : "!text-white p-0 border-none",
            )}
        >
            <nav className="container mx-auto flex items-center justify-between px-4 h-14">
                <div className="flex h-full items-center gap-4">
                    <Link
                        href={"/"}
                        className="hidden lg:flex h-full items-center gap-3"
                    >
                        {profile.logo_url && (
                            <img
                                src={profile.logo_url}
                                className="h-full w-auto object-contain"
                            />
                        )}
                        <span className="text-lg font-semibold">
                            {profile.name ?? "-"}
                        </span>
                    </Link>
                    <span className="lg:hidden font-semibold">
                        {profile.name ?? "-"}
                    </span>
                </div>

                <DesktopNav />

                <div className="flex items-center gap-4 shrink-0">
                    <Link
                        href={"#"}
                        className="text-center text-white rounded-full bg-primary px-4 py-2 text-sm font-semibold shadow-sm transition-transform hover:scale-105 active:scale-95"
                    >
                        Daftar PPDB
                    </Link>
                    <Link
                        href="/login"
                        className="text-center text-white rounded-full bg-primary px-4 py-2 text-sm font-semibold shadow-sm transition-transform hover:scale-105 active:scale-95"
                    >
                        LOGIN ADMIN
                    </Link>
                    <MobileNav />
                </div>
            </nav>
        </header>
    );
}
