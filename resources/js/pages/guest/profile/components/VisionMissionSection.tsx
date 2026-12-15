import { Eye, Target, CheckCircle2 } from "lucide-react";

interface VisionMissionSectionProps {
    vision: string;
    mission: string[];
}

export default function VisionMissionSection({
    vision,
    mission,
}: VisionMissionSectionProps) {
    return (
        <section
            className="py-20 bg-slate-100/60"
            data-aos="fade-up"
            data-aos-delay="200"
        >
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase block mb-2">
                        VISI & MISI
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                        Panduan Kami dalam Mendidik
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Visi Card */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col text-center items-center">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mb-6">
                                <Eye className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center lg:text-left">
                                VISI
                            </h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-base lg:text-lg italic">
                            "{vision}"
                        </p>
                    </div>

                    {/* Misi Card */}
                    <div className="bg-white rounded-3xl lg:rounded-4xl p-8 shadow-sm border border-slate-100 flex flex-col">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mb-6 mx-auto lg:mx-0">
                                <Target className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center lg:text-left">
                                MISI
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {mission.map((misi, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                                    <span className="text-slate-600 text-sm lg:text-base leading-relaxed">
                                        {misi}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
