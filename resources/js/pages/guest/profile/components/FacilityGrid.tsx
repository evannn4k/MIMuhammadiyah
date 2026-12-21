import { useState } from "react";
import { Building2 } from "lucide-react";
import type { SimplePagination } from "@/types/pagination";
import type { Facility } from "@/types/facility";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import FacilityCard from "./FacilityCard";
import FacilityDetailDialog from "@/components/shared/facility-detail-dialog";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface FacilityGridProps {
    facilities: Facility[];
    facilityPagination: SimplePagination;
}

export default function FacilityGrid({
    facilities,
    facilityPagination,
}: FacilityGridProps) {
    const [selectedFacility, setSelectedFacility] = useState<Facility | null>(
        null,
    );
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const existsData: boolean = facilities.length > 0;

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-8 lg:grid-cols-2">
                    {facilities.map((facility) => (
                        <div
                            key={facility.id}
                            onClick={() => setSelectedFacility(facility)}
                            className="cursor-pointer h-full"
                        >
                            <FacilityCard facility={facility} />
                        </div>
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
                            Belum ada fasilitas yang sesuai dengan filter Anda.
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            )}

            {isLoading && (
                <div className="flex justify-center p-16">
                    <Spinner className="size-8 text-primary" />
                </div>
            )}

            {existsData && (
                <div className="mx-auto">
                    {facilityPagination.next_page_url ? (
                        <Button asChild size="lg" className="rounded-full">
                            <Link
                                href={facilityPagination.next_page_url}
                                only={["facilities", "facilityPagination"]}
                                preserveScroll
                                preserveState
                                replace
                                onStart={() => {
                                    setIsLoading(true);
                                }}
                                onFinish={() => {
                                    setIsLoading(false);
                                }}
                            >
                                Lihat lebih banyak
                            </Link>
                        </Button>
                    ) : (
                        <Button
                            size="lg"
                            variant="outline"
                            className="rounded-full"
                            disabled
                        >
                            Lihat lebih banyak
                        </Button>
                    )}
                </div>
            )}

            <FacilityDetailDialog
                facility={selectedFacility}
                isOpen={!!selectedFacility}
                onClose={() => setSelectedFacility(null)}
            />
        </div>
    );
}
