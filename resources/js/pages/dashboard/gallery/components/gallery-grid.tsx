import { Link } from "@inertiajs/react";
import {
    MoreHorizontal,
    Eye,
    Download,
    Calendar,
    Image as ImageIcon,
    Edit,
    Trash2,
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
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { LaravelPagination } from "@/types/pagination";
import type { Gallery } from "@/types/gallery";
import { PaginationPage } from "@/components/pagination-page";
import { show as galleryShow } from "@/routes/dashboard/gallery";
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyHeader } from "@/components/ui/empty";

function getPublishedBadge(isPublished: boolean): any {
    if (isPublished) {
        return <Badge variant="success">Tayang Live</Badge>;
    }
    return <Badge variant="outline">Tidak Tampil</Badge>;
}

function getCategoryColor(category: string): string {
    switch (category) {
        case "ekstrakurikuler":
            return "text-blue-600";
        case "event":
            return "text-green-600";
        case "akademik":
            return "text-primary";
        case "keagamaan":
            return "text-purple-600";
        case "lainnya":
            return "text-gray-600";
        default:
            return "text-foreground";
    }
}

export default function GalleryGrid({
    data,
    query,
    updateQuery,
    onEdit,
    onDelete,
    onView,
}: {
    data: LaravelPagination<Gallery>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
    onEdit: (item: Gallery) => void;
    onDelete: (item: Gallery) => void;
    onView: (item: Gallery) => void;
}) {
    return (
        <Card className="overflow-hidden bg-card bg-white dark:bg-gray-900 pb-0">
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {data.data && data.data.length > 0 ? (
                    data.data.map((item: Gallery) => (
                        <Card
                            key={item.id}
                            className="relative flex h-full flex-col gap-0 overflow-hidden bg-white dark:bg-gray-900 p-0 rounded-xl shadow-sm"
                        >
                            {/* Image section - full width, larger */}
                            <div className="relative aspect-[4/3] overflow-hidden bg-muted dark:bg-gray-800">
                                {item.image_url ? (
                                    <img
                                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                        alt={item.caption}
                                        src={item.image_url}
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center">
                                        <ImageIcon className="size-12 text-muted-foreground/50" />
                                    </div>
                                )}
                            </div>

                            {/* Status badge on image */}
                            <div className="absolute top-2 left-2">
                                {getPublishedBadge(item.is_published)}
                            </div>

                            <div className="absolute top-2 right-2">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 shrink-0 bg-muted/50"
                                            title="Aksi Lainnya"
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
                                            <Link
                                                href={
                                                    galleryShow({
                                                        gallery: item.id,
                                                    }).url
                                                }
                                            >
                                                <Eye className="mr-2 size-4" />
                                                Detail
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={() => onEdit(item)}
                                        >
                                            <Edit className="mr-2 size-4" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            variant="destructive"
                                            onClick={() => onDelete(item)}
                                        >
                                            <Trash2 className="mr-2 size-4" />
                                            Hapus
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            {/* Content section - below image */}
                            <CardContent className="flex-1 space-y-1 p-4">
                                <h3
                                    className="line-clamp-2 font-medium text-wrap text-foreground"
                                    title={item.caption}
                                >
                                    {item.caption}
                                </h3>

                                <div className="flex items-center justify-between gap-2 text-xs">
                                    <Badge
                                        className="capitalize"
                                        variant="outline"
                                    >
                                        {item.category}
                                    </Badge>
                                    {item.taken_at ? (
                                        <span>{item.taken_at}</span>
                                    ) : null}
                                </div>
                            </CardContent>

                            {/* Actions footer */}
                            <CardFooter className="flex items-center justify-between gap-1 border-t p-2">
                                <div className="flex flex-1 items-center justify-between gap-1">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 px-2 text-xs"
                                        onClick={() => onView(item)}
                                        title="Lihat Foto"
                                    >
                                        <Eye />
                                        <span className="hidden lg:inline">
                                            Preview
                                        </span>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 px-2 text-xs"
                                        title="Unduh Foto"
                                    >
                                        <Download />
                                        <span className="hidden lg:inline">
                                            Unduh
                                        </span>
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))
                ) : (
                    <Empty>
                        <EmptyMedia variant="icon">
                            <ImageIcon className="size-6 text-muted-foreground" />
                        </EmptyMedia>
                        <EmptyHeader>
                            <EmptyTitle>Tidak ada galeri</EmptyTitle>
                            <EmptyDescription>
                                Belum ada galeri yang ditambahkan.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}
            </CardContent>
            {/* Pagination */}
            <PaginationPage
                updateQuery={updateQuery}
                links={data.links}
                meta={data.meta}
            />
        </Card>
    );
}
