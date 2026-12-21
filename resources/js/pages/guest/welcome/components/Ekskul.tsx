import { Card, CardContent, CardGlass } from "@/components/ui/card";
import { EkskulCard } from "@/types/welcome";
import {
    Award,
    Compass,
    Flag,
    Flame,
    Target,
    Trophy,
    Users,
    Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const ekskulIcons = [Flag, Flame, Trophy, Target, Zap, Compass, Users, Award];

export default function Ekskul({ ekskuls }: { ekskuls: EkskulCard[] }) {
    return (
        <section className="py-16 bg-primary border-y border-border/60 text-white">
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Ekstrakurikuler"
                    title="Ruang Mengembangkan Potensi Setiap Anak"
                    description="Kegiatan ekstrakurikuler merupakan wadah bagi siswa untuk menggali bakat, melatih keterampilan, serta menguatkan rasa percaya diri."
                />

                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {ekskuls.map((item, index) => {
                        const IconComponent =
                            ekskulIcons[index % ekskulIcons.length];
                        return (
                            <CardGlass
                                key={item.id}
                                className="rounded-4xl p-6 flex flex-col items-center text-center text-white"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-4">
                                    <IconComponent className="w-7 h-7" />
                                </div>
                                <CardContent className="p-0 flex flex-col gap-2">
                                    <h3 className="text-base font-semibold font-sans">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-100 line-clamp-2 leading-relaxed">
                                        {item.description}
                                    </p>
                                </CardContent>
                            </CardGlass>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
