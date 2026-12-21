import { AlertTriangle, Trash2 } from "lucide-react";
import { router } from "@inertiajs/react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { useModalType } from "@/types/modal";
import { deleteMethod } from "@/routes/dashboard/announcement";

interface AnnouncementDeleteModalProps {
    modal: useModalType;
}

export default function AnnouncementDeleteModal({
    modal,
}: AnnouncementDeleteModalProps) {
    const announcement = modal.data as {
        id: number;
        title: string;
    } | null;

    if (!announcement) {
        return null;
    }

    return (
        <AlertDialog
            open={modal.isOpen("delete")}
            onOpenChange={modal.closeModal}
        >
            <AlertDialogContent className="max-w-md">
                <AlertDialogHeader>
                    <AlertTriangle className="mx-auto mb-4 size-12 text-destructive" />
                    <AlertDialogTitle className="text-center">
                        Hapus Pengumuman?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-center">
                        Anda akan menghapus{" "}
                        <strong>"{announcement.title}"</strong>. Tindakan ini
                        tidak dapat dibatalkan dan data akan dihapus permanen
                        dari sistem.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <p className="text-center text-xs text-muted-foreground">
                    Anda yakin ingin menghapus pengumuman ini?
                </p>
                <AlertDialogFooter className="flex-col gap-2 sm:flex-col">
                    <AlertDialogCancel
                        onClick={modal.closeModal}
                        className="w-full"
                    >
                        Batal
                    </AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        className="w-full gap-2"
                        onClick={() => {
                            router.delete(deleteMethod.url(announcement.id), {
                                onSuccess: () => {
                                    modal.closeModal();
                                },
                            });
                        }}
                    >
                        <Trash2 className="size-4" />
                        Hapus Permanen
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
