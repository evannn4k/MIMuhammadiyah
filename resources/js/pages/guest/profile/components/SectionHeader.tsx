import { CheckCircle2 } from "lucide-react";

interface SectionHeaderProps {
    badge: string;
    title: string;
    className?: string;
}

export default function SectionHeader({
    badge,
    title,
    className,
}: SectionHeaderProps) {
    return (
        <div className={`max-w-2xl mx-auto mb-16 text-center ${className ?? ""}`}>
            <span className="text-amber-600 font-semibold text-sm tracking-wider uppercase block mb-2 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {badge}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 font-sans">
                {title}
            </h2>
        </div>
    );
}
