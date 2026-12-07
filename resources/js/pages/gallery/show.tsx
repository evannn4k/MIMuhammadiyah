import { Head } from "@inertiajs/react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboard } from "@/routes";
import { index as galleryIndex } from "@/routes/dashboard/gallery";
import GalleryDetail from "./components/gallery-detail";
import { Gallery } from "@/types/gallery";
import { useModal } from "@/hooks/use-modal";
import GalleryDeleteModal from "./components/gallery-delete-modal";

interface GalleryShowProps {
    data: Gallery;
}

export default function GalleryShow({ data }: GalleryShowProps) {
    const modal = useModal();

    return (
        <>
            <Head title="Detail Lampiran Foto" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <GalleryDetail data={data} modal={modal} />

                <GalleryDeleteModal modal={modal} />
            </div>
        </>
    );
}

GalleryShow.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard().url,
        },
        {
            title: "Manajemen Lampiran Foto & Dokumentasi",
            href: galleryIndex.url({}),
        },
        {
            title: "Detail",
            href: "#",
        },
    ],
};
