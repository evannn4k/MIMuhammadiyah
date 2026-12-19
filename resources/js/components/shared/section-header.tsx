import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
    title: string;
    description?: string;
    badge?: string;
    secondary?: boolean;
    icon?: React.ReactNode;
};

export function SectionHeader({
    title,
    description,
    badge,
    secondary = false,
    icon,
}: SectionHeaderProps) {
    return (
        <section className={cn(
            secondary ? "bg-white dark:bg-slate-800" : "bg-gradient-to-b from-slate-900 to-slate-800",
            "pt-24 pb-16"
        )}>
            <div className="container mx-auto px-6 text-center">
                {icon && (
                    <div className="mb-4 flex justify-center">
                        {icon}
                    </div>
                )}
                {badge && (
                    <span className="text-amber-600 font-semibold text-sm tracking-wider uppercase block mb-2 flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        {badge}
                    </span>
                )}
                <h2 className={cn(
                    "text-3xl lg:text-4xl font-bold mb-4 font-sans",
                    secondary ? "text-slate-900" : "text-white",
                    "tracking-tight"
                )}>
                    {title}
                </h2>
                {description && (
                    <p
                        className={cn(
                            "max-w-xl mx-auto text-base lg:text-lg",
                            secondary ? "text-slate-600" : "text-slate-300",
                            "mt-2 leading-relaxed"
                        )}
                        data-aos="fade-up"
                    >
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}