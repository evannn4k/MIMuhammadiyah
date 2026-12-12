"use client";

import { Link } from "@inertiajs/react";
import {
    FileText,
    MoreHorizontal,
    SquarePen,
    Trash2,
    Eye,
    EyeOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { formatDate, getInitials } from "@/lib/utils";
import type { Staff } from "@/types/staff";
import { show } from "@/routes/dashboard/staff";
import { PaginationPage } from "@/components/pagination-page";
import { LaravelPagination } from "@/types/pagination";

const typeBadgeVariants: Record<string, "default" | "secondary" | "outline"> = {
    Leadership: "default",
    Teacher: "secondary",
    "Staff (GTK)": "outline",
};

export default function StaffTable({
    data,
    query,
    updateQuery,
    onEdit,
    onDelete,
}: {
    data: LaravelPagination<Staff>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onEdit: (staff: Staff) => void;
    onDelete: (staff: Staff) => void;
}) {
    return (
        <div className="overflow-hidden rounded-xl border shadow-sm">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-muted/50">
                        <TableRow>
                            <TableHead>
                                Pendidik / Tenaga Kependidikan
                            </TableHead>
                            <TableHead>Identitas NIP / NUPTK</TableHead>
                            <TableHead>Tipe & Jabatan</TableHead>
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
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-muted shadow-sm">
                                            {staff?.image_url ? (
                                                <img
                                                    src={staff.image_url}
                                                    alt={staff.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-xs font-medium text-muted-foreground">
                                                    {getInitials(staff.name)}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <span className="truncate font-semibold transition-colors hover:text-primary">
                                                {staff.name}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className="font-mono text-sm font-semibold tracking-tight">
                                        {staff.nip_nuptk || "-"}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col gap-1">
                                        <Badge
                                            variant={
                                                typeBadgeVariants[staff.type] ??
                                                "outline"
                                            }
                                        >
                                            {staff.type}
                                        </Badge>
                                        <span className="truncate text-sm font-medium">
                                            {staff.position}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm font-medium">
                                        {staff.education}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge
                                        variant={
                                            staff.is_active
                                                ? "default"
                                                : "outline"
                                        }
                                    >
                                        {staff.is_active ? (
                                            <>
                                                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                                Aktif Tampil
                                            </>
                                        ) : (
                                            <>
                                                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-muted" />
                                                Disembunyikan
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
                                                {staff.is_active ? (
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
                                    colSpan={7}
                                    className="h-24 text-center"
                                >
                                    Tidak ada data.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <PaginationPage
                updateQuery={updateQuery}
                links={data.links}
                meta={data.meta}
            />
        </div>
    );
}
