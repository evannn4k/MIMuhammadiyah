import { Link, router } from "@inertiajs/react";
import {
    Eye,
    MoreHorizontal,
    Edit,
    Trash2,
    Image,
    RefreshCw,
    Building2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import type { Facility } from "@/types/facility";
import { show as facilityShow } from "@/routes/dashboard/facility";
import { PaginationPage } from "@/components/pagination-page";
import { can } from "@/lib/middleware";
import { LaravelPagination } from "@/types/pagination";
import {
    Empty,
    EmptyMedia,
    EmptyTitle,
    EmptyDescription,
    EmptyHeader,
} from "@/components/ui/empty";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";

// Badge variants are handled via Badge component's 'variant' prop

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
    const canEdit = can("facility.edit");
    const canDelete = can("facility.delete");

    return (
        <Card>
            <CardContent className="grid grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {data.data && data.data.length > 0 ? (
                    <>
                        {data.data.map((facility: Facility) => (
                            <Card
                                key={facility.id}
                                className="flex h-full flex-col gap-0 overflow-hidden rounded-xl border bg-muted/50 p-0"
                            >
                                <div className="bg-surface-container relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={
                                            facility.image_url ||
                                            DEFAULT_THUMBNAIL
                                        }
                                        alt={facility.name}
                                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                    {facility.condition && (
                                        <Badge
                                            className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-bold"
                                            variant={
                                                facility.condition === "baik"
                                                    ? "success"
                                                    : facility.condition === "cukup"
                                                      ? "warning"
                                                      : "destructive"
                                            }
                                        >
                                            {facility.condition === "baik"
                                                ? "Baik"
                                                : facility.condition === "cukup"
                                                  ? "Cukup"
                                                  : "Perlu Perbaikan"}
                                        </Badge>
                                    )}
                                    <Badge
                                        className="absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-bold"
                                        variant={facility.is_active ? "success" : "destructive"}
                                    >
                                        {facility.is_active ? "Aktif" : "Nonaktif"}
                                    </Badge>
                                </div>

                                <CardContent className="flex flex-1 flex-col space-y-2 p-4">
                                    <h3 className="line-clamp-2 truncate text-sm font-medium text-foreground">
                                        {facility.name}
                                    </h3>

                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <span className="font-medium">
                                            Kapasitas:{" "}
                                            {facility.capacity ?? "-"}
                                        </span>
                                    </div>

                                    <p className="font-sm line-clamp-2 text-muted-foreground">
                                        {facility.description}
                                    </p>
                                </CardContent>

                                <CardFooter className="flex items-center justify-between gap-2 border-t p-3">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 px-1.5 text-xs"
                                        title="Lihat Detail"
                                        onClick={() => onView(facility)}
                                    >
                                        <Eye />
                                        <span className="hidden lg:inline">
                                            Preview
                                        </span>
                                    </Button>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 px-1.5 text-xs"
                                                title="Menu Opsi"
                                            >
                                                <MoreHorizontal />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>
                                                Aksi
                                            </DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            {canEdit && (
                                                <DropdownMenuItem
                                                    onClick={() => onEdit(facility)}
                                                >
                                                    <Edit className="mr-1 size-3.5" />
                                                    Edit
                                                </DropdownMenuItem>
                                            )}
                                            {canDelete && (
                                                <DropdownMenuItem
                                                    variant="destructive"
                                                    onClick={() =>
                                                        onDelete(facility)
                                                    }
                                                >
                                                    <Trash2 className="mr-1 size-3.5" />
                                                    Hapus
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </CardFooter>
                            </Card>
                        ))}
                        <div className="col-span-full mt-4">
                            {/*<PaginationPage
                                meta={data.meta}
                                links={data.links}
                                updateQuery={updateQuery}
                            />*/}
                        </div>
                    </>
                ) : (
                    <div className="col-span-full py-12">
                        <Empty>
                            <EmptyMedia variant="icon">
                                <Building2 className="size-6 text-muted-foreground" />
                            </EmptyMedia>
                            <EmptyHeader>
                                <EmptyTitle>Tidak ada fasilitas</EmptyTitle>
                                <EmptyDescription>
                                    Belum ada data fasilitas yang ditambahkan
                                    atau sesuai dengan pencarian Anda.
                                </EmptyDescription>
                            </EmptyHeader>
                        </Empty>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
