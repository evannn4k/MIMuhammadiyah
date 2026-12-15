import { Building2 } from "lucide-react";
import type { LaravelPagination } from "@/types/pagination";
import type { Facility } from "@/types/facility";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import FacilityCard from "./FacilityCard";
import { GuestPagination } from "@/components/guest-pagination";

interface FacilityGridProps {
    data: LaravelPagination<Facility>;
}

export default function FacilityGrid({ data }: FacilityGridProps) {
    const existsData: boolean = data.data.length > 0;

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {data.data.map((facility) => (
                        <FacilityCard key={facility.id} facility={facility} />
                    ))}
                </div>
            ) : (
                <Empty className="rounded-3xl border border-slate-100 bg-white py-16 lg:rounded-4xl">
                    <EmptyMedia variant="icon">
                        <Building2 className="size-6 text-muted-foreground" />
                    </EmptyMedia>
                    <EmptyHeader>
                        <EmptyTitle>Belum ada fasilitas</EmptyTitle>
                        <EmptyDescription>
                            Belum ada fasilitas yang sesuai dengan pencarian
                            atau filter Anda.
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
        </div>
    );
}
