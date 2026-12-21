import { Link } from "@inertiajs/react";
import {
    Clock,
    FileText,
    MoreHorizontal,
    Calendar,
    Image as ImageIcon,
    Eye,
    Pin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from "@/components/ui/card";
import type { LaravelPagination } from "@/types/pagination";
import type { Post } from "@/types/post";
import { PaginationPage } from "@/components/pagination-page";
import { show as showPost } from "@/routes/dashboard/post";
import { DEFAULT_THUMBNAIL } from "@/constans/app-constans";
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyHeader } from "@/components/ui/empty";

interface PostTableProps {
    data: LaravelPagination<Post>;
    query: Record<string, any>;
    updateQuery: (params: Record<string, any>) => void;
}

function getPostCategoryVariant(
    category?: string,
): "info" | "muted" | "warning" | "success" {
    if (!category) return "muted";
    switch (category.toLowerCase()) {
        case "news":
        case "berita":
            return "info";
        case "announcement":
        case "pengumuman":
            return "warning";
        case "event":
            return "success";
        default:
            return "muted";
    }
}

export default function PostGrid({ data, query, updateQuery }: PostTableProps) {
    const existsData: boolean = Boolean(data.data.length > 0);

    return (
        <Card className="overflow-hidden bg-muted/50 pb-0">
            <CardContent>
                <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2 2xl:grid-cols-3">
                    {existsData ? (
                        data.data.map((post) => (
                            <Link
                                key={post.slug}
                                href={showPost.url(post?.slug!)}
                            >
                                <Card className="flex h-full cursor-pointer flex-col gap-0 overflow-hidden bg-background p-0 transition-all ease-in-out hover:shadow-xl">
                                    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                                        <img
                                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                            alt={post.title}
                                            src={
                                                post.image_url ||
                                                DEFAULT_THUMBNAIL
                                            }
                                        />
                                        <div className="absolute top-2 left-2">
                                            <Badge variant="secondary">
                                                {post.status}
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="flex flex-1 flex-col gap-2 p-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <CardTitle className="line-clamp-2 text-wrap leading-relaxed md:text-lg">
                                                {post.title}
                                            </CardTitle>
                                            <div className="flex items-center gap-2">
                                                {post.category && (
                                                    <Badge
                                                        variant={getPostCategoryVariant(
                                                            post.category,
                                                        )}
                                                        className="capitalize"
                                                    >
                                                        {post.category}
                                                    </Badge>
                                                )}
                                                {post.is_pinned && (
                                                    <Pin className="size-4" />
                                                )}
                                            </div>
                                        </div>
                                        <CardDescription className="line-clamp-2">
                                            {post.excerpt}
                                        </CardDescription>
                                        <div className="flex items-center justify-between gap-2">
                                            <CardDescription className="flex items-center gap-1.5 text-xs">
                                                <Calendar className="size-3" />
                                                {post.published_at ?? "-"}
                                            </CardDescription>
                                            <CardDescription className="text-xs">
                                                {post.author?.name ?? ""}
                                            </CardDescription>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full py-12">
                            <Empty>
                                <EmptyMedia variant="icon">
                                    <FileText className="size-6 text-muted-foreground" />
                                </EmptyMedia>
                                <EmptyHeader>
                                    <EmptyTitle>Tidak ada berita</EmptyTitle>
                                    <EmptyDescription>
                                        Belum ada berita yang ditampilkan atau sesuai dengan pencarian Anda.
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
