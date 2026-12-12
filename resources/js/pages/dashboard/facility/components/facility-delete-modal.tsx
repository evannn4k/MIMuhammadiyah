'use client';

import type { useModalType } from "@/types/modal";
import { DeleteAlert } from "@/components/delete-alert";
import { router } from "@inertiajs/react";
import { deleteMethod as facilityDelete } from "@/routes/dashboard/facility";
import type { Facility } from "@/types/facility";

interface FacilityDeleteModalProps {
    modal: useModalType;
}

export default function FacilityDeleteModal({ modal }: FacilityDeleteModalProps) {
    const data = modal.data as Facility | null;
    const id = data?.id;

    const handleDelete = (record: Record<string, any>) => {
        if (!record) return;
        router.delete(facilityDelete.url(record.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                modal.closeModal();
            },
        });
    };

    if (!data) return null;

    return (
        <DeleteAlert
            modal={modal}
            title="Hapus Data Fasilitas"
            description={`Anda akan menghapus data "${data.name}". Tindakan ini tidak dapat dibatalkan dan data fasilitas akan dihapus permanen dari sistem.`}
            handleDelete={handleDelete}
        />
    );
}