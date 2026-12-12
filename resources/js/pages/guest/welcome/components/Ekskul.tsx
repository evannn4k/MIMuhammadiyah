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

const ekskulIcons = [Flag, Flame, Trophy, Target, Zap, Compass, Users, Award];

export default function Ekskul({ ekskuls }: { ekskuls: EkskulCard[] }) {
    return (
        <section className="py-16 bg-primary border-y border-border/60 text-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase">
                        Ekstrakurikuler
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-3 font-sans">
                        Kegiatan Ekstrakurikuler Siswa
                    </h2>
                    <p className="text-slate-100 mt-2 text-base">
                        Wadah pengembangan bakat, minat, kedisiplinan, serta
                        keterampilan siswa di luar jam pelajaran.
                    </p>
                </div>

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
