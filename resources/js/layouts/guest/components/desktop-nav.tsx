import { Link } from "@inertiajs/react";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { navigationLinks } from "../guest-header";

export function DesktopNav() {
    return (
        <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
                {navigationLinks.map((link) =>
                    link.children ? (
                        <NavigationMenuItem key={link.label}>
                            <NavigationMenuTrigger className="bg-transparent px-3">
                                {link.label}
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-56 gap-1 p-1">
                                    {link.children.map((child) => (
                                        <li key={child.label}>
                                            {child.url ? (
                                                <NavigationMenuLink asChild>
                                                    <Link href={child.url}>
                                                        {child.label}
                                                    </Link>
                                                </NavigationMenuLink>
                                            ) : (
                                                <span className="flex items-center justify-between gap-2 rounded-sm p-2 text-sm text-muted-foreground">
                                                    {child.label}
                                                    <span className="text-xs">
                                                        Segera hadir
                                                    </span>
                                                </span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    ) : link.url ? (
                        <NavigationMenuItem key={link.label}>
                            <NavigationMenuLink
                                asChild
                                className={cn(
                                    navigationMenuTriggerStyle(),
                                    "bg-transparent px-3",
                                )}
                            >
                                <Link href={link.url}>{link.label}</Link>
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    ) : null,
                )}
            </NavigationMenuList>
        </NavigationMenu>
    );
}
