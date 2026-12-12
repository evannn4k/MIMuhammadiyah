import { BookOpen } from 'lucide-react';

interface ProgramCardProps {
    title: string;
    image: string | null;
    description: string;
}

export function ProgramCard({ title, image, description }: ProgramCardProps) {
    return (
        <div className="rounded-[40px] bg-white/10 p-8 text-center backdrop-blur-sm">
            <div className="mb-6 flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-white" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-[24px] font-medium text-white">{title}</h3>
            <p className="text-[18px] text-slate-200">{description}</p>
        </div>
    );
}
