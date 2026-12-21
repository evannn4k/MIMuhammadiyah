import { useState } from "react";
import { Users } from "lucide-react";
import type { SimplePagination } from "@/types/pagination";
import type { Staff } from "@/types/staff";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import StaffCard from "./StaffCard";
import StaffDetailDialog from "@/components/shared/staff-detail-dialog";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface StaffGridProps {
    staffs: Staff[];
    staffPagination: SimplePagination;
}

export default function StaffGrid({ staffs, staffPagination }: StaffGridProps) {
    const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
    const existsData: boolean = staffs.length > 0;

    const [isLoading, setIsLoading] = useState<boolean>(false);

    return (
        <div className="flex flex-col gap-10">
            {existsData ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-8">
                    {staffs.map((staff) => (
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

            {isLoading && (
                <div className="col-span-full flex justify-center p-16">
                    <Spinner className="size-8 text-primary" />
                </div>
            )}

            {existsData && (
                <div className="mx-auto">
                    {staffPagination.next_page_url ? (
                        <Button asChild size="lg" className="rounded-full">
                            <Link
                                href={staffPagination.next_page_url}
                                only={["staffs", "staffPagination"]}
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

            <StaffDetailDialog
                staff={selectedStaff}
                isOpen={!!selectedStaff}
                onClose={() => setSelectedStaff(null)}
            />
        </div>
    );
}
