import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { DetailData } from "@/components/shared/detail-data";
import type { Facility } from "@/types/facility";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Building2, Users, AlertCircle, CheckCircle2 } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";

interface FacilityDetailDialogProps {
    facility: Facility | null;
    isOpen: boolean;
    onClose: () => void;
    showStatus?: boolean;
}

const conditionBadgeMap: Record<
    NonNullable<Facility["condition"]>,
    { variant: "success" | "warning" | "destructive"; label: string }
> = {
    baik: { variant: "success", label: "Baik" },
    cukup: { variant: "warning", label: "Cukup" },
    perlu_perbaikan: { variant: "destructive", label: "Perlu Perbaikan" },
};

export default function FacilityDetailDialog({
    facility,
    isOpen,
    onClose,
    showStatus = false,
}: FacilityDetailDialogProps) {
    if (!facility) return null;

    const conditionInfo = facility.condition
        ? conditionBadgeMap[facility.condition]
        : null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-background p-6 sm:p-8 rounded-3xl max-w-lg sm:max-w-xl">
                <DialogHeader className="flex flex-row items-center justify-between gap-4">
                    <DialogTitle className="text-xl font-semibold">
                        {facility.name}
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                        Detail informasi fasilitas sekolah
                    </DialogDescription>
                    {conditionInfo && (
                        <Badge
                            variant={conditionInfo.variant}
                            className="text-xs px-2 py-1"
                        >
                            {conditionInfo.label}
                        </Badge>
                    )}
                </DialogHeader>

                <div className="flex flex-col gap-6">
                    <div className="w-full overflow-hidden rounded-lg border bg-slate-50">
                        <AspectRatio ratio={16 / 9}>
                            <img
                                src={facility.image_url || DEFAULT_THUMBNAIL}
                                alt={facility.name}
                                className="h-full w-full object-cover"
                            />
                        </AspectRatio>
                    </div>

                    <div className="flex flex-col gap-4">
                        <DetailData
                            title="Nama Fasilitas"
                            value={facility.name}
                            icon={<Building2 className="size-4" />}
                        />
                        {facility.capacity && (
                            <DetailData
                                title="Kapasitas"
                                value={facility.capacity}
                                icon={<Users className="size-4" />}
                            />
                        )}
                        {conditionInfo && (
                            <DetailData
                                title="Kondisi"
                                value={conditionInfo.label}
                                icon={<AlertCircle className="size-4" />}
                            />
                        )}
                        {showStatus && (
                            <DetailData
                                title="Status"
                                value={
                                    <Badge
                                        variant={
                                            facility.is_active
                                                ? "success"
                                                : "destructive"
                                        }
                                    >
                                        {facility.is_active
                                            ? "Aktif"
                                            : "Nonaktif"}
                                    </Badge>
                                }
                                icon={<CheckCircle2 className="size-4" />}
                            />
                        )}
                        {facility.description && (
                            <DetailData
                                title="Deskripsi"
                                value={facility.description}
                            />
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
