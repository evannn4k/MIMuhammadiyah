import { Card, CardContent } from "@/components/ui/card";

interface ProgramCardProps {
    title: string;
    description: string;
    Icon: React.ComponentType<{ className?: string }>;
}

export default function ProgramCard({
    title,
    description,
    Icon,
}: ProgramCardProps) {
    return (
        <Card className="border-white/30 rounded-4xl bg-white shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col items-center text-center group">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <CardContent className="p-0 flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-slate-900 font-sans">
                    {title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
}
