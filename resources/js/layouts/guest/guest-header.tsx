import { Link, usePage } from "@inertiajs/react";
import { SchoolProfileGeneral } from "@/types/school-profile";
import { Menu } from "lucide-react";
import { DesktopNav } from "./components/desktop-nav";
import { MobileNav } from "./components/mobile-nav";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const navigationLinks = [
    { label: "Beranda", url: "#" },
    { label: "Profil", url: "#" },
    { label: "Berita", url: "#" },
    { label: "Pengumuman", url: "#" },
    { label: "Program", url: "#" },
    { label: "Kontak", url: "#" },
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
                "fixed border-b border-transparent inset-x-0 top-0 z-50 h-16 w-full transition-all duration-300 ease-in-out",
                solid
                    ? " border-white/30 bg-white/80  backdrop-blur-lg text-slate-800"
                    : "!text-white",
            )}
        >
            <nav className="container mx-auto flex items-center justify-between px-6 py-2 h-16">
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
                        href={""}
                        className="text-center text-white rounded-full bg-primary px-4 py-2 text-sm font-semibold shadow-sm transition-transform hover:scale-105 active:scale-95"
                    >
                        Daftar PPDB
                    </Link>

                    <MobileNav />
                </div>
            </nav>
        </header>
    );
}
