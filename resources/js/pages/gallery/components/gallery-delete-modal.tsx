import type { useModalType } from "@/types/modal";
import { DeleteAlert } from "@/components/delete-alert";
import { router } from "@inertiajs/react";
import { deleteMethod as galleryDelete } from "@/routes/dashboard/gallery";

interface GalleryDeleteModalProps {
    modal: useModalType;
}

export default function GalleryDeleteModal({ modal }: GalleryDeleteModalProps) {
    const item = modal.data as { id: number; caption: string } | null;

    const handleDelete = (item: Record<string, any>) => {
        if (!item) return;
        router.delete(galleryDelete.url(item.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                modal.closeModal();
            },
        });
    };

    if (!item) return null;

    return (
        <DeleteAlert
            modal={modal}
            title="Hapus Lampiran Foto"
            description={`Anda akan menghapus "${item.caption}". Tindakan ini tidak dapat dibatalkan dan data akan dihapus permanen dari sistem.`}
            handleDelete={handleDelete}
        />
    );
}
