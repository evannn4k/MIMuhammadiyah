import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { useModal } from "@/hooks/use-modal";
import { useQueryParams } from "@/hooks/use-query-params";
import type {
    Achievement,
    AchievementFilters,
    AchievementSummary,
} from "@/types/achievement";
import AchievementHeaderSection from "./components/achievement-header-section";
import AchievementToolbar from "./components/achievement-toolbar";
import AchievementTable from "./components/achievement-table";
import AchievementFormModal from "./components/achievement-form-modal";
import AchievementDeleteModal from "./components/achievement-delete-modal";
import {
    index as achievementIndex,
} from "@/routes/dashboard/achievement";
import { LaravelPagination } from "@/types/pagination";

interface AchievementPageProps {
    data: LaravelPagination<Achievement>;
    filters: AchievementFilters;
    summary: AchievementSummary;
}

export default function AchievementPage({
    data,
    filters,
}: AchievementPageProps) {
    const modal = useModal();
    const indexUrl = achievementIndex.url({});
    const { query, updateQuery } = useQueryParams(indexUrl, filters);

    const handleEdit = (achievement: Achievement) => {
        modal.openEdit(achievement);
    };

    const handleDelete = (achievement: Achievement) => {
        modal.openDelete(achievement);
    };

    return (
        <>
            <Head title="Manajemen Prestasi & Penghargaan" />
            <AchievementFormModal modal={modal} />
            <AchievementDeleteModal modal={modal} />

            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <AchievementHeaderSection
                    onCreateAchievement={modal.openCreate}
                />

                <AchievementToolbar
                    query={query}
                    updateQuery={updateQuery}
                    onCreate={modal.openCreate}
                />

                <AchievementTable
                    data={data}
                    query={query}
                    updateQuery={updateQuery}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </>
    );
}

AchievementPage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard().url,
        },
        {
            title: "Manajemen Prestasi & Penghargaan",
            href: achievementIndex().url,
        },
    ],
};
