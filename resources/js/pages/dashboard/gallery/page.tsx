import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { useModal } from "@/hooks/use-modal";
import { useQueryParams } from "@/hooks/use-query-params";
import GalleryFormModal from "./components/gallery-form-modal";
import GalleryDeleteModal from "./components/gallery-delete-modal";
import {
    index as galleryIndex,
} from "@/routes/dashboard/gallery";
import { Button } from "@/components/ui/button";
import GalleryToolbar from "./components/gallery-toolbar";
import GalleryGrid from "./components/gallery-grid";
import GalleryDetailDialog from "@/components/shared/gallery-detail-dialog";
import { LaravelPagination } from "@/types/pagination";
import { Gallery } from "@/types/gallery";
import { Plus } from "lucide-react";
import { can } from "@/lib/middleware";

interface GalleryPageProps {
    data: LaravelPagination<Gallery>;
    filters: Record<string, any>;
}

export default function GalleryPage({ data, filters }: GalleryPageProps) {
    const modal = useModal();
    const indexUrl = galleryIndex.url({});
    const { query, updateQuery } = useQueryParams(indexUrl, filters);

    const handleEdit = (item: any) => {
        modal.openEdit(item);
    };

    const handleDelete = (item: any) => {
        modal.openDelete(item);
    };

    const handleView = (item: any) => {
        modal.openView(item);
    };

    return (
        <>
            <Head title="Manajemen Lampiran Foto & Dokumentasi" />
            <GalleryFormModal modal={modal} />
            <GalleryDeleteModal modal={modal} />
            <GalleryDetailDialog
                gallery={modal.isOpen("view") ? (modal.data as Gallery) : null}
                isOpen={modal.isOpen("view")}
                onClose={() => modal.openModal("close", null)}
            />

            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                            Manajemen Lampiran Foto & Dokumentasi
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Kelola lampiran foto, arsip berkas visual
                            dokumentasi kegiatan, dan aset gambar publikasi
                            sekolah tanpa sistem galeri/album bertingkat.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2 self-start md:self-auto">
                        {can("gallery.create") && (
                            <Button
                                onClick={() => {
                                    modal.openCreate();
                                }}
                            >
                                <Plus />
                                Tambah Foto
                            </Button>
                        )}
                    </div>
                </div>

                <GalleryToolbar query={query} updateQuery={updateQuery} />

                <GalleryGrid
                    data={data}
                    query={query}
                    updateQuery={updateQuery}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                />
            </div>
        </>
    );
}

GalleryPage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard().url,
        },
        {
            title: "Manajemen Lampiran Foto & Dokumentasi",
            href: galleryIndex().url,
        },
    ],
};
