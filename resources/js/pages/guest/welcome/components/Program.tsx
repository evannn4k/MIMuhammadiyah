import { Card, CardContent } from "@/components/ui/card";
import { ProgramCardProps } from "@/types/welcome";
import {
    BookOpen,
    Award,
    Shield,
    Activity,
    Heart,
    Sparkles,
} from "lucide-react";

const icons = [BookOpen, Award, Shield, Activity, Heart, Sparkles];

export default function Program({
    programs,
}: {
    programs: ProgramCardProps[];
}) {
    return (
        <section
            id="program"
            className="scroll-mt-16 py-16 border-y border-border/60"
        >
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                        Program Unggulan
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary mt-3 font-sans">
                        Program Unggulan Madrasah
                    </h2>
                    <p className="text-slate-600 mt-2 text-base">
                        Berbagai program pembentukan karakter dan keunggulan
                        akademik serta spiritual.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                    {programs.map((program, index) => {
                        const IconComponent = icons[index % icons.length];
                        return (
                            <Card
                                key={program.id}
                                className="border-white/30 rounded-4xl bg-white shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col items-center text-center group"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent className="w-7 h-7" />
                                </div>
                                <CardContent className="p-0 flex flex-col gap-2">
                                    <h3 className="text-lg font-semibold text-slate-900 font-sans">
                                        {program.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                                        {program.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
