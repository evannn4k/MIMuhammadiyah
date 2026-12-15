import { Head } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { staff } from "@/routes";
import type { LaravelPagination } from "@/types/pagination";
import type { Staff, StaffFilters } from "@/types/staff";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import StaffToolbar from "./components/StaffToolbar";
import StaffGrid from "./components/StaffGrid";

interface StaffPageProps {
    data: LaravelPagination<Staff>;
    filters: StaffFilters;
}

export default function StaffPage({ data, filters }: StaffPageProps) {
    const { query, updateQuery } = useQueryParams(staff.url(), filters);

    return (
        <>
            <Head title="Guru & Staff" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Guru & Staff"
                    description="Kenali para pendidik dan tenaga kependidikan yang mendampingi siswa di MI Muhammadiyah Gempolsewu."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <StaffToolbar query={query} updateQuery={updateQuery} />
                        <StaffGrid data={data} updateQuery={updateQuery} />
                    </div>
                </section>
            </main>
        </>
    );
}
