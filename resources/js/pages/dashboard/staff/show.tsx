import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import dashboardRoutes from '@/routes/dashboard';
import StaffDetailDialog from "@/components/shared/staff-detail-dialog";
import type { Staff } from '@/types/staff';

interface StaffShowProps {
    data: Staff;
}

export default function StaffShow({ data }: StaffShowProps) {
    return (
        <>
            <Head title={data.name} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <StaffDetail staff={data} />
            </div>
        </>
    );
}

StaffShow.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Manajemen Guru & Staf',
            href: dashboardRoutes.staff.index(),
        },
        {
            title: 'Detail',
            href: '#',
        },
    ],
};