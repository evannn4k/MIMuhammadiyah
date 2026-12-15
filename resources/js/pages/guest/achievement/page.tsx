import { Head } from "@inertiajs/react";
import { useQueryParams } from "@/hooks/use-query-params";
import { achievement } from "@/routes";
import type { LaravelPagination } from "@/types/pagination";
import type { Achievement, AchievementFilters } from "@/types/achievement";
import { GuestPageHeader } from "@/components/shared/guest-page-header";
import AchievementToolbar from "./components/AchievementToolbar";
import AchievementGrid from "./components/AchievementGrid";

interface AchievementPageProps {
    data: LaravelPagination<Achievement>;
    filters: AchievementFilters;
}

export default function AchievementPage({ data, filters }: AchievementPageProps) {
    const { query, updateQuery } = useQueryParams(achievement.url(), filters);

    return (
        <>
            <Head title="Prestasi" />
            <main className="bg-slate-50 min-h-screen">
                <GuestPageHeader
                    title="Prestasi"
                    description="Catatan prestasi siswa, guru, dan sekolah di tingkat lokal, nasional, hingga internasional."
                />
                <section className="py-16">
                    <div className="container mx-auto px-6">
                        <AchievementToolbar query={query} updateQuery={updateQuery} />
                        <AchievementGrid data={data} updateQuery={updateQuery} />
                    </div>
                </section>
            </main>
        </>
    );
}