import { CalendarDays, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/utils";
import type { Announcement } from "@/types/announcement";
import type { useModalType } from "@/types/modal";

interface AnnouncementDetailProps {
    modal: useModalType;
}

function formatDateRange(startDate: string, endDate: string): string {
    if (!startDate || !endDate) {
        return "-";
    }

    return startDate === endDate
        ? formatDate(startDate)
        : `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

export function AnnouncementDetail({ modal }: AnnouncementDetailProps) {
    const announcement = modal.data as Announcement | null;

    if (!announcement) {
        return null;
    }

    return (
        <Dialog open={modal.isOpen("view")} onOpenChange={modal.closeModal}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl rounded-3xl">
                <DialogHeader>
                    <DialogTitle className="pr-6 text-xl leading-snug">
                        {announcement.title}
                    </DialogTitle>
                    <DialogDescription>Detail pengumuman</DialogDescription>
                </DialogHeader>

                <div className="flex gap-2 justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <CalendarDays className="size-4 shrink-0" />
                        <span>
                            {formatDateRange(
                                announcement.start_date,
                                announcement.end_date,
                            )}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <User className="size-4 shrink-0" />
                        <span>{announcement.author?.name ?? "-"}</span>
                    </div>
                </div>

                <Separator />

                <div
                    className="prose prose-sm max-w-none text-foreground dark:prose-invert"
                    dangerouslySetInnerHTML={{
                        __html: announcement.content,
                    }}
                />
            </DialogContent>
        </Dialog>
    );
}
