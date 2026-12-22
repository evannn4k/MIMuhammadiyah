import {
    CalendarDays,
    Edit,
    Eye,
    Megaphone,
    MoreHorizontal,
    Trash2,
    User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
} from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { PaginationPage } from "@/components/pagination-page";
import { formatDate } from "@/lib/utils";
import { can } from "@/lib/middleware";
import type { Announcement } from "@/types/announcement";
import type { LaravelPagination } from "@/types/pagination";

interface AnnouncementGridProps {
    data: LaravelPagination<Announcement>;
    updateQuery: (params: Record<string, any>) => void;
    onView: (announcement: Announcement) => void;
    onEdit: (announcement: Announcement) => void;
    onDelete: (announcement: Announcement) => void;
}

function formatDateRange(startDate: string, endDate: string): string {
    if (!startDate || !endDate) {
        return "-";
    }

    return startDate === endDate
        ? formatDate(startDate)
        : `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

export default function AnnouncementGrid({
    data,
    updateQuery,
    onView,
    onEdit,
    onDelete,
}: AnnouncementGridProps) {
    const existsData = data.data.length > 0;
    const canEdit = can("announcement.edit");
    const canDelete = can("announcement.delete");

    return (
        <Card className="overflow-hidden bg-muted/50 pb-0">
            <CardContent>
                <div className="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {existsData ? (
                        data.data.map((announcement) => (
                            <Card
                                key={announcement.id}
                                className="flex h-full flex-col gap-0 overflow-hidden bg-background p-0"
                            >
                                <CardContent className="flex flex-1 flex-col gap-3 p-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0 space-y-1.5">
                                            <h3 className="line-clamp-2 text-base leading-snug font-semibold">
                                                {announcement.title}
                                            </h3>
                                            <CardDescription className="line-clamp-3 leading-relaxed">
                                                {announcement.content_excerpt}
                                            </CardDescription>
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon-sm"
                                                    className="shrink-0"
                                                    aria-label={`Aksi untuk pengumuman ${announcement.title}`}
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>
                                                    Aksi
                                                </DropdownMenuLabel>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        onView(announcement)
                                                    }
                                                >
                                                    <Eye className="mr-1 size-3.5" />
                                                    Detail
                                                </DropdownMenuItem>
                                                {canEdit && (
                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            onEdit(announcement)
                                                        }
                                                    >
                                                        <Edit className="mr-1 size-3.5" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                )}
                                                {canDelete && (
                                                    <DropdownMenuItem
                                                        variant="destructive"
                                                        onClick={() =>
                                                            onDelete(announcement)
                                                        }
                                                    >
                                                        <Trash2 className="mr-1 size-3.5" />
                                                        Hapus
                                                    </DropdownMenuItem>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>

                                    <div className="mt-auto flex flex-col gap-1.5 text-xs text-muted-foreground">
                                        <div className="flex items-start gap-1.5">
                                            <CalendarDays className="mt-0.5 size-3.5 shrink-0" />
                                            <span>
                                                {formatDateRange(
                                                    announcement.start_date,
                                                    announcement.end_date,
                                                )}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <User className="size-3.5 shrink-0" />
                                            <span className="truncate">
                                                {announcement.author?.name ??
                                                    "-"}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="col-span-full py-12">
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <Megaphone className="size-6 text-muted-foreground" />
                                </EmptyMedia>
                                <EmptyHeader>
                                    <EmptyTitle>
                                        Belum ada pengumuman
                                    </EmptyTitle>
                                    <EmptyDescription>
                                        Belum ada pengumuman yang sesuai.
                                        Ubah kata kunci atau filter periode,
                                        atau tambahkan pengumuman baru.
                                    </EmptyDescription>
                                </EmptyHeader>
                            </Empty>
                        </div>
                    )}
                </div>
            </CardContent>
            {existsData && (
                <PaginationPage
                    className="p-4"
                    updateQuery={updateQuery}
                    links={data.links}
                    meta={data.meta}
                />
            )}
        </Card>
    );
}
