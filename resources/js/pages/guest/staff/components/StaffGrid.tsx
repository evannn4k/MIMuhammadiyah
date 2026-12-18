import { useState } from "react";
import { Users } from "lucide-react";
import type { LaravelPagination } from "@/types/pagination";
import type { Staff } from "@/types/staff";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import StaffCard from "./StaffCard";
import { GuestPagination } from "@/components/guest-pagination";
import StaffDetailDialog from "@/components/shared/staff-detail-dialog";

interface StaffGridProps {
    data: LaravelPagination<Staff>;
    updateQuery: (params: Record<string, any>) => void;
}

export default function StaffGrid({ data, updateQuery }: StaffGridProps) {
    const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
    const existsData: boolean = data.data.length > 0;

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                    {data.data.map((staff) => (
                        <div
                            key={staff.id}
                            onClick={() => setSelectedStaff(staff)}
                            className="cursor-pointer"
                        >
                            <StaffCard staff={staff} />
                        </div>
                    ))}
                </div>
            ) : (
                <Empty className="rounded-3xl border border-slate-100 bg-white py-16 lg:rounded-4xl">
                    <EmptyMedia variant="icon">
                        <Users className="size-6 text-muted-foreground" />
                    </EmptyMedia>
                    <EmptyHeader>
                        <EmptyTitle>Belum ada guru & staff</EmptyTitle>
                        <EmptyDescription>
                            Belum ada data guru atau staff yang sesuai dengan
                            filter Anda.
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}

            {existsData && (
                <GuestPagination
                    links={data.links}
                    meta={data.meta}
                />
            )}

            <StaffDetailDialog
                staff={selectedStaff}
                isOpen={!!selectedStaff}
                onClose={() => setSelectedStaff(null)}
            />
        </div>
    );
}
