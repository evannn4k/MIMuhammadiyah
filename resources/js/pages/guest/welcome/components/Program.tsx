import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/shared/section-header";
import { programs } from "@/constants/programs";
import { BookOpen, Award, Shield, Activity, Heart, Sparkles } from "lucide-react";
import ProgramCard from "@/components/shared/ProgramCard";

const icons = [BookOpen, Award, Shield, Activity, Heart, Sparkles];

export default function Program() {
    return (
        <section
            id="program"
            className="scroll-mt-16 py-16 border-y border-border/60"
        >
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Program"
                    title="Belajar dan Bertumbuh Melalui Rutinitas"
                    description="Siswa didorong untuk mengoptimalkan potensi dan mengamalkan kebaikan dalam kehidupan sehari-hari melalui berbagai pembiasaan positf."
                    secondary
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                    {programs.map((program, index) => {
                        const IconComponent = icons[index % icons.length];
                        return (
                            <ProgramCard
                                key={program.id}
                                title={program.title}
                                description={program.description}
                                Icon={IconComponent}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}