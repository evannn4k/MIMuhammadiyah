import { Calendar, Trash2, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DetailFieldWrapper from "@/components/detail-field-wrapper";
import { DetailData } from "@/components/shared/detail-data";
import type { Gallery } from "@/types/gallery";
import { Button } from "@/components/ui/button";
import { can } from "@/lib/middleware";
import { useModalType } from "@/types/modal";

interface GalleryDetailProps {
    data: Gallery;
    modal: useModalType;
}

function getCategoryColor(category: Gallery["category"]): any {
    switch (category) {
        case "ekstrakurikuler":
            return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
        case "event":
            return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
        case "akademik":
            return "bg-primary/10 text-primary dark:bg-primary/20";
        case "keagamaan":
            return "bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400";
        case "lainnya":
            return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
        default:
            return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
    }
}

export default function GalleryDetail({ data, modal }: GalleryDetailProps) {
    const canDelete = can("gallery.delete");

    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Visual & Informasi Utama
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {data.image_url ? (
                        <div className="relative aspect-video overflow-hidden rounded-xl border">
                            <img
                                src={data.image_url}
                                alt={data.caption}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    ) : null}

                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-foreground">
                            {data.caption}
                        </h3>

                        <DetailFieldWrapper cols={2}>
                            <DetailData
                                title="Kategori"
                                value={
                                    <Badge
                                        variant="outline"
                                        className={getCategoryColor(
                                            data.category,
                                        )}
                                    >
                                        {data.category}
                                    </Badge>
                                }
                            />
                            <DetailData
                                title="Status Publikasi"
                                value={
                                    data.is_published ? (
                                        <Badge variant="default">
                                            Tayang Live
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline">
                                            Tidak Tampil
                                        </Badge>
                                    )
                                }
                            />
                            <DetailData
                                title="Tanggal Kegiatan / Foto"
                                icon={
                                    <Calendar className="size-4 text-muted-foreground" />
                                }
                                value={
                                    <span className="text-base font-semibold">
                                        {data.taken_at ?? "-"}
                                    </span>
                                }
                            />
                            <DetailData
                                title="Diunggah Oleh"
                                icon={
                                    <User className="size-4 text-muted-foreground" />
                                }
                                value={
                                    <span className="text-base font-semibold">
                                        {data.uploader.name ??
                                            "Tidak diketahui"}
                                    </span>
                                }
                            />
                        </DetailFieldWrapper>
                    </div>
                </CardContent>
            </Card>
            <div>
                {canDelete && (
                <Card className="border-destructive/20 bg-destructive/5">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base text-destructive">
                            <Trash2 className="size-5" />
                            Hapus Lampiran Foto
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-xs text-muted-foreground">
                            Tindakan ini akan menghapus data lampiran foto
                            secara permanen dari sistem. Pastikan Anda
                            benar-benar ingin menghapusnya.
                        </p>
                        <Button
                            type="button"
                            variant="destructive"
                            className="w-full gap-2"
                            onClick={() =>
                                modal.openDelete({
                                    id: data.id,
                                    caption: data.caption,
                                })
                            }
                        >
                            <Trash2 className="size-4" />
                            Hapus Lampiran Foto Ini
                        </Button>
                    </CardContent>
                </Card>
                )}
            </div>
        </div>
    );
}
