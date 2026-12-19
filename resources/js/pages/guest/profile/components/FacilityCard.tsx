import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import type { Facility } from "@/types/facility";

const conditionBadgeMap: Record<
    NonNullable<Facility["condition"]>,
    { variant: "success" | "warning" | "destructive"; label: string }
> = {
    baik: { variant: "success", label: "Baik" },
    cukup: { variant: "warning", label: "Cukup" },
    perlu_perbaikan: { variant: "destructive", label: "Perlu Perbaikan" },
};

export default function FacilityCard({ facility }: { facility: Facility }) {
    const conditionInfo = facility.condition
        ? conditionBadgeMap[facility.condition]
        : null;

    return (
        <Card className="h-full flex flex-col gap-0 overflow-hidden rounded-3xl p-0 shadow-sm transition-shadow duration-300 hover:shadow-md md:flex-row">
            <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 md:aspect-auto md:w-2/5">
                <img
                    src={facility.image_url || DEFAULT_THUMBNAIL}
                    alt={facility.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>

            <div className="flex flex-1 flex-col justify-center gap-3 p-6">
                <div className="flex justify-between items-start gap-2 flex-1">
                    <div className="flex flex-col gap-2">
                        <h3 className="text-xl leading-snug font-semibold text-slate-900">
                            {facility.name}
                        </h3>
                        {facility.description && (
                            <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">
                                {facility.description}
                            </p>
                        )}
                    </div>
                    {conditionInfo && (
                        <Badge
                            variant={conditionInfo.variant}
                            className="text-xs px-2 py-1"
                        >
                            {conditionInfo.label}
                        </Badge>
                    )}
                </div>
                {facility.capacity && (
                    <div className="flex items-center gap-1.5 text-sm text-slate-500 pt-2 border-t border-slate-100">
                        <Users className="size-4" />
                        <span>Kapasitas: {facility.capacity}</span>
                    </div>
                )}
            </div>
        </Card>
    );
}
