import type { useModalType } from "@/types/modal";
import { DeleteAlert } from "@/components/delete-alert";
import { router } from "@inertiajs/react";
import { deleteMethod as sliderDelete } from "@/routes/dashboard/slider";

interface SliderDeleteModalProps {
    modal: useModalType;
}

export default function SliderDeleteModal({ modal }: SliderDeleteModalProps) {
    const item = modal.data as { id: number; title: string } | null;

    const handleDelete = (item: Record<string, any>) => {
        if (!item) return;
        router.delete(sliderDelete.url(item.id), {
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
            title="Hapus Banner Slider"
            description={`Anda akan menghapus "${item.title}". Tindakan ini tidak dapat dibatalkan dan data akan dihapus permanen dari sistem.`}
            handleDelete={handleDelete}
        />
    );
}