"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { DetailData } from "@/components/shared/detail-data";
import type { Staff } from "@/types/staff";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Mail, GraduationCap, Briefcase, List } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import { Badge } from "../ui/badge";

interface StaffDetailDialogProps {
    staff: Staff | null;
    isOpen: boolean;
    onClose: () => void;
}

const typeLabels: Record<Staff["type"], string> = {
    leadership: "Pimpinan",
    teacher: "Guru",
    staff: "Tenaga Kependidikan",
};

export default function StaffDetailDialog({
    staff,
    isOpen,
    onClose,
}: StaffDetailDialogProps) {
    if (!staff) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-background p-6 sm:p-8 rounded-3xl max-w-lg sm:max-w-xl">
                <DialogHeader className="flex flex-row items-center gap-4">
                    <DialogTitle className="text-xl font-semibold">
                        {staff.name}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground flex">
                        <Badge>{typeLabels[staff.type]}</Badge>
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                    {/* SISI KIRI: FOTO */}
                    <div className="flex justify-center items-start md:col-span-2">
                        <AspectRatio ratio={4 / 3}>
                            <img
                                src={staff.image_url || DEFAULT_THUMBNAIL}
                                alt={staff.name}
                                className="rounded-lg bg-slate-100 w-full"
                            />
                        </AspectRatio>
                    </div>

                    {/* SISI KANAN: DETAIL INFORMASI */}
                    <div className="flex flex-col gap-2 md:col-span-3">
                        <DetailData
                            title="NIP / NUPTK"
                            value={staff.nip_nuptk || "-"}
                            icon={<Mail className="size-4" />}
                        />
                        <DetailData
                            title="Jabatan / Posisi"
                            value={staff.position}
                            icon={<Briefcase className="size-4" />}
                        />
                        <DetailData
                            title="Tipe"
                            value={typeLabels[staff.type]}
                            icon={<List className="size-4" />}
                        />
                        {staff.education && (
                            <DetailData
                                title="Pendidikan"
                                value={staff.education}
                                icon={<GraduationCap className="size-4" />}
                            />
                        )}
                        {staff.bio && (
                            <DetailData title="Bio" value={staff.bio} />
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
