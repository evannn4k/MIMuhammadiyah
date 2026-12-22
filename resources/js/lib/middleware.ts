import { usePage } from "@inertiajs/react";
import type { Auth } from "@/types";

const ADMIN_ROLES = ["admin"];

export function hasPermission(
    auth: Auth | undefined,
    permission?: string | string[],
): boolean {
    if (!permission) {
        return true;
    }

    if (auth?.roles?.some((role) => ADMIN_ROLES.includes(role))) {
        return true;
    }

    const userPermission = auth?.permissions ?? [];

    if (Array.isArray(permission)) {
        return permission.some((p) => userPermission.includes(p));
    }

    return userPermission.includes(permission);
}

export function can(permission: string | string[]): boolean {
    const { auth } = usePage().props;

    return hasPermission(auth, permission);
}
