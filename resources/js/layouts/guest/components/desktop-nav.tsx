import { Link } from "@inertiajs/react";
import { navigationLinks } from "../guest-header";

export function DesktopNav() {
    return (
        <div className="hidden items-center gap-6 lg:flex">
            {navigationLinks.map((link) => (
                <Link
                    key={link.label}
                    href={link.url}
                    className="flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
                >
                    {link.label}
                </Link>
            ))}
        </div>
    );
}