import { Link } from '@inertiajs/react';
import {
    Eye,
    MoreHorizontal,
    Edit,
    Trash2,
    Image,
    RefreshCw,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useModal } from '@/hooks/use-modal';
import type { Facility } from '@/types/facility';
import { show as facilityShow } from '@/routes/dashboard/facility';
import { PaginationPage } from '@/components/pagination-page';
import { LaravelPagination } from '@/types/pagination';

const conditionBadgeClass: Record<'good' | 'fair' | 'repair', string> = {
    good: 'bg-emerald-500 text-emerald-100',
    fair: 'bg-amber-500 text-amber-100',
    repair: 'bg-destructive text-destructive-100',
};

interface FacilityGridProps {
    data: LaravelPagination<Facility>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onEdit: (facility: Facility) => void;
    onDelete: (facility: Facility) => void;
    onView: (facility: Facility) => void;
}

export default function FacilityGrid({
    data,
    query,
    updateQuery,
    onEdit,
    onDelete,
    onView,
}: FacilityGridProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.data && data.data.length > 0 ? (
                data.data.map((facility: Facility) => (
                    <Card
                        key={facility.id}
                        className="flex h-full flex-col gap-0 overflow-hidden rounded-xl border bg-muted/50 p-0"
                    >
                        {/* Image section */}
                        <div className="bg-surface-container relative aspect-[4/3] overflow-hidden">
                            <img
                                src={facility.image_url}
                                alt={facility.name}
                                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                            {/* Status badge */}
                            <Badge
                                className={`absolute top-2 left-2 rounded px-2 py-0.5 text-[10px] font-bold ${conditionBadgeClass[facility.condition]}`}
                            >
                                {facility.condition}
                            </Badge>
                            {/* Publication status */}
                            <Badge className="absolute top-2 right-2 rounded bg-secondary/20 px-2 py-0.5 text-[10px] font-bold text-secondary">
                                {facility.published ? 'Tampil' : 'Draft'}
                            </Badge>
                        </div>

                        {/* Content area */}
                        <CardContent className="flex flex-1 flex-col space-y-2 p-4">
                            <h3 className="line-clamp-2 truncate text-sm font-medium text-foreground">
                                {facility.name}
                            </h3>

                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <span className="font-medium">
                                    {facility.capacity_label}
                                </span>
                                <span>•</span>
                                <span>{facility.condition}</span>
                            </div>

                            <p className="font-sm line-clamp-2 text-muted-foreground">
                                {facility.description}
                            </p>
                        </CardContent>

                        {/* Action footer */}
                        <CardFooter className="flex items-center justify-between gap-2 border-t p-3">
                            <div className="flex items-center gap-1.5">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 px-1.5 text-xs"
                                    title="Lihat Detail"
                                    onClick={() => onView(facility)}
                                >
                                    <Eye className="size-3.5" />
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 px-1.5 text-xs"
                                            title="Menu Opsi"
                                        >
                                            <MoreHorizontal className="size-3.5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>
                                            Aksi
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href={
                                                    facilityShow({
                                                        facility: facility.id,
                                                    }).url
                                                }
                                            >
                                                <Edit className="mr-1 size-3.5" />
                                                Edit
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            variant="destructive"
                                            onClick={() => onDelete(facility)}
                                        >
                                            <Trash2 className="mr-1 size-3.5" />
                                            Hapus
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            {/* View status pill */}
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                {facility.published ? (
                                    <span>
                                        <span className="inline-block h-1 w-1 rounded-full bg-emerald-500" />
                                        Publik
                                    </span>
                                ) : (
                                    <span>
                                        <span className="inline-block h-1 w-1 rounded-full bg-muted" />
                                        Draft
                                    </span>
                                )}
                            </div>
                        </CardFooter>
                    </Card>
                ))
            ) : (
                <div className="col-span-full flex h-64 items-center justify-center">
                    <p className="text-muted-foreground">Tidak ada data.</p>
                </div>
            )}
        </div>
    );
}
