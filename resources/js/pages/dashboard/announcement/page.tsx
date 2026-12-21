import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { index as announcementIndex } from "@/routes/dashboard/announcement";
import { useModal } from "@/hooks/use-modal";
import { useQueryParams } from "@/hooks/use-query-params";
import type { Announcement, AnnouncementFilters } from "@/types/announcement";
import type { LaravelPagination } from "@/types/pagination";
import AnnouncementHeaderSection from "./components/announcement-header-section";
import AnnouncementToolbar from "./components/announcement-toolbar";
import AnnouncementGrid from "./components/announcement-grid";
import AnnouncementFormModal from "./components/announcement-form-modal";
import AnnouncementDeleteModal from "./components/announcement-delete-modal";
import { AnnouncementDetail } from "./components/announcement-detail";

interface AnnouncementPageProps {
    data: LaravelPagination<Announcement>;
    filters: AnnouncementFilters;
}

export default function AnnouncementPage({
    data,
    filters,
}: AnnouncementPageProps) {
    const modal = useModal();
    const { query, updateQuery } = useQueryParams(
        announcementIndex.url(),
        filters,
    );

    return (
        <>
            <Head title="Manajemen Pengumuman" />
            {(modal.isOpen("create") || modal.isOpen("edit")) && (
                <AnnouncementFormModal modal={modal} />
            )}
            <AnnouncementDeleteModal modal={modal} />
            <AnnouncementDetail modal={modal} />

            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <AnnouncementHeaderSection onCreate={modal.openCreate} />

                <AnnouncementToolbar
                    query={query}
                    updateQuery={updateQuery}
                />

                <AnnouncementGrid
                    data={data}
                    updateQuery={updateQuery}
                    onView={modal.openView}
                    onEdit={modal.openEdit}
                    onDelete={modal.openDelete}
                />
            </div>
        </>
    );
}

AnnouncementPage.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard().url,
        },
        {
            title: "Manajemen Pengumuman",
            href: announcementIndex().url,
        },
    ],
};
