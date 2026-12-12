import type { useModalType } from "@/types/modal";
import { DeleteAlert } from "@/components/delete-alert";
import { router } from "@inertiajs/react";
import { deleteMethod as staffDelete } from "@/routes/dashboard/staff";
import type { Staff } from "@/types/staff";

interface StaffDeleteModalProps {
    modal: useModalType;
}

export default function StaffDeleteModal({ modal }: StaffDeleteModalProps) {
    const item = modal.data as Staff | null;

    const handleDelete = (record: Record<string, any>) => {
        if (!record) return;
        router.delete(staffDelete.url(record.id), {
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
            title="Hapus Data Guru & Staf"
            description={`Anda akan menghapus data "${item.name}". Tindakan ini tidak dapat dibatalkan dan foto profil serta data terkait akan dihapus permanen dari sistem.`}
            handleDelete={handleDelete}
        />
    );
}