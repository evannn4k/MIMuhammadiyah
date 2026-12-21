"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { DetailData } from "@/components/shared/detail-data";
import type { Achievement } from "@/types/achievement";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Calendar, Trophy, Tag, User, Award } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const categoryLabels: Record<string, string> = {
    akademik: "Akademik",
    non_akademik: "Non-Akademik",
    olahraga: "Olahraga",
    seni: "Seni",
    keagamaan: "Keagamaan",
};

const levelLabels: Record<string, string> = {
    sekolah: "Sekolah",
    kecamatan: "Kecamatan",
    kabupaten: "Kabupaten / Kota",
    provinsi: "Provinsi",
    nasional: "Nasional",
    internasional: "Internasional",
};

const recipientTypeLabels: Record<string, string> = {
    student: "Siswa",
    teacher: "Guru",
    school: "Sekolah",
};

interface AchievementDetailDialogProps {
    achievement: Achievement | null;
    isOpen: boolean;
    onClose: () => void;
    children?: ReactNode;
}

export default function AchievementDetailDialog({
    achievement,
    isOpen,
    onClose,
    children,
}: AchievementDetailDialogProps) {
    if (!achievement) return null;

    return (
        <Dialog
            open={isOpen}
            onOpenChange={onClose}
        >
            <DialogContent className="bg-background p-6 sm:p-8 rounded-3xl max-h-dvh max-w-lg sm:max-w-xl overflow-y-auto">
                <DialogHeader className="flex flex-row items-center gap-4">
                    <DialogTitle className="text-xl font-semibold">
                        Detail Prestasi
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                        Detail informasi prestasi
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6">
                    <div className="w-full overflow-hidden rounded-lg border bg-slate-50">
                        <AspectRatio ratio={4 / 3}>
                            <img
                                src={achievement.image_url || DEFAULT_THUMBNAIL}
                                alt={achievement.title}
                                className="h-full w-full object-cover"
                            />
                        </AspectRatio>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <DetailData
                            title="Judul Prestasi"
                            value={achievement.title}
                        />
                        <DetailData
                            title="Peringkat"
                            value={
                                achievement.rank ? (
                                    <span className="font-medium text-amber-600">
                                        Juara {achievement.rank}
                                    </span>
                                ) : (
                                    "-"
                                )
                            }
                        />
                        <DetailData
                            title="Kategori"
                            value={
                                <Badge variant="default">
                                    {categoryLabels[achievement.category] ||
                                        achievement.category}
                                </Badge>
                            }
                        />
                        <DetailData
                            title="Tingkat"
                            value={
                                <Badge variant="secondary">
                                    {levelLabels[achievement.level]}
                                </Badge>
                            }
                        />
                        <DetailData
                            title="Penerima"
                            value={
                                <Badge variant="default">
                                    {
                                        recipientTypeLabels[
                                            achievement.recipient_type
                                        ]
                                    }
                                </Badge>
                            }
                        />
                        <DetailData
                            title="Nama Penerima"
                            value={achievement.recipient_name || "-"}
                        />
                        {achievement.organizer && (
                            <DetailData
                                title="Organizer"
                                value={achievement.organizer}
                            />
                        )}
                        <DetailData
                            title="Tanggal"
                            value={
                                achievement.event_date
                                    ? new Date(
                                          achievement.event_date,
                                      ).toLocaleDateString("id-ID")
                                    : achievement.year
                                      ? `${achievement.year}`
                                      : "-"
                            }
                        />
                        {achievement.description && (
                            <DetailData
                                title="Deskripsi"
                                value={achievement.description}
                                className="md:col-span-2"
                            />
                        )}

                        {children}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
