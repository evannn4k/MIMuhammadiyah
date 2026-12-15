import { Head } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { facility } from "@/routes";
import type { LaravelPagination } from "@/types/pagination";
import type { Facility, FacilityFilters } from "@/types/facility";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import FacilityToolbar from "./components/FacilityToolbar";
import FacilityGrid from "./components/FacilityGrid";

interface FacilityPageProps {
    data: LaravelPagination<Facility>;
    filters: FacilityFilters;
}

export default function FacilityPage({ data, filters }: FacilityPageProps) {
    const { query, updateQuery } = useQueryParams(facility.url(), filters);

    return (
        <>
            <Head title="Fasilitas" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Fasilitas"
                    description="Sarana dan prasarana yang mendukung kegiatan belajar mengajar di MI Muhammadiyah Gempolsewu."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <FacilityToolbar query={query} updateQuery={updateQuery} />
                        <FacilityGrid data={data} />
                    </div>
                </section>
            </main>
        </>
    );
}
