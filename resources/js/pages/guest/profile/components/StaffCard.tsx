import { Card } from "@/components/ui/card";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import type { Staff } from "@/types/staff";

const typeLabels: Record<Staff["type"], string> = {
    leadership: "Pimpinan",
    teacher: "Guru",
    staff: "Tenaga Kependidikan",
};

export default function StaffCard({ staff }: { staff: Staff }) {
    return (
        <Card className="gap-0 h-full overflow-hidden rounded-3xl p-0 shadow-sm transition-shadow duration-300 hover:shadow-md">
            <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                <img
                    src={staff.image_url || DEFAULT_THUMBNAIL}
                    alt={staff.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
            </div>

            <div className="flex flex-col gap-1 p-4">
                <h3 className="line-clamp-2 text-base leading-snug font-semibold text-slate-900">
                    {staff.name}
                </h3>
                <p className="text-sm text-slate-600">
                    {typeLabels[staff.type]}
                </p>
            </div>
        </Card>
    );
}
