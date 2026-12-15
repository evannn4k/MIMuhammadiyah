import { CheckCircle2 } from "lucide-react";

interface AboutSectionProps {
    name: string;
    tagline: string;
}

export default function AboutSection({ name, tagline }: AboutSectionProps) {
    return (
        <section className="py-20" data-aos="fade-up" data-aos-delay="100">
            <div className="container mx-auto px-6">
                <div className="lg:p-14 flex flex-col lg:flex-row gap-12 items-center">
                    <div className="flex flex-col gap-6 lg:w-3/5">
                        <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase">
                            Tentang Kami
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 font-sans">
                            {name}
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
                            Madrasah Ibtidaiyah Muhammadiyah Gempolsewu
                            merupakan lembaga pendidikan tingkat dasar yang
                            berada di bawah naungan Pimpinan Cabang Muhammadiyah
                            (PCM) setempat. Sekolah ini telah berdiri sejak
                            tahun 1975 dan terus berkembang hingga saat ini
                            dengan tetap memegang teguh nilai-nilai Islami.
                        </p>
                        <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
                            Dengan motto{" "}
                            <span className="font-semibold text-primary ring-2 ring-primary/20 rounded px-1">
                                {tagline}
                            </span>
                            , kami berkomitmen untuk membentuk generasi yang
                            tidak hanya cerdas secara intelektual, tetapi juga
                            memiliki akhlak mulia dan jiwa yang religius.
                        </p>
                    </div>

                    <div className="lg:w-2/5 w-full">
                        <div className="overflow-hidden rounded-3xl shadow-md aspect-video lg:aspect-square">
                            <img
                                src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=600&fit=crop"
                                alt="Sekolah"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
