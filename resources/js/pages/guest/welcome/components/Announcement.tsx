import { Card, CardContent, CardFooter, CardGlass } from "@/components/ui/card";
import { AnnouncementCard } from "@/types/welcome";
import { Megaphone, Calendar, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { useModal } from "@/hooks/use-modal";
import { AnnouncementDetail } from "@/pages/dashboard/announcement/components/announcement-detail";
import { Button } from "@/components/ui/button";

export default function Announcement({
    announcements,
}: {
    announcements: AnnouncementCard[];
}) {
    const modal = useModal();

    return (
        <section
            id="pengumuman"
            className="scroll-mt-16 py-16 bg-primary border-y border-border/60"
        >
            <div className="container mx-auto px-6">
                <SectionHeader
                    badge="Pengumuman"
                    title="Jangan Lewatkan Kabar Terbaru"
                    description="Temukan pemberitahuan penting terkait jadwal, kegiatan dan informasi resmi dari sekolah."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {announcements.map((card) => (
                        <CardGlass
                            key={card.id}
                            className="text-white rounded-4xl"
                        >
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

                            <CardFooter className="mt-auto">
                                <Button
                                    variant="link"
                                    className="text-amber-300"
                                    onClick={() => modal.openView(card)}
                                >
                                    <span>Selengkapnya</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </CardFooter>
                        </CardGlass>
                    ))}
                </div>

                <AnnouncementDetail modal={modal} />
            </div>
        </section>
    );
}
