import { useState } from "react";
import { FileText } from "lucide-react";
import type { LaravelPagination } from "@/types/pagination";
import type { Gallery } from "@/types/gallery";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { GalleryCard } from "@/pages/guest/welcome/components/GalleryCard";
import { GuestPagination } from "@/components/guest-pagination";
import GalleryDetailDialog from "@/components/shared/gallery-detail-dialog";

interface GalleryGridProps {
    data: LaravelPagination<Gallery>;
    updateQuery: (params: Record<string, any>) => void;
}

export default function GalleryGrid({
    data,
    updateQuery,
}: GalleryGridProps) {
    const existsData: boolean = data.data.length > 0;
    const [selectedGallery, setSelectedGallery] = useState<Gallery | null>(null);

    const handleOpenDetail = (gallery: Gallery) => {
        setSelectedGallery(gallery);
    };

    const handleCloseDetail = () => {
        setSelectedGallery(null);
    };

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {data.data.map((gallery) => (
                        <div
                            key={gallery.id}
                            onClick={() => handleOpenDetail(gallery)}
                            className="cursor-pointer"
                        >
                            <GalleryCard
                                image={gallery.image_url ?? null}
                                title={gallery.caption || "Tanpa Caption"}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <Empty className="bg-white border border-slate-100 rounded-3xl lg:rounded-4xl py-16">
                    <EmptyMedia variant="icon">
                        <FileText className="size-6 text-muted-foreground" />
                    </EmptyMedia>
                    <EmptyHeader>
                        <EmptyTitle>Belum ada galeri</EmptyTitle>
                        <EmptyDescription>
                            Belum ada galeri yang sesuai dengan pencarian atau
                            filter Anda.
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}

            {existsData && (
                <GuestPagination
                    links={data.links}
                    meta={data.meta}
                />
            )}

            <GalleryDetailDialog
                gallery={selectedGallery}
                isOpen={Boolean(setSelectedGallery)}
                onClose={handleCloseDetail}
            />
        </div>
    );
}