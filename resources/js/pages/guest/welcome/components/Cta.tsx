import { Button } from "@/components/ui/button";
import { DEFAULT_THUMBNAIL, PAPER_PLANE } from "@/constans/app-constans";
import { CtaSection } from "@/types/welcome";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Cta({ cta }: { cta: CtaSection }) {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="relative overflow-hidden rounded-4xl bg-primary text-white p-8 lg:p-14 shadow-xl">
                    {/* Background decorative pattern */}
                    <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-secondary/20 blur-2xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-center justify-between">
                        <div className="flex flex-col gap-6 lg:w-3/5">
                            <span className="text-amber-300">
                                Mari Bergabung
                            </span>

                            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-tight font-sans">
                                Mari Tumbuh Bersama, Raih Masa Depan
                                Gemilang!{" "}
                            </h2>

                            <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-xl">
                                Bergabunglah bersama kami menjadi bagian dari
                                keluarga besar MI Muhammadiyah Gempolsewu.
                                Wujudkan generasi cerdas, kreatif, dan berakhlak
                                mulia.
                            </p>

                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                <Button
                                    variant="outline"
                                    className="!px-8 py-6 text-base !bg-transparent !border-white font-semibold rounded-full "
                                >
                                    Konsultasi
                                </Button>
                                <Button
                                    asChild
                                    variant="default"
                                    className="!px-8 py-6 text-base !bg-white text-primary font-semibold rounded-full "
                                >
                                    <a
                                        href="#ppdb"
                                        className="flex items-center gap-2"
                                    >
                                        <span>Daftar Sekarang</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </Button>
                            </div>
                        </div>

                        <div className="lg:w-2/5 w-full">
                            <img
                                src={PAPER_PLANE ?? DEFAULT_THUMBNAIL}
                                alt="Kegiatan Sekolah"
                                className="h-full w-full object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
