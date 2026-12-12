import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { navigationLinks } from "../guest-header";
import { Link } from "@inertiajs/react";
import { Menu } from "lucide-react";

export function MobileNav() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <button className="lg:hidden inline-flex items-center justify-center rounded-md p-2">
                    <Menu className="h-5 w-5" />
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="lg:hidden">
                <SheetHeader className="flex justify-start text-left">
                    <SheetTitle>Menu Navigasi</SheetTitle>
                    <SheetDescription>Akses cepat ke halaman utama.</SheetDescription>
                </SheetHeader>
                <div className="flex h-full flex-col space-y-4 p-4">
                    <div className="flex flex-col space-y-4 text-sm">
                        {navigationLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.url}
                                className="flex items-center gap-2 font-medium text-slate-700 hover:text-primary p-2 rounded-md transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}