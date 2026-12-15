import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface HeadmasterSectionProps {
    photo: string;
    name: string;
    greeting: string;
}

export default function HeadmasterSection({
    photo,
    name,
    greeting,
}: HeadmasterSectionProps) {
    const [openGreeting, setOpenGreeting] = useState<boolean>(false);

    return (
        <section className="py-20" data-aos="fade-up" data-aos-delay="500">
            <div className="container mx-auto px-6">
                <div className="bg-white rounded-4xl p-8 lg:p-14 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-12">
                    <div className="lg:w-2/5 w-full order-2 lg:order-1">
                        <div className="overflow-hidden rounded-3xl shadow-md">
                            <img
                                src={photo}
                                alt="Kepala Sekolah"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    <div className="lg:w-3/5 w-full order-1 lg:order-2 flex flex-col justify-between">
                        <div className="">
                            <span className="text-amber-300 font-semibold text-sm tracking-wider uppercase mb-3 block">
                                SAMBUTAN KEPALA SEKOLAH
                            </span>
                            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 font-sans mb-4">
                                {name}
                            </h2>
                            <div className="prose prose-slate max-w-none">
                                <div
                                    className={cn(
                                        "text-slate-600 leading-relaxed text-base lg:text-lg",
                                        openGreeting
                                            ? "line-clamp-none"
                                            : "line-clamp-[9]",
                                    )}
                                    dangerouslySetInnerHTML={{
                                        __html: greeting,
                                    }}
                                />
                            </div>
                            <Button
                                className="mt-8"
                                variant="secondary"
                                onClick={() => setOpenGreeting((prev) => !prev)}
                            >
                                {openGreeting
                                    ? "Lebih Sedikit"
                                    : "Lihat Selengkapnya"}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
