import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { AnnouncementDetailData } from "@/components/shared/announcement-detail-data";

interface AnnouncementDetailDialogProps {
    isOpen: boolean;
    onClose: () => void;
    announcement: {
        id: number;
        title: string;
        content: string;
        published_at: string;
    } | null;
}

export default function AnnouncementDetailDialog({
    isOpen,
    onClose,
    announcement,
}: AnnouncementDetailDialogProps) {
    if (!announcement) {
        return null;
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-background p-6 sm:p-8 rounded-3xl max-w-md sm:max-w-xl">
                <DialogHeader className="flex flex-row items-center justify-between gap-4">
                    <DialogTitle className="text-xl font-semibold">
                        {announcement.title}
                    </DialogTitle>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-accent/10"
                    >
                        <X className="size-4 opacity-80 hover:opacity-100 transition-opacity" />
                    </button>
                </DialogHeader>

                <AnnouncementDetailData
                    title={announcement.title}
                    content={announcement.content}
                    published_at={announcement.published_at}
                />
            </DialogContent>
        </Dialog>
    );
}