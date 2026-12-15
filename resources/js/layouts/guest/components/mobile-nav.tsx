import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { navigationLinks } from "../guest-header";
import { Link, usePage } from "@inertiajs/react";
import { Menu } from "lucide-react";

export function MobileNav() {
    const { profile } = usePage().props;

    return (
        <Sheet>
            <SheetTrigger asChild>
                <button
                    aria-label="Buka menu"
                    className="lg:hidden inline-flex items-center justify-center rounded-md p-2"
                >
                    <Menu className="h-5 w-5" />
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="lg:hidden bg-white">
                <SheetHeader className="flex justify-start text-left border-b">
                    <SheetTitle className="text-black">
                        {profile.name}
                    </SheetTitle>
                    <SheetDescription>
                        Akses cepat ke halaman utama.
                    </SheetDescription>
                </SheetHeader>
                <div className="flex h-full flex-col space-y-4 overflow-y-auto p-4">
                    <div className="flex flex-col space-y-1 text-sm">
                        {navigationLinks.map((link) =>
                            link.children ? (
                                <div
                                    key={link.label}
                                    className="flex flex-col gap-2 py-1"
                                >
                                    <span className="flex items-center gap-2 p-2 font-medium text-slate-700">
                                        {link.label}
                                    </span>
                                    <div className="ml-4 flex flex-col space-y-1 border-l pl-2">
                                        {link.children.map((child) =>
                                            child.url ? (
                                                <SheetClose
                                                    key={child.label}
                                                    asChild
                                                >
                                                    <Link
                                                        href={child.url}
                                                        className="flex items-center gap-2 font-medium text-slate-700 hover:text-primary p-2 rounded-md transition-colors"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </SheetClose>
                                            ) : (
                                                <span
                                                    key={child.label}
                                                    className="flex items-center justify-between gap-2 p-2 text-slate-400"
                                                >
                                                    {child.label}
                                                    <span className="text-xs">
                                                        Segera hadir
                                                    </span>
                                                </span>
                                            ),
                                        )}
                                    </div>
                                </div>
                            ) : link.url ? (
                                <SheetClose key={link.label} asChild>
                                    <Link
                                        href={link.url}
                                        className="flex items-center gap-2 font-medium text-slate-700 hover:text-primary p-2 rounded-md transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </SheetClose>
                            ) : null,
                        )}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
