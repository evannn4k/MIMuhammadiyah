import { usePage } from "@inertiajs/react";

import AppLogoIcon from "@/components/app-logo-icon";

export default function AppLogo() {
    const { profile } = usePage().props;

    return (
        <>
            <div className="size-8 aspect-square rounded-lg overflow-hidden">
                {profile.logo_url && (
                    <img
                        src={profile.logo_url}
                        className="h-full w-auto object-contain"
                    />
                )}
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 font-semibold">
                    {profile.name}
                </span>
            </div>
        </>
    );
}
