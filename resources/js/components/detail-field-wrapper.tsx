import * as React from "react";
import { cn } from "@/lib/utils";

interface DetailFieldWrapperProps {
    children: React.ReactNode;
    cols?: 1 | 2 | 3 | 4 | 5 | 6;
    className?: string;
}

export default function DetailFieldWrapper({
    children,
    cols = 1,
    className,
}: DetailFieldWrapperProps) {
    return (
        <div
            className={cn(
                "grid gap-4",
                {
                    "grid-cols-1": cols === 1,
                    "sm:grid-cols-2": cols === 2,
                    "sm:grid-cols-3": cols === 3,
                    "sm:grid-cols-4": cols === 4,
                    "sm:grid-cols-5": cols === 5,
                    "sm:grid-cols-6": cols === 6,
                },
                className,
            )}
        >
            {children}
        </div>
    );
}
