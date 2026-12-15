import { Card, CardContent, CardFooter, CardGlass } from "@/components/ui/card";
import { AnnouncementCard } from "@/types/welcome";
import { Megaphone, Calendar, ArrowRight } from "lucide-react";

export default function Announcement({
    announcements,
}: {
    announcements: AnnouncementCard[];
}) {
    return (
        <section
            id="pengumuman"
            className="scroll-mt-16 py-16 bg-primary border-y border-border/60"
        >
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12 text-white">
                    <span className="text-sm font-semibold text-amber-300 tracking-wider uppercase bg-primary/10 px-3 py-1 rounded-full">
                        Pengumuman
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-3 font-sans">
                        Pengumuman Terbaru Madrasah
                    </h2>
                    <p className="text-slate-100 mt-2 text-base">
                        Informasi penting dan pengumuman resmi bagi wali murid
                        serta siswa-siswi.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {announcements.map((card) => (
                        <CardGlass key={card.id} className="text-white rounded-4xl">
                            <CardContent className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                                        <Megaphone className="w-5 h-5" />
                                    </div>
                                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-100 px-2.5 py-1 rounded-lg">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span>{card.published_at}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <h3 className="text-lg font-semibold line-clamp-2 leading-snug">
                                        {card.title}
                                    </h3>
                                    <p className="text-sm text-slate-100 line-clamp-3 leading-relaxed">
                                        {card.content}
                                    </p>
                                </div>
                            </CardContent>

                            <CardFooter>
                                <a
                                    href={card.read_more_url || "#"}
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 transition-colors"
                                >
                                    <span>Selengkapnya</span>
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                            </CardFooter>
                        </CardGlass>
                    ))}
                </div>
            </div>
        </section>
    );
}
