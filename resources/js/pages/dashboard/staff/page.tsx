import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import dashboardRoutes from '@/routes/dashboard';
import { useModal } from '@/hooks/use-modal';
import { useQueryParams } from '@/hooks/use-query-params';
import { mockStaff, summaryMock } from './mock';
import type { Staff } from '@/types/staff';
import { LaravelPagination } from '@/types/pagination';
import StaffHeaderSection from './components/staff-header-section';
import StaffToolbar from './components/staff-toolbar';
import StaffTable from './components/staff-table';
import StaffFormModal from './components/staff-form-modal';
import StaffDeleteModal from './components/staff-delete-modal';
import StaffDetailDialog from '@/components/shared/staff-detail-dialog';

interface StaffPageProps {
    data: LaravelPagination<Staff>;
}

export default function StaffPage({ data }: StaffPageProps) {
    const modal = useModal();

    const { query, updateQuery } = useQueryParams(
        dashboardRoutes.staff.index.url(),
    );

    return (
        <>
            <Head title="Manajemen Guru & Staf" />
            <StaffFormModal modal={modal} />
            <StaffDeleteModal modal={modal} />
            <StaffDetailDialog
                staff={modal.isOpen("view") ? (modal.data as Staff) : null}
                isOpen={modal.isOpen("view")}
                onClose={() => modal.openModal("close", null)}
            />
            <div className="flex h-full flex-1 flex-col gap-4 md:gap-6 overflow-x-auto rounded-xl p-4 md:p-6">
                <StaffHeaderSection onCreate={modal.openCreate} />

                <StaffToolbar
                    query={query}
                    updateQuery={updateQuery}
                />

                <StaffTable
                    data={data}
                    query={query}
                    updateQuery={updateQuery}
                    onEdit={modal.openEdit}
                    onDelete={modal.openDelete}
                    onView={modal.openView}
                />
            </div>
        </>
    );
}

StaffPage.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Manajemen Guru & Staf',
            href: dashboardRoutes.staff.index(),
        },
    ],
};
