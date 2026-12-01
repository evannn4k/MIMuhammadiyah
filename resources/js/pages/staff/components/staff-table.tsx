'use client';

import { Link } from '@inertiajs/react';
import {
    FileText,
    MoreHorizontal,
    SquarePen,
    Trash2,
    Eye,
    EyeOff,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { formatDate, getInitials } from '@/lib/utils';
import type { Staff } from '@/types/staff';
import { show } from '@/routes/dashboard/staff';
import { PaginationPage } from '@/components/pagination-page';
import { LaravelPagination } from '@/types/pagination';

const groupBadgeVariants: Record<string, 'default' | 'secondary' | 'outline'> =
    {
        Leadership: 'default',
        Teacher: 'secondary',
        'Staff (GTK)': 'outline',
    };

const statusBadgeVariants: Record<
    string,
    'default' | 'outline' | 'destructive'
> = {
    active: 'default',
    hidden: 'outline',
    on_leave: 'destructive',
};

interface StaffTableProps {
    data: LaravelPagination<Staff>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onEdit: (staff: Staff) => void;
    onDelete: (staff: Staff) => void;
}

export default function StaffTable({
    data,
    query,
    updateQuery,
    onEdit,
    onDelete,
}: StaffTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border shadow-sm">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            <TableHead className="w-12 text-center">
                                <input
                                    type="checkbox"
                                    className="size-4 rounded border-input"
                                />
                            </TableHead>
                            <TableHead>
                                Pendidik / Tenaga Kependidikan
                            </TableHead>
                            <TableHead>Identitas NIP / NUPTK</TableHead>
                            <TableHead>Kelompok & Jabatan</TableHead>
                            <TableHead>Bidang Studi (Mapel)</TableHead>
                            <TableHead>Pendidikan Terakhir</TableHead>
                            <TableHead className="text-center">
                                Status Portal
                            </TableHead>
                            <TableHead className="pr-4 text-right">
                                Aksi Cepat
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.data.map((staff: Staff) => (
                            <TableRow
                                key={staff.id}
                                className="transition-colors hover:bg-muted/50"
                            >
                                <TableCell className="text-center">
                                    <input
                                        type="checkbox"
                                        className="size-4 rounded border-input"
                                    />
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-muted shadow-sm">
                                            <img
                                                src={staff.avatar}
                                                alt={staff.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <div className="flex items-center gap-1.5">
                                                <span className="truncate font-semibold transition-colors hover:text-primary">
                                                    {staff.name}
                                                </span>
                                                {staff.nuptk &&
                                                    staff.nuptk !== '-' && (
                                                        <span
                                                            className="text-secondary"
                                                            title="Profil Terverifikasi Resmi"
                                                        >
                                                            ✓
                                                        </span>
                                                    )}
                                            </div>
                                            <span className="truncate text-xs text-muted-foreground">
                                                {staff.email}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <span className="font-mono text-sm font-semibold tracking-tight">
                                            {staff.nip}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <span className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
                                                NUPTK: {staff.nuptk}
                                            </span>
                                            <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                                                Internal
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <Badge
                                            variant={
                                                groupBadgeVariants[
                                                    staff.group
                                                ] ?? 'outline'
                                            }
                                        >
                                            {staff.group}
                                        </Badge>
                                        <span className="truncate text-sm font-medium">
                                            {staff.position}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">
                                            {staff.subject}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            Koordinator Olimpiade Sains
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold">
                                            {staff.education}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {staff.education_institution}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge
                                        variant={
                                            statusBadgeVariants[staff.status] ??
                                            'outline'
                                        }
                                    >
                                        {staff.status === 'active' && (
                                            <>
                                                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                                Aktif Tampil
                                            </>
                                        )}
                                        {staff.status === 'hidden' && (
                                            <>
                                                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-muted" />
                                                Disembunyikan
                                            </>
                                        )}
                                        {staff.status === 'on_leave' && (
                                            <>
                                                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-destructive" />
                                                Cuti Studi
                                            </>
                                        )}
                                    </Badge>
                                </TableCell>
                                <TableCell className="pr-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <Link href={show(staff.id)}>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                title="Lihat Tampilan Profil Publik"
                                            >
                                                {staff.status === 'active' ? (
                                                    <Eye className="size-4" />
                                                ) : (
                                                    <EyeOff className="size-4" />
                                                )}
                                            </Button>
                                        </Link>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    title="Menu Opsi"
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>
                                                    Aksi
                                                </DropdownMenuLabel>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem asChild>
                                                    <Link href={show(staff.id)}>
                                                        <FileText className="mr-2 size-4" />
                                                        Detail
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        onEdit(staff)
                                                    }
                                                >
                                                    <SquarePen className="mr-2 size-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    variant="destructive"
                                                    onClick={() =>
                                                        onDelete(staff)
                                                    }
                                                >
                                                    <Trash2 className="mr-2 size-4" />
                                                    Hapus
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {data.data.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={8}
                                    className="h-24 text-center"
                                >
                                    Tidak ada data.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col items-center justify-between gap-4 border-t bg-muted/50 p-4 sm:flex-row">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                            Tampilkan
                        </span>
                        <select
                            value={query.per_page ?? '10'}
                            onChange={(e) => {
                                const params = {
                                    ...query,
                                    per_page:
                                        e.target.value === '10'
                                            ? undefined
                                            : e.target.value,
                                    page: 1,
                                };
                                updateQuery(params);
                            }}
                            className="h-8 rounded border bg-background px-2 text-sm shadow-sm focus:ring-1 focus:ring-ring focus:outline-none"
                        >
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="25">25</option>
                            <option value="50">50</option>
                        </select>
                        <span className="text-sm text-muted-foreground">
                            baris per halaman
                        </span>
                    </div>
                    <span className="hidden text-xs text-muted-foreground md:inline">
                        |
                    </span>
                    <span className="text-sm text-muted-foreground">
                        Menampilkan <strong>{data.meta.from}</strong> -{' '}
                        <strong>{data.meta.to}</strong> dari{' '}
                        <strong>{data.meta.total}</strong> data Guru & Staf
                    </span>
                </div>
                <PaginationPage
                    updateQuery={updateQuery}
                    links={data.links}
                    meta={data.meta}
                />
            </div>
        </div>
    );
}
