import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
    title: string;
    description?: string;
    badge?: string;
    secondary?: boolean;
    icon?: React.ReactNode;
    children?: React.ReactNode;
};

export function SectionHeader({
    title,
    description,
    badge,
    secondary = false,
    icon,
}: SectionHeaderProps) {
    const textClass = secondary ? "text-primary" : "text-white";

    const descriptionClass = secondary ? "text-slate-600" : "text-slate-300";

    const badgeColor = secondary ? "text-blue-500" : "text-amber-300";

    return (
        <section className={cn("max-w-2xl mx-auto mb-16")}>
            <div
                className="container mx-auto px-6 text-center flex flex-col gap-4"
                data-aos="fade-up"
            >
                {icon && <div className="flex justify-center">{icon}</div>}
                {badge && (
                    <span
                        className={cn(
                            "font-semibold text-sm tracking-wider uppercase block mb-2",
                            badgeColor,
                        )}
                    >
                        {badge}
                    </span>
                )}
                <h2
                    className={cn(
                        "text-3xl lg:text-4xl font-bold font-sans",
                        textClass,
                        "tracking-tight",
                    )}
                >
                    {title}
                </h2>
                {description && (
                    <p
                        className={cn(
                            "max-w-xl mx-auto text-base lg:text-lg",
                            descriptionClass,
                            "mt-2 leading-relaxed",
                        )}
                    >
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}
