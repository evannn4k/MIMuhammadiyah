"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { DetailData } from "@/components/shared/detail-data";
import type { Gallery } from "@/types/gallery";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Calendar, Tag, FileText, User } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import type { ReactNode } from "react";

interface GalleryDetailDialogProps {
    gallery: Gallery | null;
    isOpen: boolean;
    onClose: () => void;
    children?: ReactNode;
}

const categoryLabels: Record<string, string> = {
    ekstrakurikuler: "Ekstrakurikuler",
    event: "Event",
    akademik: "Akademik",
    keagamaan: "Keagamaan",
    lainnya: "Lainnya",
};

export default function GalleryDetailDialog({
    gallery,
    isOpen,
    onClose,
    children,
}: GalleryDetailDialogProps) {
    if (!gallery) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-background p-6 sm:p-8 rounded-3xl max-w-lg sm:max-w-xl">
                <DialogHeader className="flex flex-row items-center gap-4">
                    <DialogTitle className="text-xl font-semibold">
                        Detail Galeri
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                        Detail informasi galeri foto dokumentasi sekolah
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-6">
                    <div className="w-full overflow-hidden rounded-lg border bg-slate-50">
                        <AspectRatio ratio={16 / 9}>
                            <img
                                src={gallery.image_url || DEFAULT_THUMBNAIL}
                                alt={gallery.caption || "Galeri Foto"}
                                className="h-full w-full object-cover"
                            />
                        </AspectRatio>
                    </div>

                    <div className="flex flex-col gap-4">
                        <DetailData
                            title="Keterangan / Caption"
                            value={gallery.caption || "-"}
                            icon={<FileText className="size-4" />}
                        />
                        <DetailData
                            title="Kategori"
                            value={
                                <Badge variant="default">
                                    {categoryLabels[gallery.category] || gallery.category}
                                </Badge>
                            }
                            icon={<Tag className="size-4" />}
                        />
                        <DetailData
                            title="Tanggal Pengambilan"
                            value={gallery.taken_at || "-"}
                            icon={<Calendar className="size-4" />}
                        />
                        {gallery.uploader && (
                            <DetailData
                                title="Diunggah Oleh"
                                value={gallery.uploader.name}
                                icon={<User className="size-4" />}
                            />
                        )}

                        {children}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
